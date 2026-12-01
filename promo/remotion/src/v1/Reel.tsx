// V1 "Face-first, minimal": the speaker carries the reel. Big one/two-word captions (one fixed pill zone below the chin),
// one small card per line on the x=540 centre line below them. Times: frames (30 fps) of take02.mp4; inside each
// Sequence children see SOURCE frames, so every shot knows its `start` and graphics use local frames f = frame - start.
import {Video} from '@remotion/media';
import {TransitionSeries} from '@remotion/transitions';
import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {CrunchWord} from '../CrunchWord';
import {Sfx, clamp, fontFamily, out, snap} from '../Graphics';
import {RANKED, SHUFFLED, VALUE} from '../Graphics02';

const TAN = 'sepia(0.22) saturate(1.35) brightness(0.92) contrast(1.04)';
const INK = '#1A1916';
const BONE = '#EDEBE6';
const ORANGE = '#fa4c06';
const GREY = '#CFCAC0';
const MUTE = '#8d877c';

export const V1_FRAMES = 482;

// ── Captions ─────────────────────────────────────────────────────────────────────────────────
// A page = 1–2 words; `ms` = source ms each word starts, `end` = when the page leaves. The pill's top is fixed (y 1020,
// below the chin even on the 1.08 punch-in, ~960) and its height is fixed, so only the width changes per page. The pop
// scales the WHOLE pill (text can never leave it) and the largest pill (≤ 760 × 1.05 ≈ 800) stays inside x 140–940.
type Page = {words: string[]; ms: number[]; end: number};
const CapPill: React.FC<{pages: Page[]}> = ({pages}) => {
	const frame = useCurrentFrame();
	const t = (frame / 30) * 1000;
	const page = pages.find((p) => t >= p.ms[0] && t < p.end);
	if (!page) return null;
	const since = ((t - page.ms[0]) / 1000) * 30;
	const chars = page.words.join(' ').length;
	const size = Math.min(138, 640 / (chars * 0.68));
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 1020, height: 168, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
			<div
				style={{
					background: INK, color: BONE, fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: '-0.015em',
					textTransform: 'uppercase', whiteSpace: 'nowrap', padding: '0 32px', height: 156, display: 'flex', alignItems: 'center', borderRadius: 24,
					scale: interpolate(since, [0, 3, 6], [0.86, 1.05, 1], {...clamp, easing: out}),
				}}
			>
				{page.words.map((w, i) => {
					const speaking = t >= page.ms[i] && (i === page.words.length - 1 || t < page.ms[i + 1]);
					return (
						<span key={i} style={{marginLeft: i ? '0.26em' : 0, color: speaking ? ORANGE : t < page.ms[i] ? 'rgba(237,235,230,0.38)' : BONE}}>
							{w}
						</span>
					);
				})}
			</div>
		</div>
	);
};

// ── Card ─────────────────────────────────────────────────────────────────────────────────────
// 700 wide, centred on x 540 (left 190), sits at y 1250+, clear of the pill (ends y 1188) and above y 1590.
const StartCtx = React.createContext(0);
const Card: React.FC<{at?: number; len: number; h: number; top?: number; bg?: string; noExit?: boolean; children: React.ReactNode}> = ({at = 0, len, h, top = 1250, bg = BONE, noExit, children}) => {
	const f = useCurrentFrame() - React.useContext(StartCtx);
	const exit = noExit ? len + 1 : len - 4;
	return (
		<div
			style={{
				position: 'absolute', left: 190, width: 700, top, height: h, boxSizing: 'border-box', background: bg, border: `5px solid ${INK}`, borderRadius: 28,
				boxShadow: '0 22px 60px rgba(0,0,0,0.4)', overflow: 'hidden',
				opacity: interpolate(f, [at, at + 2, exit, exit + 4], [0, 1, 1, 0], clamp),
				scale: interpolate(f, [at, at + 6, exit, exit + 4], [0.72, 1, 1, 0.9], {...clamp, easing: snap, output: 'perceptual-scale'}),
			}}
		>
			{children}
		</div>
	);
};
const label = {position: 'absolute', left: 0, right: 0, textAlign: 'center', fontFamily, fontWeight: 900, textTransform: 'uppercase', color: INK} as const;

// Local frames below are relative to the shot start.

// "Don't waste your money on grinds until you've tried this." — a €1,500 bill (estimate), then CRUNCH on "this".
const Grinds: React.FC<{start: number}> = ({start}) => {
	const f = useCurrentFrame() - start;
	const euros = Math.round(interpolate(f, [20, 44], [0, 1500], {...clamp, easing: out}) / 10) * 10;
	return (
		<>
			<Card at={18} len={52} h={250}>
				<div style={{...label, top: 18, fontSize: 138, lineHeight: 1, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em'}}>€{euros.toLocaleString('en-IE')}</div>
				<div style={{...label, top: 170, fontSize: 32, color: ORANGE, letterSpacing: '0.02em', opacity: interpolate(f, [34, 37], [0, 1], clamp)}}>a year of grinds (estimate)</div>
				<div style={{...label, top: 208, fontSize: 21, fontWeight: 800, color: MUTE, opacity: interpolate(f, [34, 37], [0, 1], clamp)}}>€50/hr · weekly · 30 weeks</div>
			</Card>
			<CrunchWord
				style={{
					position: 'absolute', left: 190, width: 700, top: 1290, height: 160,
					opacity: interpolate(f, [68, 69], [0, 1], clamp),
					scale: interpolate(f, [68, 74, 78], [0.7, 1.04, 1], {...clamp, easing: out, output: 'perceptual-scale'}),
				}}
			/>
			{[24, 32, 40].map((x) => <Sfx key={x} at={x} src="tick" volume={0.22} />)}
			<Sfx at={18} src="window-open" volume={0.2} />
			<Sfx at={48} src="window-close" volume={0.25} />
			<Sfx at={68} src="stamp" volume={0.4} />
		</>
	);
};

// "Crunch Mode ranks everything … from most to least valuable." — six real Biology chapters, shuffled → sorted.
const ROW = 42;
const Ranks: React.FC<{start: number}> = ({start}) => {
	const f = useCurrentFrame() - start;
	const sort = interpolate(f, [16, 30], [0, 1], {...clamp, easing: snap});
	return (
		<>
			<Card at={0} len={123} h={330} top={1240}>
				<div style={{...label, top: 14, fontSize: 22, color: MUTE, letterSpacing: '0.08em'}}>Biology · ranked by Crunch Mode</div>
				{RANKED.map((name, i) => {
					const y = 54 + (SHUFFLED[i] + (i - SHUFFLED[i]) * sort) * ROW;
					const col = f >= 91 && i >= 4 ? GREY : f >= 77 && i < 4 ? ORANGE : '#B9B3A7';
					return (
						<div key={i} style={{position: 'absolute', left: 30, width: 630, top: y, height: ROW - 8, display: 'flex', alignItems: 'center', gap: 14, opacity: interpolate(f, [2 + i, 4 + i], [0, 1], clamp)}}>
							<div style={{width: 270, fontFamily, fontWeight: 800, fontSize: 27, color: INK, whiteSpace: 'nowrap'}}>{name}</div>
							<div style={{flex: 1, height: 20, borderRadius: 10, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
								<div style={{width: `${VALUE[i] * 100}%`, height: '100%', borderRadius: 10, backgroundColor: col}} />
							</div>
						</div>
					);
				})}
			</Card>
			<Sfx at={0} src="window-open" volume={0.2} />
			<Sfx at={16} src="window-close" volume={0.22} />
			<Sfx at={77} src="drop" volume={0.3} />
		</>
	);
};

// "then cut what you don't need." — the two low-value chapters get struck through and drop out.
const Cut: React.FC<{start: number}> = ({start}) => {
	const f = useCurrentFrame() - start;
	const fall = interpolate(f, [34, 46], [0, 1], clamp);
	const rows = [['Enzymes', 0], ['Transport in Plants', 1], ['Immunity', 2]] as const;
	return (
		<>
			<Card at={0} len={50} h={236}>
				{rows.map(([name, i]) => {
					const gone = i > 0;
					const sw = interpolate(f, [7 + (i - 1) * 4, 14 + (i - 1) * 4], [0, 1], {...clamp, easing: out});
					return (
						<div key={name} style={{position: 'absolute', left: 0, right: 0, top: 22 + i * 66, height: 56, display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: gone ? 1 - fall : 1, translate: gone ? `0px ${fall * 50}px` : undefined}}>
							<div style={{position: 'relative', fontFamily, fontWeight: 900, fontSize: 46, textTransform: 'uppercase', color: gone && sw > 0.5 ? MUTE : INK, whiteSpace: 'nowrap'}}>
								{name}
								{gone && <div style={{position: 'absolute', left: -10, top: '52%', height: 7, borderRadius: 4, background: ORANGE, width: `calc(${sw * 100}% + 20px)`}} />}
							</div>
						</div>
					);
				})}
			</Card>
			<Sfx at={0} src="window-open" volume={0.2} />
			<Sfx at={7} src="window-close" volume={0.25} />
			<Sfx at={34} src="drop" volume={0.3} />
		</>
	);
};

// "You just choose how much time to save." — the slider slides on "choose".
const Choose: React.FC<{start: number}> = ({start}) => {
	const f = useCurrentFrame() - start;
	const p = interpolate(f, [14, 52], [0.12, 0.78], {...clamp, easing: out});
	return (
		<>
			<Card at={0} len={66} h={190}>
				<div style={{...label, top: 28, fontSize: 40, letterSpacing: '0.04em'}}>Time to save</div>
				<div style={{position: 'absolute', left: 60, width: 580, top: 108, height: 26, borderRadius: 13, background: '#DDD9D0'}}>
					<div style={{width: `${p * 100}%`, height: '100%', borderRadius: 13, background: ORANGE}} />
					<div style={{position: 'absolute', left: `calc(${p * 100}% - 29px)`, top: -16, width: 58, height: 58, borderRadius: 29, background: BONE, border: `7px solid ${INK}`, boxSizing: 'border-box'}} />
				</div>
			</Card>
			<Sfx at={0} src="window-open" volume={0.2} />
			<Sfx at={14} src="window-close" volume={0.2} />
			<Sfx at={54} src="tick" volume={0.25} />
		</>
	);
};

// "then the notes worth the least completely disappear." — five notes, the bottom three dissolve.
const Notes: React.FC<{start: number}> = ({start}) => {
	const f = useCurrentFrame() - start;
	return (
		<>
			<Card at={6} len={74} h={290}>
				<div style={{...label, top: 14, fontSize: 22, color: MUTE, letterSpacing: '0.08em'}}>Your notes</div>
				{[0, 1, 2, 3, 4].map((i) => {
					const gone = i >= 2 ? interpolate(f, [44 + (4 - i) * 5, 52 + (4 - i) * 5], [0, 1], clamp) : 0;
					return (
						<div key={i} style={{position: 'absolute', left: 50, right: 50, top: 56 + i * 44, height: 34, display: 'flex', alignItems: 'center', gap: 16, opacity: 1 - gone, scale: 1 - gone * 0.1}}>
							<div style={{width: 18, height: 18, borderRadius: 9, background: i < 2 ? ORANGE : '#B9B3A7'}} />
							<div style={{height: 16, borderRadius: 8, background: '#DDD9D0', width: [420, 360, 450, 330, 390][i]}} />
						</div>
					);
				})}
			</Card>
			<Sfx at={6} src="window-open" volume={0.2} />
			<Sfx at={44} src="success" volume={0.25} />
		</>
	);
};

// "It's free until next Friday at barebones.ie." — a FREE card on "free".
const Free: React.FC<{start: number}> = ({start}) => {
	const f = useCurrentFrame() - start;
	return (
		<>
			<Card at={12} len={81} h={236} bg={ORANGE} noExit>
				<div style={{...label, top: 10, fontSize: 150, lineHeight: 1.1, color: BONE}}>Free</div>
				<div style={{...label, top: 172, fontSize: 34, color: INK, letterSpacing: '0.04em', opacity: interpolate(f, [35, 38], [0, 1], clamp)}}>until next Friday</div>
			</Card>
			<Sfx at={12} src="stamp" volume={0.35} />
		</>
	);
};

// ── Shots (Reel02 cuts; last ends at source frame 988) ──────────────────────────────────────
const shot = ({start, frames, zoom, pages, children}: {start: number; frames: number; zoom?: boolean; pages: Page[]; children: React.ReactNode}) => (
	<TransitionSeries.Sequence key={start} trimBefore={start} durationInFrames={frames}>
		<Video src={staticFile('take02.mp4')} style={{filter: TAN, ...(zoom ? {scale: 1.08, transformOrigin: '50% 30%'} : {})}} />
		<CapPill pages={pages} />
		<StartCtx.Provider value={start}><AbsoluteFill>{children}</AbsoluteFill></StartCtx.Provider>
	</TransitionSeries.Sequence>
);

const pg = (words: string, ms: number[], end: number): Page => ({words: words.split(' '), ms, end});

export const V1 = () => (
	<AbsoluteFill style={{backgroundColor: INK}}>
		<TransitionSeries name="Shots">
			{shot({start: 72, frames: 80, pages: [
				pg('Don’t waste', [2470, 2580], 2860), pg('your money', [2860, 3080], 3380), pg('on grinds', [3380, 3520], 4040),
				pg('until you’ve', [4040, 4260], 4520), pg('tried this.', [4520, 4740], 5100),
			], children: <Grinds start={72} />})}
			{shot({start: 198, frames: 123, zoom: true, pages: [
				pg('Crunch Mode', [6680, 6890], 7120), pg('ranks', [7120], 7400), pg('everything', [7400], 7990), pg('on the', [7990, 8100], 8250),
				pg('Leaving Cert', [8250, 8660], 9020), pg('from most', [9020, 9170], 9450), pg('to least', [9450, 9620], 10020), pg('valuable.', [10020], 10800),
			], children: <Ranks start={198} />})}
			{shot({start: 476, frames: 50, pages: [pg('then cut', [15910, 16090], 16310), pg('what you', [16310, 16600], 16820), pg('don’t need.', [16820, 17180], 17700)], children: <Cut start={476} />})}
			{shot({start: 613, frames: 66, zoom: true, pages: [
				pg('You just', [20530, 20710], 20910), pg('choose', [20910], 21350), pg('how much', [21350, 21570], 21860), pg('time to', [21860, 22170], 22290), pg('save.', [22290], 22900),
			], children: <Choose start={613} />})}
			{shot({start: 751, frames: 82, pages: [
				pg('then the', [25130, 25220], 25380), pg('notes', [25380], 25640), pg('worth the', [25640, 25920], 26080), pg('least', [26080], 26490),
				pg('completely', [26490], 27130), pg('disappear.', [27130], 28000),
			], children: <Notes start={751} />})}
			{shot({start: 907, frames: 81, zoom: true, pages: [
				pg('It’s free', [30310, 30650], 30690), pg('until next', [30690, 31010], 31390), pg('Friday', [31390], 31680), pg('at', [31680], 31910), pg('barebones.ie', [31910], 33000),
			], children: <Free start={907} />})}
		</TransitionSeries>
	</AbsoluteFill>
);
