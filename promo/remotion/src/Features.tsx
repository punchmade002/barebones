// Pieces shared by Reels 03 and 04 (see REEL_RULES.md). Layout for these takes: the face sits lower than in
// Reel 02 (chin ≈ y 1020–1080 after the FRAME lift below), so captions sit at the very bottom of the safe area
// (y 1500–1590). Graphics take a box: FULL = the whole screen (Reel 03), BIG = a wide card under the chin
// whose edges may run into Instagram's dead zones (Reel 04; the user OK'd that, the centre stays clear).
import {Audio, Video} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {clamp, fontFamily, out, Sfx, snap} from './Graphics';

export const TAN = 'sepia(0.22) saturate(1.35) brightness(0.92) contrast(1.04)';
// Lifts the face ~110 px: zoom 1.15 from the top edge, then shift up by exactly the extra height so no edge shows.
export const FRAME = {filter: TAN, scale: 1.15, transformOrigin: '50% 0%', translate: '0 -288px'} as const;
export const CAPTIONS_PLACE = {position: 'absolute', left: 0, right: 0, bottom: 330} as const;

type Box = {readonly left: number; readonly top: number; readonly width: number; readonly height: number};
export const FULL: Box = {left: 0, top: 0, width: 1080, height: 1920};
export const BIG: Box = {left: 40, top: 1075, width: 1000, height: 830};
// Height of the part of a box above the caption pill (captions start at y ≈ 1490): key content goes here.
const clearH = (box: Box) => Math.min(box.height, 1490 - box.top);

// One pop-up card on the centre line; snaps up in 6 frames, drops away in 4.
const Card: React.FC<{readonly box: Box; readonly length: number; readonly children: React.ReactNode; readonly bg?: string}> = ({box, length, children, bg = '#EDEBE6'}) => {
	const full = box.width === 1080;
	const f = useCurrentFrame();
	const inP = interpolate(f, [0, 6], [0, 1], {...clamp, easing: snap});
	const outP = interpolate(f, [length - 4, length], [0, 1], {...clamp, easing: out});
	return (
		<>
			<div
				style={{
					position: 'absolute',
					...box,
					borderRadius: full ? 0 : 28,
					overflow: 'hidden',
					background: bg,
					border: full ? undefined : '5px solid #EDEBE6',
					boxShadow: full ? undefined : '0 24px 60px rgba(0,0,0,0.45)',
					opacity: inP * (1 - outP),
					translate: `0 ${(1 - inP) * 140 + outP * 60}px`,
					scale: (full ? 0.9 : 0.7) + (full ? 0.1 : 0.3) * inP,
				}}
			>
				{children}
			</div>
			<Sfx at={0} src="drop" volume={0.35} />
		</>
	);
};

// A live app clip (1080×1920) in the window: fy = the clip's y pixel to centre on, z = zoom (1 = native size).
export const FeatureClip: React.FC<{readonly at: number; readonly length: number; readonly src: string; readonly from?: number; readonly fy?: number; readonly z?: number; readonly box: Box}> = ({
	box,
	at,
	length,
	src,
	from = 0,
	fy = 960,
	z = 1,
}) => (
	<Sequence from={at} durationInFrames={length} name={src}>
		<Card box={box} length={length}>
			<Video
				src={staticFile(`clips/${src}.mp4`)}
				trimBefore={Math.round(from * 30)}
				muted
				style={{position: 'absolute', width: 1080 * z, height: 1920 * z, left: (box.width - 1080 * z) / 2, top: Math.min(0, Math.max(box.height - 1920 * z, clearH(box) / 2 - fy * z))}}
			/>
		</Card>
	</Sequence>
);

// English quote learner: the blank fills with the missing word (Othello, Act 1 Scene 1).
export const QuoteCard: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = ({at, length, box}) => (
	<Sequence from={at} durationInFrames={length} name="Quote card">
		<Card box={box} length={length}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: clearH(box)}}>
				<QuoteInner />
			</div>
		</Card>
	</Sequence>
);
const QuoteInner = () => {
	const f = useCurrentFrame();
	const fill = interpolate(f, [12, 18], [0, 1], {...clamp, easing: snap});
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily, textAlign: 'center', gap: 18}}>
			<div style={{fontWeight: 800, fontSize: 34, color: '#fa4c06', letterSpacing: '0.08em'}}>OTHELLO · IAGO</div>
			<div style={{fontWeight: 900, fontSize: 70, color: '#1A1916', lineHeight: 1.1, whiteSpace: 'nowrap'}}>
				“I am not{' '}
				<span style={{display: 'inline-block', minWidth: 190, borderBottom: '6px solid #1A1916', color: '#fa4c06'}}>
					<span style={{display: 'inline-block', opacity: fill, translate: `0 ${(1 - fill) * 30}px`}}>what</span>
				</span>{' '}
				I am.”
			</div>
			<Sfx at={12} src="tick" volume={0.5} />
		</AbsoluteFill>
	);
};

// "Free": a price that drops to €0, with the URL.
export const ZeroCard: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = ({at, length, box}) => (
	<Sequence from={at} durationInFrames={length} name="€0 card">
		<Card box={box} length={length} bg="#1A1916">
			<ZeroInner k={box.width / 800} />
		</Card>
	</Sequence>
);
const ZeroInner: React.FC<{readonly k: number}> = ({k}) => {
	const f = useCurrentFrame();
	const slam = interpolate(f, [6, 11], [1.5, 1], {...clamp, easing: out});
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily, gap: 6}}>
			<div style={{fontWeight: 900, fontSize: 190 * k, lineHeight: 1, color: '#fa4c06', scale: f < 6 ? 0 : slam}}>€0</div>
			<div style={{fontWeight: 800, fontSize: 44 * k, color: '#EDEBE6'}}>barebones.ie</div>
			<Sfx at={6} src="stamp" volume={0.45} />
		</AbsoluteFill>
	);
};

// Full-screen beat on public-domain Castle Bravo footage (1954, US gov): the Studyclix logo lands on the calm horizon
// (the dim frame just before the fireball), then the detonation flash swallows it.
const PRE = 8;
export const StudyclixNuke: React.FC<{readonly length: number}> = ({length}) => {
	const f = useCurrentFrame();
	const land = interpolate(f, [0, 5], [1.7, 1], {...clamp, easing: out});
	const flash = interpolate(f, [PRE, PRE + 1, PRE + 9], [0, 1, 0], clamp);
	const burn = interpolate(f, [PRE, PRE + 4], [0, 1], clamp);
	// Blast shake decays to nothing; translation only (no rotation, see rules).
	const amp = interpolate(f, [PRE, length], [34, 0], clamp);
	const shake = f < PRE ? '0 0' : `${Math.sin(f * 2.7) * amp}px ${Math.cos(f * 3.3) * amp}px`;
	return (
		<AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
			<AbsoluteFill style={{translate: shake, scale: 1.06}}>
				<Img src={staticFile('ext/bravo-pre.png')} style={{width: '100%', height: '100%', filter: 'brightness(0.8)'}} />
				<Sequence from={PRE} layout="none">
					<Video src={staticFile('ext/bravo.mp4')} trimBefore={18} playbackRate={2} muted style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', scale: 1 + (f - PRE) * 0.005}} />
				</Sequence>
			</AbsoluteFill>
			<Img
				src={staticFile('ext/studyclix.svg')}
				style={{
					position: 'absolute',
					left: 120,
					top: 770,
					width: 840,
					scale: land + burn * 0.25,
					opacity: 1 - burn,
					filter: `brightness(${1 + burn * 5}) drop-shadow(0 10px 30px rgba(0,0,0,${0.7 * (1 - burn)}))`,
				}}
			/>
			<AbsoluteFill style={{backgroundColor: '#fff', opacity: flash}} />
			<Sfx at={0} src="stamp" volume={0.6} />
			<Sequence from={PRE} layout="none">
				<Audio src={staticFile('sfx-mixkit/explosion-blown.wav')} volume={(t) => interpolate(t, [length - PRE - 6, length - PRE - 1], [1, 0], clamp)} />
			</Sequence>
		</AbsoluteFill>
	);
};

// "Free": a huge €0 slammed straight over the face (user asked for it there, no card).
export const ZeroOverFace: React.FC<{readonly at: number; readonly length: number}> = ({at, length}) => (
	<Sequence from={at} durationInFrames={length} name="€0 over face">
		<ZeroBig length={length} />
	</Sequence>
);
const ZeroBig: React.FC<{readonly length: number}> = ({length}) => {
	const f = useCurrentFrame();
	const slam = interpolate(f, [0, 5], [1.8, 1], {...clamp, easing: out});
	const gone = interpolate(f, [length - 4, length], [1, 0], clamp);
	return (
		<AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingBottom: 380}}>
			<div style={{fontFamily, fontWeight: 900, fontSize: 470, lineHeight: 1, letterSpacing: '-0.04em', color: '#fa4c06', scale: slam, opacity: gone, textShadow: '0 12px 0 #1A1916, 0 30px 60px rgba(0,0,0,0.6)', WebkitTextStroke: '10px #1A1916', paintOrder: 'stroke fill'}}>€0</div>
			<Sfx at={0} src="stamp" volume={0.6} />
		</AbsoluteFill>
	);
};

// A tap marker: the same orange ring the recorded clips show.
const Ripple: React.FC<{readonly x: number; readonly y: number; readonly at: number}> = ({x, y, at}) => {
	const f = useCurrentFrame() - at;
	if (f < 0 || f > 12) return null;
	const p = interpolate(f, [0, 12], [0, 1], {...clamp, easing: out});
	return <div style={{position: 'absolute', left: x - 40, top: y - 40, width: 80, height: 80, borderRadius: '50%', border: '6px solid #fa4c06', background: 'rgba(250,76,6,0.2)', scale: 0.4 + p * 1.4, opacity: 1 - p}} />;
};

// Real Biology key terms (biology-notes.js, bio5-s1).
const CARDS = [
	{term: 'Organism', def: 'An individual living thing.'},
	{term: 'Metabolism', def: 'The sum of all the chemical reactions in an organism, each controlled by an enzyme.'},
];
const CYCLE = 31;

// Flashcards: tap to reveal, tap ✓ to mark learned, the card flies off and the next one lands.
export const FlashcardDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = ({at, length, box}) => (
	<Sequence from={at} durationInFrames={length} name="Flashcard demo">
		<Card box={box} length={length}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: clearH(box)}}>
				{CARDS.map((c, i) => (
					<Sequence key={c.term} from={i * CYCLE} layout="none">
						<FlashCard term={c.term} def={c.def} last={i === CARDS.length - 1} w={box.width} h={clearH(box)} />
					</Sequence>
				))}
			</div>
		</Card>
	</Sequence>
);
const FlashCard: React.FC<{readonly term: string; readonly def: string; readonly last: boolean; readonly w: number; readonly h: number}> = ({term, def, last, w, h}) => {
	const f = useCurrentFrame();
	const cw = 780;
	const ch = Math.min(310, h - 50);
	const cx = (w - cw) / 2;
	const cy = (h - ch) / 2;
	const enter = interpolate(f, [0, 6], [1, 0], {...clamp, easing: out});
	const leave = last ? 0 : interpolate(f, [CYCLE - 5, CYCLE], [0, 1], {...clamp, easing: out});
	const termOut = interpolate(f, [7, 10], [0, 1], clamp); // term leaves first, then the answer lands
	const flip = interpolate(f, [10, 14], [0, 1], {...clamp, easing: out});
	const learned = interpolate(f, [21, 26], [0, 1], {...clamp, easing: snap});
	return (
		<>
			<div
				style={{
					position: 'absolute',
					left: cx,
					top: cy,
					width: cw,
					height: ch,
					background: '#fff',
					border: '5px solid #1A1916',
					borderRadius: 30,
					overflow: 'hidden',
					translate: `${enter * w - leave * w * 1.1}px 0`,
					fontFamily,
					textAlign: 'center',
				}}
			>
				<div style={{position: 'absolute', top: 22, left: 30, fontWeight: 800, fontSize: 26, letterSpacing: '0.08em', color: '#fa4c06'}}>BIOLOGY · KEY TERM</div>
				<div style={{position: 'absolute', top: 18, right: 22, padding: '6px 16px', borderRadius: 999, background: '#fa4c06', color: '#fff', fontWeight: 900, fontSize: 26, scale: learned, opacity: learned}}>✓ LEARNED</div>
				<div style={{position: 'absolute', inset: '60px 40px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{position: 'absolute', fontWeight: 900, fontSize: 96, textTransform: 'uppercase', color: '#1A1916', opacity: 1 - termOut, translate: `0 ${-termOut * 40}px`}}>{term}</div>
					<div style={{fontWeight: 800, fontSize: def.length > 40 ? 40 : 56, lineHeight: 1.15, color: '#1A1916', opacity: flip, translate: `0 ${(1 - flip) * 40}px`}}>{def}</div>
				</div>
			</div>
			<Ripple x={w / 2} y={h / 2 + 20} at={7} />
			<Ripple x={cx + cw - 110} y={cy + 38} at={21} />
			<Sfx at={7} src="tick" volume={0.5} />
			<Sfx at={21} src="drop" volume={0.45} />
			{last ? null : <Sfx at={CYCLE - 5} src="window-close" volume={0.3} />}
		</>
	);
};

// Real model answers for LC Biology 2021 Higher Level Q13 (biology-exam-questions.js); the question itself is a paper image.
const PARTS = [
	{label: '(a)(i)', marks: 3, text: 'Metabolism is all the chemical reactions in a cell (or organism).'},
	{label: '(a)(ii)', marks: 6, text: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (+ energy)'},
];

// Marking scheme: each model answer writes itself out, then its full marks stamp on.
export const MarkingDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = ({at, length, box}) => (
	<Sequence from={at} durationInFrames={length} name="Marking scheme demo">
		<Card box={box} length={length}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: clearH(box), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily}}>
				<div style={{fontWeight: 800, fontSize: 28, letterSpacing: '0.08em', color: '#fa4c06'}}>2021 · HIGHER LEVEL · Q13 · MARKING SCHEME</div>
				{PARTS.map((p, i) => (
					<PartRow key={p.label} {...p} start={4 + Math.round(i * length * 0.45)} type={Math.round(length * 0.28)} />
				))}
			</div>
		</Card>
	</Sequence>
);
const PartRow: React.FC<{readonly label: string; readonly marks: number; readonly text: string; readonly start: number; readonly type: number}> = ({label, marks, text, start, type}) => {
	const f = useCurrentFrame();
	const shown = Math.round(interpolate(f, [start, start + type], [0, text.length], clamp));
	const stampAt = start + type + 3;
	const stamp = interpolate(f, [stampAt, stampAt + 5], [1.6, 1], {...clamp, easing: out});
	const rowIn = interpolate(f, [start - 4, start], [0, 1], clamp);
	return (
		<div style={{width: 880, display: 'flex', alignItems: 'center', gap: 22, opacity: rowIn}}>
			<div style={{width: 140, flexShrink: 0, textAlign: 'center', padding: '10px 0', borderRadius: 14, background: '#1A1916', color: '#EDEBE6', fontWeight: 900, fontSize: 30}}>{label}</div>
			<div style={{flex: 1, height: 84, display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: '#1A1916'}}>{text.slice(0, shown)}</div>
			<div style={{width: 120, flexShrink: 0, textAlign: 'center', padding: '12px 0', borderRadius: 16, background: '#fa4c06', color: '#fff', fontWeight: 900, fontSize: 34, opacity: f >= stampAt ? 1 : 0, scale: stamp}}>
				{marks}/{marks}
			</div>
			<Sfx at={stampAt} src="stamp" volume={0.4} />
		</div>
	);
};

// [word, start s, end s, page break after?] in source seconds → BrandCaptions input.
export const words = (ws: ReadonlyArray<readonly [string, number, number, boolean?]>) =>
	ws.map(([w, s, e, br]) => ({text: ` ${w}`, startMs: Math.round(s * 1000), endMs: Math.round(e * 1000), timestampMs: null, confidence: null, ...(br ? {pageBreakAfter: true} : {})}));
