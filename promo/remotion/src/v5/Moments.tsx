// V5 "Kinetic typography": full-width type panels (y 0–1010) that cover the face on key words; the face and the
// regular captions (pill bottom y 1200) are on screen between them. All type is horizontal, centred on x = 540.
// Frames below are local to each panel; panels start at the source frame given on their Sequence.
import React from 'react';
import {Easing, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {CrunchWord} from '../CrunchWord';
import {Sfx as BaseSfx, clamp, fontFamily, out, snap} from '../Graphics';
import {RANKED, SHUFFLED, VALUE} from '../Graphics02';

// Quieter than the shared mix so voice + effects stay under 0 dBFS.
const Sfx: React.FC<{readonly at: number; readonly src: string; readonly volume: number}> = ({volume, ...r}) => <BaseSfx {...r} volume={volume * 0.55} />;

const INK = '#1A1916';
const BONE = '#EDEBE6';
const ORANGE = '#fa4c06';
const GREY = '#CFCAC0';
const MUTE = '#6b6760';
const PANEL_H = 1010;

// Type line: a 1000-wide box centred on x = 540, box height = font size.
const Line: React.FC<{readonly y: number; readonly size: number; readonly color?: string; readonly style?: React.CSSProperties; readonly children: React.ReactNode}> = ({y, size, color = INK, style, children}) => (
	<div style={{position: 'absolute', left: 40, width: 1000, top: y, height: size, textAlign: 'center', whiteSpace: 'nowrap', fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: '-0.02em', textTransform: 'uppercase', color, ...style}}>
		{children}
	</div>
);

const pop = (f: number, at: number) => ({
	opacity: interpolate(f, [at, at + 1], [0, 1], clamp),
	scale: interpolate(f, [at, at + 6], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale' as const}),
});

// Letters rise through a mask, one frame apart.
const Rise: React.FC<{readonly text: string; readonly at: number; readonly y: number; readonly size: number; readonly color?: string}> = ({text, at, y, size, color}) => {
	const f = useCurrentFrame();
	return (
		<Line y={y} size={size} color={color} style={{overflow: 'hidden', height: size * 1.05}}>
			{[...text].map((c, i) => (
				<span key={i} style={{display: 'inline-block', translate: `0px ${interpolate(f, [at + i, at + i + 5], [110, 0], {...clamp, easing: out})}%`}}>{c}</span>
			))}
		</Line>
	);
};

const PanelBody: React.FC<{readonly len: number; readonly bg: string; readonly children: React.ReactNode}> = ({len, bg, children}) => {
	const f = useCurrentFrame();
	const enter = interpolate(f, [0, 6], [0, 1], {...clamp, easing: out});
	const exit = len > 70 && bg === INK ? 0 : interpolate(f, [len - 5, len], [0, 1], clamp); // the last panel holds to the end
	return (
		<>
			<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: PANEL_H, backgroundColor: bg, borderBottom: `12px solid ${ORANGE}`, boxSizing: 'content-box', clipPath: `inset(${exit * 100}% 0 ${(1 - enter) * 100}% 0)`}}>
				{children}
			</div>
			<Sfx at={0} src="window-open" volume={0.22} />
			{!(len > 70 && bg === INK) && <Sfx at={len - 5} src="window-close" volume={0.28} />}
		</>
	);
};

const Panel: React.FC<{readonly at: number; readonly len: number; readonly bg: string; readonly children: React.ReactNode}> = ({at, len, bg, children}) => (
	<Sequence from={at} durationInFrames={len} layout="none">
		<PanelBody len={len} bg={bg}>{children}</PanelBody>
	</Sequence>
);

// The panel's own clock for children (Sequence resets the frame).
const P: React.FC<{readonly at: number; readonly len: number; readonly bg: string; readonly children: (f: number) => React.ReactNode}> = ({at, len, bg, children}) => (
	<Panel at={at} len={len} bg={bg}>
		<Inner>{children}</Inner>
	</Panel>
);
const Inner: React.FC<{readonly children: (f: number) => React.ReactNode}> = ({children}) => <>{children(useCurrentFrame())}</>;

// ── Hook: €1,500 → GRINDS ────────────────────────────────────────────────────────────────────
export const Grinds: React.FC = () => (
	<P at={92} len={60} bg={BONE}>
		{(f) => {
			const euros = Math.round(interpolate(f, [1, 13], [0, 1500], {...clamp, easing: out}) / 10) * 10;
			return (
				<>
					<Line y={300} size={250} style={{fontVariantNumeric: 'tabular-nums', ...pop(f, 1)}}>€{euros.toLocaleString('en-IE')}</Line>
					<Rise text="GRINDS" at={13} y={590} size={230} color={ORANGE} />
					<Line y={880} size={32} color={MUTE} style={{letterSpacing: '0.04em', opacity: interpolate(f, [18, 22], [0, 1], clamp)}}>A YEAR · ESTIMATE · €50/HR · WEEKLY · 30 WEEKS</Line>
					{[3, 5, 7, 9, 11, 13].map((a) => <Sfx key={a} at={a} src="tick" volume={0.3} />)}
					<Sfx at={13} src="stamp" volume={0.4} />
				</>
			);
		}}
	</P>
);

// ── CRUNCH MODE RANKS ────────────────────────────────────────────────────────────────────────
export const CrunchRanks: React.FC = () => (
	<P at={198} len={28} bg={INK}>
		{(f) => (
			<>
				<div style={{position: 'absolute', left: 60, top: 290, width: 960, height: 320, transformOrigin: '50% 50%', ...pop(f, 1)}}>
					<CrunchWord style={{width: 960, height: 320}} />
				</div>
				<Line y={650} size={150} color={BONE} style={pop(f, 9)}>MODE</Line>
				<Line y={810} size={170} color={ORANGE} style={pop(f, 16)}>RANKS</Line>
				<Sfx at={1} src="stamp" volume={0.45} />
				<Sfx at={16} src="drop" volume={0.4} />
			</>
		)}
	</P>
);

// ── MOST → LEAST valuable: the real Biology order ────────────────────────────────────────────
const ROWH = 66;
export const MostLeast: React.FC = () => (
	<P at={268} len={53} bg={BONE}>
		{(f) => {
			const sort = interpolate(f, [8, 20], [0, 1], {...clamp, easing: snap});
			return (
				<>
					<Line y={270} size={150} color={ORANGE} style={pop(f, 7)}>MOST</Line>
					{RANKED.map((name, i) => {
						const slot = SHUFFLED[i] + (i - SHUFFLED[i]) * sort;
						return (
							<div
								key={name}
								style={{
									position: 'absolute', left: 90, width: 900, top: 450 + slot * ROWH, height: ROWH - 10, display: 'flex', alignItems: 'center', gap: 24,
									opacity: interpolate(f, [i, i + 2], [0, 1], clamp),
									scale: interpolate(f, [i, i + 5], [0.7, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
								}}
							>
								<div style={{width: 400, fontFamily, fontWeight: 800, fontSize: 40, color: INK, whiteSpace: 'nowrap'}}>{name}</div>
								<div style={{flex: 1, height: 26, borderRadius: 13, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
									<div style={{width: `${VALUE[i] * 100}%`, height: '100%', borderRadius: 13, backgroundColor: i < 4 ? ORANGE : GREY}} />
								</div>
							</div>
						);
					})}
					<Line y={885} size={110} color="#8d877c" style={pop(f, 21)}>LEAST</Line>
					<Sfx at={8} src="window-close" volume={0.3} />
					<Sfx at={7} src="stamp" volume={0.4} />
					<Sfx at={21} src="drop" volume={0.4} />
				</>
			);
		}}
	</P>
);

// ── CUT: the word is sliced in two ───────────────────────────────────────────────────────────
const CUT = 380;
export const Cut: React.FC = () => (
	<P at={478} len={44} bg={INK}>
		{(f) => {
			const sweep = interpolate(f, [5, 11], [0, 1080], {...clamp, easing: out});
			const gap = interpolate(f, [11, 17], [0, 56], {...clamp, easing: snap});
			const fall = interpolate(f, [30, 38], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
			const half = (top: boolean): React.CSSProperties => ({
				clipPath: top ? 'inset(0 0 52% 0)' : 'inset(48% 0 0 0)',
				translate: `0px ${(top ? -gap / 2 : gap / 2) * 1}px`,
			});
			return (
				<>
					<Line y={320} size={CUT} color={ORANGE} style={{...half(true), ...pop(f, 1)}}>CUT</Line>
					<Line y={320} size={CUT} color={ORANGE} style={{...half(false), ...pop(f, 1)}}>CUT</Line>
					<div style={{position: 'absolute', left: 0, top: 320 + CUT * 0.5 - 4, height: 8, width: sweep, backgroundColor: BONE, opacity: interpolate(f, [11, 16], [1, 0], clamp)}} />
					{['Transport in Plants', 'Immunity'].map((n, i) => (
						<div key={n} style={{position: 'absolute', left: 40, width: 1000, top: 800 + i * 80, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 52, lineHeight: 1, color: '#8d877c', textTransform: 'uppercase', whiteSpace: 'nowrap', opacity: interpolate(f, [18 + i * 2, 21 + i * 2], [0, 1], clamp) * (1 - fall), translate: `0px ${fall * 150}px`}}>
							<span style={{textDecoration: `line-through ${ORANGE} 6px`}}>{n}</span>
						</div>
					))}
					<Sfx at={5} src="window-close" volume={0.35} />
					<Sfx at={11} src="stamp" volume={0.4} />
					<Sfx at={30} src="drop" volume={0.4} />
				</>
			);
		}}
	</P>
);

// ── CHOOSE → SAVE: the real target-grade control, no invented number ─────────────────────────
const GRADES = [['H4', 60], ['H3', 70], ['H2', 80], ['H1', 90], ['', 100]] as const;
export const Choose: React.FC = () => (
	<P at={624} len={55} bg={BONE}>
		{(f) => {
			const target = interpolate(f, [16, 40], [100, 70], {...clamp, easing: Easing.inOut(Easing.cubic)});
			const x = (g: number) => 140 + ((g - 55) / 45) * 800;
			const swap = interpolate(f, [43, 48], [0, 1], {...clamp, easing: out});
			return (
				<>
					<div style={{position: 'absolute', left: 40, width: 1000, top: 290, height: 230, overflow: 'hidden'}}>
						<Line y={0} size={200} color={ORANGE} style={{translate: `0px ${-swap * 110}%`, ...pop(f, 3)}}>CHOOSE</Line>
						<Line y={0} size={200} color={INK} style={{translate: `0px ${(1 - swap) * 110}%`}}>SAVE</Line>
					</div>
					<Line y={575} size={36} color={MUTE} style={{letterSpacing: '0.04em', opacity: interpolate(f, [8, 12], [0, 1], clamp)}}>TARGET GRADE</Line>
					<div style={{position: 'absolute', left: x(55), width: x(100) - x(55), top: 650, height: 18, borderRadius: 9, backgroundColor: '#DDD9D0'}} />
					<div style={{position: 'absolute', left: x(55), width: x(target) - x(55), top: 650, height: 18, borderRadius: 9, backgroundColor: ORANGE}} />
					{GRADES.map(([g, v]) => (
						<div key={v} style={{position: 'absolute', left: x(v) - 40, width: 80, top: 700, textAlign: 'center', fontFamily, fontWeight: 800, fontSize: 32, color: '#8d877c'}}>{g}</div>
					))}
					<div style={{position: 'absolute', left: x(target) - 32, top: 627, width: 64, height: 64, borderRadius: 32, backgroundColor: INK, border: `8px solid ${ORANGE}`, boxSizing: 'border-box', scale: interpolate(f, [14, 17, 40, 43], [1, 1.2, 1.2, 1], clamp)}} />
					<div style={{position: 'absolute', left: 140, top: 790, fontFamily, fontWeight: 900, fontSize: 34, color: INK}}>STUDY TIME</div>
					<div style={{position: 'absolute', left: 140, top: 842, width: 800, height: 64, borderRadius: 14, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
						<div style={{height: '100%', borderRadius: 14, backgroundColor: INK, width: `${interpolate(f, [16, 44], [100, 42], {...clamp, easing: Easing.inOut(Easing.cubic)})}%`}} />
					</div>
					{[18, 24, 30, 36].map((a) => <Sfx key={a} at={a} src="tick" volume={0.35} />)}
					<Sfx at={3} src="stamp" volume={0.35} />
					<Sfx at={43} src="stamp" volume={0.45} />
				</>
			);
		}}
	</P>
);

// ── Notes: the low-value lines go, then DISAPPEAR loses its own letters ──────────────────────
const LINES = [{w: 640, keep: true}, {w: 520, keep: false}, {w: 700, keep: true}, {w: 450, keep: false}, {w: 600, keep: true}, {w: 560, keep: false}];
const WORD = 'DISAPPEAR';
export const Disappear: React.FC = () => (
	<P at={758} len={76} bg={BONE}>
		{(f) => {
			const gone = interpolate(f, [37, 50], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
			const close = interpolate(f, [48, 56], [0, 1], {...clamp, easing: snap});
			const flag = interpolate(f, [24, 27], [0, 1], clamp);
			return (
				<>
					<Line y={270} size={40} color={INK} style={{letterSpacing: '0.02em', opacity: interpolate(f, [2, 5], [0, 1], clamp)}}>PHOTOSYNTHESIS · NOTES</Line>
					{LINES.map((l, i) => {
						const keptAbove = LINES.slice(0, i).filter((x) => x.keep).length;
						const y = 350 + (i + (keptAbove - i) * close) * 64;
						return (
							<div key={i} style={{position: 'absolute', left: 540 - 400, width: 800, top: y, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 18, opacity: interpolate(f, [3 + i, 5 + i], [0, 1], clamp) * (l.keep ? 1 : 1 - gone), scale: l.keep ? undefined : `${1 + gone * 0.1} ${1 - gone}`, filter: l.keep ? undefined : `blur(${gone * 8}px)`}}>
								<div style={{width: 20, height: 20, borderRadius: 10, boxSizing: 'border-box', backgroundColor: l.keep ? ORANGE : 'transparent', border: `4px solid ${l.keep ? ORANGE : '#B3ADA2'}`}} />
								<div style={{width: l.w - 90, height: 20, borderRadius: 10, backgroundColor: !l.keep && flag > 0.5 ? '#f3b9a0' : '#B9B3A8'}} />
							</div>
						);
					})}
					<Line y={760} size={52} color={ORANGE} style={{letterSpacing: '0.06em', opacity: interpolate(f, [36, 38], [0, 1], clamp)}}>COMPLETELY</Line>
					<Line y={840} size={146} color={INK}>
						{[...WORD].map((c, i) => {
							const a = 37 + i; // letters appear on "completely", vanish on "disappear"
							const v = interpolate(f, [56 + i * 1.4, 61 + i * 1.4], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
							return (
								<span key={i} style={{display: 'inline-block', opacity: interpolate(f, [a, a + 2], [0, 1], clamp) * (1 - v), scale: `${1 + v * 0.3} ${1 - v}`, filter: `blur(${v * 10}px)`, translate: `0px ${-v * 30}px`}}>{c}</span>
							);
						})}
					</Line>
					<Sfx at={27} src="tick" volume={0.4} />
					<Sfx at={37} src="window-close" volume={0.4} />
					<Sfx at={57} src="success" volume={0.3} />
				</>
			);
		}}
	</P>
);

// ── FREE / FRIDAY / barebones.ie ─────────────────────────────────────────────────────────────
export const Free: React.FC = () => (
	<P at={917} len={71} bg={INK}>
		{(f) => (
			<>
				<Line y={280} size={300} color={ORANGE} style={pop(f, 2)}>FREE</Line>
				<Line y={610} size={80} color={BONE} style={{letterSpacing: '0.08em', ...pop(f, 4)}}>UNTIL NEXT</Line>
				<Rise text="FRIDAY" at={25} y={700} size={200} color={BONE} />
				<div style={{position: 'absolute', left: 140, width: 800, top: 905, height: 88, borderRadius: 18, backgroundColor: ORANGE, display: 'flex', alignItems: 'center', justifyContent: 'center', ...pop(f, 40)}}>
					<div style={{fontFamily, fontWeight: 900, fontSize: 74, lineHeight: 1, color: INK, letterSpacing: '-0.02em', whiteSpace: 'nowrap'}}>barebones.ie</div>
				</div>
				<Sfx at={2} src="stamp" volume={0.45} />
				<Sfx at={25} src="drop" volume={0.4} />
				<Sfx at={40} src="success" volume={0.35} />
			</>
		)}
	</P>
);
