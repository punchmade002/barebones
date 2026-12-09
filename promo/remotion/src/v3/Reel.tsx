// V3 "Fast-cut energy": punch-in/out zooms on every line and key word, whip+flash cuts, one-word-at-a-time captions,
// snappy graphics on their words, dense motion SFX. Each shot is a plain Sequence (local frame 0 = cut); the footage
// is trimmed with trimBefore, so source frame = START + local frame. Captions use source milliseconds.
import {Video} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CrunchWord} from '../CrunchWord';
import {Sfx as BaseSfx, clamp, fontFamily, out, snap} from '../Graphics';
import {RANKED, VALUE, SHUFFLED} from '../Graphics02';
import {Wordmark} from '../Wordmark';

const INK = '#1A1916';
const BONE = '#EDEBE6';
const ORANGE = '#fa4c06';
const GREY = '#CFCAC0';
const TAN = 'sepia(0.22) saturate(1.35) brightness(0.92) contrast(1.04)';
const ORIGIN_Y = 576; // zoom origin is 50% 30% of 1920; chin (y 930 at 1x) lands at 576 + 354 * zoom

type Word = readonly [string, number, number]; // text, startMs, endMs (source)
type Shot = {name: string; start: number; len: number; base: number; dir: 1 | -1; words: Word[]; punches: readonly (readonly [number, number])[]; Gfx: React.FC};

const Sfx: React.FC<{at: number; src: string; volume: number}> = ({volume, ...p}) => <BaseSfx {...p} volume={volume * 0.75} />; // keeps effects under the voice and the true peak < 0
const ms2f = (ms: number) => Math.round((ms / 1000) * 30);

// ── Footage with punch zooms ────────────────────────────────────────────────────────────────
// zoom = base + biggest live punch (rises in 2 frames, eases off over 9) + extra on the first frames of each cut (whip).
const Footage: React.FC<{shot: Shot}> = ({shot}) => {
	const f = useCurrentFrame();
	let punch = 0;
	for (const [ms, amp] of shot.punches) {
		const d = f - (ms2f(ms) - shot.start);
		if (d < 0) continue;
		punch = Math.max(punch, d < 2 ? (amp * d) / 2 : amp * Math.pow(Math.max(0, 1 - (d - 2) / 9), 2));
	}
	const whip = interpolate(f, [0, 6], [1, 0], {...clamp, easing: Easing.out(Easing.cubic)});
	const zoom = Math.min(1.2, shot.base + punch + 0.07 * whip * whip); // chin <= 576 + 354 * 1.2 = 1001, captions start ~1100
	return (
		<AbsoluteFill style={{overflow: 'hidden'}}>
			<AbsoluteFill
				style={{
					scale: zoom, transformOrigin: '50% 30%', translate: `${shot.dir * 30 * whip}px 0px`,
					filter: whip > 0.02 ? `blur(${whip * 9}px)` : undefined,
				}}
			>
				<Video src={staticFile('take02.mp4')} trimBefore={shot.start} style={{filter: TAN}} />
			</AbsoluteFill>
			<AbsoluteFill style={{backgroundColor: BONE, opacity: interpolate(f, [0, 1, 5], [0.6, 0.4, 0], clamp)}} />
		</AbsoluteFill>
	);
};

// ── Captions: one word lands at a time (small words ride with the next one, dimmed until spoken) ───
const pagesOf = (words: Word[]) => {
	const pages: Word[][] = [];
	for (let i = 0; i < words.length; i++) {
		const w = words[i];
		const n = words[i + 1];
		if (n && w[0].length <= 3 && w[0].length + n[0].length <= 10) {
			pages.push([w, n]);
			i++;
		} else pages.push([w]);
	}
	return pages;
};

const Captions: React.FC<{shot: Shot}> = ({shot}) => {
	const f = useCurrentFrame();
	const ms = ((shot.start + f) / 30) * 1000;
	const pages = pagesOf(shot.words);
	const page = pages.find((p, i) => ms >= p[0][1] && ms < (pages[i + 1]?.[0][1] ?? 1e9));
	if (!page) return null;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, bottom: 720, display: 'flex', justifyContent: 'center'}}>
			<div style={{background: INK, color: BONE, fontFamily, fontWeight: 900, fontSize: 84, lineHeight: 1.05, letterSpacing: '-0.015em', textTransform: 'uppercase', whiteSpace: 'nowrap', padding: '8px 48px 12px', borderRadius: 18}}>
				{page.map((w, i) => {
					const next = page[i + 1];
					const speaking = ms >= w[1] && (!next || ms < next[1]);
					const since = ((ms - w[1]) / 1000) * 30;
					return (
						<span
							key={i}
							style={{
								display: 'inline-block', marginLeft: i === 0 ? 0 : '0.26em',
								color: speaking ? ORANGE : ms < w[1] ? 'rgba(237,235,230,0.38)' : BONE,
								scale: speaking ? interpolate(since, [0, 2, 6], [0.9, 1.1, 1.04], {...clamp, easing: out}) : 1,
							}}
						>
							{w[0].trim()}
						</span>
					);
				})}
			</div>
		</div>
	);
};

// ── Panel (x 160–920, y 1225–1575, centred on x = 540) ──────────────────────────────────────
const Panel: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
	const f = useCurrentFrame();
	return (
		<div
			style={{
				position: 'absolute', left: 160, top: 1225, width: 760, height: 350, boxSizing: 'border-box', overflow: 'hidden',
				backgroundColor: BONE, border: `6px solid ${INK}`, borderRadius: 28, boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
				opacity: interpolate(f, [2, 3, len - 3, len], [0, 1, 1, 0], clamp),
				scale: interpolate(f, [2, 7, len - 3, len], [0.8, 1, 1, 0.9], {...clamp, easing: snap}),
				translate: interpolate(f, [2, 7, len - 3, len], ['0px 70px', '0px 0px', '0px 0px', '0px 50px'], {...clamp, easing: snap}),
			}}
		>
			{children}
		</div>
	);
};

const txt = {position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 900, textTransform: 'uppercase', color: INK, lineHeight: 1} as const;
// A tag that pops (peaks at 1.12, always inside its box), no rotation.
const Tag: React.FC<{f: number; at: number; top: number; bg?: string; color?: string; size: number; children: React.ReactNode; left?: number; right?: number}> = ({f, at, top, bg = ORANGE, color = '#fff', size, children, left = 0, right = 0}) => (
	<div style={{position: 'absolute', left, right, top, display: 'flex', justifyContent: 'center', opacity: interpolate(f, [at, at + 1], [0, 1], clamp), scale: interpolate(f, [at, at + 3, at + 6], [0.5, 1.12, 1], {...clamp, easing: out})}}>
		<div style={{fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1, color, backgroundColor: bg, borderRadius: 12, padding: `${size * 0.1}px ${size * 0.4}px ${size * 0.16}px`, whiteSpace: 'nowrap'}}>{children}</div>
	</div>
);

const Row: React.FC<{i: number; y: number; style?: React.CSSProperties}> = ({i, y, style}) => (
	<div style={{position: 'absolute', left: 24, width: 540, top: y, height: 36, display: 'flex', alignItems: 'center', gap: 12, ...style}}>
		<div style={{width: 250, fontFamily, fontWeight: 800, fontSize: 25, color: INK, whiteSpace: 'nowrap'}}>{RANKED[i]}</div>
		<div style={{flex: 1, height: 18, borderRadius: 9, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
			<div style={{width: `${VALUE[i] * 100}%`, height: '100%', backgroundColor: i < 4 ? ORANGE : GREY}} />
		</div>
	</div>
);

// ── Graphics (local frames; word frames = ms2f(ms) - start) ─────────────────────────────────
const Hook: React.FC = () => {
	const f = useCurrentFrame();
	const euros = Math.round(interpolate(f, [18, 38], [0, 1500], {...clamp, easing: out}) / 10) * 10;
	const bill = interpolate(f, [62, 65], [1, 0], clamp);
	return (
		<>
			<Panel len={80}>
				<div style={{position: 'absolute', inset: 0, opacity: bill}}>
					<div style={{...txt, top: 26, fontSize: 150, fontVariantNumeric: 'tabular-nums', opacity: interpolate(f, [3, 4], [0, 1], clamp)}}>€{euros.toLocaleString('en-IE')}</div>
					<Tag f={f} at={20} top={196} size={50}>A YEAR OF GRINDS</Tag>
					<div style={{...txt, top: 290, fontSize: 21, fontWeight: 800, color: '#6b6760', letterSpacing: '0.03em', opacity: interpolate(f, [24, 26], [0, 1], clamp)}}>ESTIMATE: €50/HR · WEEKLY · 30 WEEKS</div>
				</div>
				<div style={{position: 'absolute', left: 0, right: 0, top: 80, display: 'flex', justifyContent: 'center', opacity: interpolate(f, [64, 65], [0, 1], clamp), scale: interpolate(f, [64, 70, 73], [0.6, 1.08, 1], {...clamp, easing: out})}}>
					<CrunchWord style={{width: 640, height: 170}} />
				</div>
			</Panel>
			{[16, 20, 24, 28, 32, 36].map((x) => <Sfx key={x} at={x} src="tick" volume={0.22} />)}
			<Sfx at={4} src="drop" volume={0.3} />
			<Sfx at={20} src="stamp" volume={0.4} />
			<Sfx at={62} src="window-close" volume={0.25} />
			<Sfx at={65} src="stamp" volume={0.5} />
		</>
	);
};

const Ranks: React.FC = () => {
	const f = useCurrentFrame();
	const sort = interpolate(f, [16, 26], [0, 1], {...clamp, easing: snap});
	return (
		<>
			<Panel len={123}>
				<div style={{position: 'absolute', left: 24, top: 14, width: 270, height: 62, opacity: interpolate(f, [2, 3], [0, 1], clamp), translate: interpolate(f, [2, 8], ['-500px 0px', '0px 0px'], {...clamp, easing: snap})}}>
					<CrunchWord style={{width: 270, height: 62}} />
				</div>
				<div style={{position: 'absolute', left: 330, right: 24, top: 30, textAlign: 'right', fontFamily, fontWeight: 800, fontSize: 21, letterSpacing: '0.06em', color: '#8d877c'}}>BIOLOGY · RANKED</div>
				{RANKED.map((_, i) => (
					<Row key={i} i={i} y={92 + (SHUFFLED[i] + (i - SHUFFLED[i]) * sort) * 40}
						style={{opacity: interpolate(f, [3 + i, 4 + i], [0, 1], clamp), scale: interpolate(f, [3 + i, 7 + i], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'})}} />
				))}
				<Tag f={f} at={77} top={92} size={24} left={560} right={24}>▲ MOST</Tag>
				<Tag f={f} at={91} top={92 + 5 * 40 + 4} size={24} bg={INK} color={BONE} left={560} right={24}>LEAST ▼</Tag>
			</Panel>
			<Sfx at={4} src="drop" volume={0.3} />
			<Sfx at={16} src="window-close" volume={0.3} />
			<Sfx at={77} src="stamp" volume={0.4} />
			<Sfx at={91} src="drop" volume={0.4} />
		</>
	);
};

const CutIt: React.FC = () => {
	const f = useCurrentFrame();
	const fall = interpolate(f, [29, 39], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const lineW = interpolate(f, [6, 12], [0, 700], {...clamp, easing: out});
	return (
		<>
			<Panel len={50}>
				{RANKED.map((_, i) => (
					<Row key={i} i={i} y={24 + i * 46 + (i >= 4 ? 14 : 0)} style={i >= 4 ? {opacity: 1 - fall, translate: `0px ${fall * 220}px`} : undefined} />
				))}
				<div style={{position: 'absolute', left: 24, top: 209, width: lineW, borderTop: `5px dashed ${ORANGE}`}} />
				<Tag f={f} at={30} top={64} size={30} left={570} right={24}>KEEP</Tag>
			</Panel>
			<Sfx at={4} src="drop" volume={0.3} />
			<Sfx at={6} src="window-open" volume={0.25} />
			<Sfx at={29} src="drop" volume={0.45} />
			<Sfx at={29} src="window-close" volume={0.2} />
		</>
	);
};

const GRADES = [['H4', 60], ['H3', 70], ['H2', 80], ['H1', 90], ['', 100]] as const;
const Choose: React.FC = () => {
	const f = useCurrentFrame();
	const target = interpolate(f, [13, 38], [100, 70], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const x = (g: number) => 70 + ((g - 55) / 45) * 600;
	return (
		<>
			<Panel len={66}>
				<div style={{...txt, top: 22, fontSize: 36}}>Your target grade</div>
				<div style={{position: 'absolute', left: x(55), width: x(100) - x(55), top: 98, height: 14, borderRadius: 7, backgroundColor: '#DDD9D0'}} />
				<div style={{position: 'absolute', left: x(55), width: x(target) - x(55), top: 98, height: 14, borderRadius: 7, backgroundColor: ORANGE}} />
				{GRADES.map(([g, v]) => <div key={v} style={{position: 'absolute', left: x(v) - 40, width: 80, top: 128, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 22, color: '#8d877c'}}>{g}</div>)}
				<div style={{position: 'absolute', left: x(target) - 24, top: 81, width: 48, height: 48, borderRadius: 24, backgroundColor: INK, border: `6px solid ${ORANGE}`, boxSizing: 'border-box'}} />
				<div style={{position: 'absolute', left: 70, top: 166, fontFamily, fontWeight: 900, fontSize: 26, color: INK}}>STUDY TIME</div>
				<div style={{position: 'absolute', left: 70, top: 204, width: 600, height: 44, borderRadius: 12, backgroundColor: '#E6E2DA', overflow: 'hidden'}}>
					<div style={{height: '100%', backgroundColor: INK, width: `${interpolate(f, [13, 42], [100, 42], {...clamp, easing: Easing.inOut(Easing.cubic)})}%`}} />
				</div>
				<Tag f={f} at={56} top={264} size={34}>TIME SAVED</Tag>
			</Panel>
			<Sfx at={4} src="drop" volume={0.3} />
			<Sfx at={13} src="window-open" volume={0.22} />
			{[17, 23, 29, 35].map((x2) => <Sfx key={x2} at={x2} src="tick" volume={0.25} />)}
			<Sfx at={56} src="stamp" volume={0.4} />
		</>
	);
};

const LINES = [{w: 560, keep: true}, {w: 470, keep: false}, {w: 600, keep: true}, {w: 400, keep: false}, {w: 520, keep: true}, {w: 480, keep: false}];
const Vanish: React.FC = () => {
	const f = useCurrentFrame();
	const gone = interpolate(f, [44, 56], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
	const close = interpolate(f, [54, 62], [0, 1], {...clamp, easing: snap});
	return (
		<>
			<Panel len={82}>
				<div style={{...txt, top: 20, fontSize: 32}}>Your notes</div>
				{LINES.map((l, i) => {
					const above = LINES.slice(0, i).filter((q) => q.keep).length;
					return (
						<div key={i} style={{position: 'absolute', left: 60, top: 78 + (i + (above - i) * close) * 33, display: 'flex', alignItems: 'center', gap: 16,
							opacity: interpolate(f, [4 + i, 5 + i], [0, 1], clamp) * (l.keep ? 1 : 1 - gone), scale: l.keep ? undefined : `${1 + gone * 0.12} ${1 - gone}`, filter: l.keep ? undefined : `blur(${gone * 8}px)`}}>
							<div style={{width: 16, height: 16, borderRadius: 8, boxSizing: 'border-box', backgroundColor: l.keep ? ORANGE : 'transparent', border: `4px solid ${l.keep ? ORANGE : '#B3ADA2'}`}} />
							<div style={{width: l.w, height: 16, borderRadius: 8, backgroundColor: !l.keep && f >= 31 ? '#f3b9a0' : '#B9B3A8'}} />
						</div>
					);
				})}
				<Tag f={f} at={63} top={272} size={32} bg={INK} color={BONE}>JUST WHAT COUNTS</Tag>
			</Panel>
			<Sfx at={4} src="drop" volume={0.3} />
			<Sfx at={31} src="tick" volume={0.3} />
			<Sfx at={44} src="window-close" volume={0.4} />
			<Sfx at={63} src="stamp" volume={0.35} />
		</>
	);
};

const Free: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<>
			<Panel len={81}>
				<div style={{position: 'absolute', left: 24, top: 28, width: 340, height: 170, borderRadius: 22, backgroundColor: INK, display: 'flex', alignItems: 'center', justifyContent: 'center',
					opacity: interpolate(f, [8, 9], [0, 1], clamp), scale: interpolate(f, [8, 11, 14], [0.5, 1.06, 1], {...clamp, easing: out})}}>
					<div style={{fontFamily, fontWeight: 900, fontSize: 84, lineHeight: 1, color: ORANGE, scale: interpolate(f, [13, 16, 20], [1.12, 1, 1], {...clamp, easing: out})}}>FREE</div>
				</div>
				<div style={{position: 'absolute', left: 384, top: 28, width: 340, borderRadius: 18, overflow: 'hidden', border: `6px solid ${INK}`, boxSizing: 'border-box', backgroundColor: '#F7F6F2',
					opacity: interpolate(f, [34, 35], [0, 1], clamp), translate: interpolate(f, [34, 38, 41, 43], ['0px -300px', '0px 10px', '0px -5px', '0px 0px'], {...clamp, easing: out})}}>
					<div style={{backgroundColor: ORANGE, color: BONE, fontFamily, fontWeight: 900, fontSize: 26, textAlign: 'center', padding: '10px 0'}}>SIGN UP BEFORE</div>
					<div style={{fontFamily, fontWeight: 900, fontSize: 70, lineHeight: 1, textAlign: 'center', color: INK, padding: '20px 0 26px'}}>FRIDAY</div>
				</div>
				<Tag f={f} at={50} top={226} size={64} bg="transparent"><Wordmark width={420} /></Tag>
			</Panel>
			<Sfx at={4} src="drop" volume={0.3} />
			{[2, 4, 6, 8, 10].map((x) => <Sfx key={x} at={x} src="tick" volume={0.2} />)}
			<Sfx at={13} src="stamp" volume={0.45} />
			<Sfx at={35} src="drop" volume={0.45} />
			<Sfx at={50} src="window-open" volume={0.3} />
		</>
	);
};

const SHOTS: Shot[] = [
	{name: 'Hook', start: 72, len: 80, base: 1.04, dir: 1, Gfx: Hook,
		words: [['Don’t', 2470, 2580], ['waste', 2580, 2860], ['your', 2860, 3080], ['money', 3080, 3380], ['on', 3380, 3520], ['grinds', 3520, 4040], ['until', 4040, 4260], ['you’ve', 4260, 4520], ['tried', 4520, 4740], ['this.', 4740, 4940]],
		punches: [[2470, 0.04], [3080, 0.05], [3520, 0.08], [4040, 0.04], [4740, 0.09]]},
	{name: 'Ranks', start: 198, len: 123, base: 1.1, dir: -1, Gfx: Ranks,
		words: [['Crunch', 6680, 6890], ['Mode', 6890, 7120], ['ranks', 7120, 7400], ['everything', 7400, 7990], ['on', 7990, 8100], ['the', 8100, 8250], ['Leaving', 8250, 8660], ['Cert', 8660, 9020], ['from', 9020, 9170], ['most', 9170, 9450], ['to', 9450, 9620], ['least', 9620, 10020], ['valuable.', 10020, 10710]],
		punches: [[6680, 0.05], [7400, 0.04], [8250, 0.04], [9020, 0.03], [9170, 0.07], [9620, 0.07]]},
	{name: 'Cut', start: 476, len: 50, base: 1.04, dir: 1, Gfx: CutIt,
		words: [['then', 15910, 16090], ['cut', 16090, 16310], ['what', 16310, 16600], ['you', 16600, 16820], ['don’t', 16820, 17180], ['need.', 17180, 17500]],
		punches: [[16090, 0.08], [16310, 0.04], [17180, 0.08]]},
	{name: 'Choose', start: 613, len: 66, base: 1.1, dir: -1, Gfx: Choose,
		words: [['You', 20530, 20710], ['just', 20710, 20910], ['choose', 20910, 21350], ['how', 21350, 21570], ['much', 21570, 21860], ['time', 21860, 22170], ['to', 22170, 22290], ['save.', 22290, 22640]],
		punches: [[20530, 0.04], [20910, 0.07], [21350, 0.04], [22290, 0.09]]},
	{name: 'Disappear', start: 751, len: 82, base: 1.04, dir: 1, Gfx: Vanish,
		words: [['then', 25130, 25220], ['the', 25220, 25380], ['notes', 25380, 25640], ['worth', 25640, 25920], ['the', 25920, 26080], ['least', 26080, 26490], ['completely', 26490, 27130], ['disappear.', 27130, 27800]],
		punches: [[25130, 0.04], [25640, 0.04], [26080, 0.07], [26490, 0.05], [27130, 0.09]]},
	{name: 'Free', start: 907, len: 81, base: 1.1, dir: -1, Gfx: Free,
		words: [['It’s', 30310, 30650], ['free', 30650, 30690], ['until', 30690, 31010], ['next', 31010, 31390], ['Friday', 31390, 31680], ['at', 31680, 31910], ['barebones.ie', 31910, 32700]],
		punches: [[30310, 0.04], [30650, 0.09], [31390, 0.08], [31910, 0.07]]},
];

export const V3_FRAMES = SHOTS.reduce((a, s) => a + s.len, 0); // 482

export const V3 = () => {
	let at = 0;
	return (
		<AbsoluteFill style={{backgroundColor: INK}}>
			{SHOTS.map((s) => {
				const from = at;
				at += s.len;
				return (
					<Sequence key={s.name} name={s.name} from={from} durationInFrames={s.len}>
						<Footage shot={s} />
						<s.Gfx />
						<Captions shot={s} />
						<Sfx at={0} src="success" volume={0.4} />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};
