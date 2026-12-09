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

// "Free": a huge €0 slammed on just below the mouth (user asked for it there, no card), gone by "users".
export const ZeroOverFace: React.FC<{readonly at: number; readonly length: number}> = ({at, length}) => (
	<Sequence from={at} durationInFrames={length} name="€0 over face">
		<ZeroBig length={length} />
	</Sequence>
);
const ZERO_SIZE = 610; // glyph ≈ 0.86 × size tall: 957–1480, between the mouth and the captions; ≈ 770 wide (safe max 800)
const ZERO_TOP = 914;
const ZeroBig: React.FC<{readonly length: number}> = ({length}) => {
	const f = useCurrentFrame();
	const slam = interpolate(f, [0, 5], [1.8, 1], {...clamp, easing: out});
	const gone = interpolate(f, [length - 4, length], [1, 0], clamp);
	return (
		<AbsoluteFill>
			<div style={{position: 'absolute', left: 0, right: 0, top: ZERO_TOP, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: ZERO_SIZE, lineHeight: 1, letterSpacing: '-0.04em', color: '#fa4c06', scale: slam, transformOrigin: '50% 30%', opacity: gone, textShadow: '0 30px 60px rgba(0,0,0,0.5)', WebkitTextStroke: '22px #000', paintOrder: 'stroke fill'}}>€0</div>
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
				<div style={{position: 'absolute', top: 18, right: 22, padding: '6px 18px', borderRadius: 999, background: '#fa4c06', color: '#fff', fontWeight: 900, fontSize: 40, scale: learned, opacity: learned}}>✓ LEARNED</div>
				<div style={{position: 'absolute', inset: '80px 40px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{position: 'absolute', fontWeight: 900, fontSize: 96, textTransform: 'uppercase', color: '#1A1916', opacity: 1 - termOut, translate: `0 ${-termOut * 40}px`}}>{term}</div>
					<div style={{fontWeight: 800, fontSize: def.length > 40 ? 40 : 56, lineHeight: 1.15, color: '#1A1916', opacity: flip, translate: `0 ${(1 - flip) * 40}px`}}>{def}</div>
				</div>
			</div>
			<Ripple x={w / 2} y={h / 2 + 20} at={7} />
			<Ripple x={cx + cw - 130} y={cy + 48} at={21} />
			<Sfx at={7} src="tick" volume={0.5} />
			<Sfx at={21} src="drop" volume={0.45} />
			{last ? null : <Sfx at={CYCLE - 5} src="window-close" volume={0.3} />}
		</>
	);
};

// Real model answers for LC Biology 2021 Higher Level Q13 (biology-exam-questions.js); the question itself is a paper image.
const PARTS = [
	{label: '(a)(i)', marks: 3, text: 'Metabolism is all the chemical reactions in a cell (or organism).'},
	{label: '(a)(ii)', marks: 6, text: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O (+ energy)', wide: true},
];

// Marking scheme: each model answer writes itself out, then its full marks stamp on.
export const MarkingDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = ({at, length, box}) => (
	<Sequence from={at} durationInFrames={length} name="Marking scheme demo">
		<Card box={box} length={length}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: clearH(box), display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 22, fontFamily}}>
				<div style={{fontWeight: 800, fontSize: 34, letterSpacing: '0.08em', color: '#fa4c06'}}>2021 · HL · Q13 · MARKING SCHEME</div>
				{PARTS.map((p, i) => (
					<PartRow key={p.label} {...p} start={4 + Math.round(i * length * 0.45)} type={Math.round(length * 0.28)} />
				))}
			</div>
		</Card>
	</Sequence>
);
// wide: the answer gets its own full-width line under the label (the equation is too long to share a row).
const PartRow: React.FC<{readonly label: string; readonly marks: number; readonly text: string; readonly start: number; readonly type: number; readonly wide?: boolean}> = ({label, marks, text, start, type, wide}) => {
	const f = useCurrentFrame();
	const shown = Math.round(interpolate(f, [start, start + type], [0, text.length], clamp));
	const stampAt = start + type + 3;
	const stamp = interpolate(f, [stampAt, stampAt + 5], [1.6, 1], {...clamp, easing: out});
	const rowIn = interpolate(f, [start - 4, start], [0, 1], clamp);
	return (
		<div style={{width: 880, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: wide ? '8px 22px' : 22, opacity: rowIn}}>
			<div style={{width: 140, flexShrink: 0, textAlign: 'center', padding: '10px 0', borderRadius: 14, background: '#1A1916', color: '#EDEBE6', fontWeight: 900, fontSize: 30}}>{label}</div>
			<div style={{flex: wide ? undefined : 1, width: wide ? 880 : undefined, order: wide ? 3 : undefined, height: wide ? 50 : 84, display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: '#1A1916', whiteSpace: wide ? 'nowrap' : undefined}}>{text.slice(0, shown)}</div>
			{wide ? <div style={{flex: 1}} /> : null}
			<div style={{width: 120, flexShrink: 0, textAlign: 'center', padding: '12px 0', borderRadius: 16, background: '#fa4c06', color: '#fff', fontWeight: 900, fontSize: 34, opacity: f >= stampAt ? 1 : 0, scale: stamp}}>
				{marks}/{marks}
			</div>
			<Sfx at={stampAt} src="stamp" volume={0.4} />
		</div>
	);
};


// Shared layout for the custom points: content centred in the part of the box above the captions.
// Full screen (Reel 03's every-second point): centred between Instagram's top bar (y 240) and the captions, 1.2× bigger (≤ 1000 px wide).
const Stage: React.FC<{readonly box: Box; readonly children: React.ReactNode; readonly gap?: number}> = ({box, children, gap = 20}) => {
	const full = box.width === 1080;
	const top = full ? 240 : 0;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top, height: clearH(box) - top, display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily, color: '#1A1916'}}>
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap, scale: full ? 1.2 : 1}}>{children}</div>
		</div>
	);
};
const Eyebrow: React.FC<{readonly children: React.ReactNode}> = ({children}) => (
	<div style={{fontWeight: 800, fontSize: 34, letterSpacing: '0.08em', color: '#fa4c06'}}>{children}</div>
);
const pop = (f: number, at: number) => interpolate(f, [at, at + 6], [0, 1], {...clamp, easing: snap});
const Point: React.FC<{readonly at: number; readonly length: number; readonly box: Box; readonly name: string; readonly children: React.ReactNode}> = ({at, length, box, name, children}) => (
	<Sequence from={at} durationInFrames={length} name={name}>
		<Card box={box} length={length}>
			{children}
		</Card>
	</Sequence>
);

// "The Leaving Cert cheat code": the wordmark lands, "Start studying free" is tapped and unlocks.
// chips: the site's main sections pop in under the wordmark ("their whole site"), from that frame on. tap = frame the button is pressed.
const SECTIONS = ['Flashcards', 'Notes', 'Past papers', 'Marking schemes'];
export const StartDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box; readonly tap?: number; readonly chips?: number}> = ({tap = 22, chips, ...p}) => (
	<Point {...p} name="Start demo">
		<StartInner box={p.box} tap={tap} chips={chips} />
	</Point>
);
const StartInner: React.FC<{readonly box: Box; readonly tap: number; readonly chips?: number}> = ({box, tap, chips}) => {
	const f = useCurrentFrame();
	const land = interpolate(f, [0, 6], [1.5, 1], {...clamp, easing: out});
	const tapped = f >= tap;
	const press = interpolate(f, [tap - 2, tap, tap + 3], [1, 0.92, 1], clamp);
	const btnAt = chips === undefined ? 8 : chips + 4 * SECTIONS.length;
	return (
		<Stage box={box} gap={34}>
			<div style={{fontWeight: 900, fontSize: 150, lineHeight: 1, letterSpacing: '-0.03em', color: '#fa4c06', scale: land}}>barebones</div>
			{chips === undefined ? null : (
				<div style={{width: 760, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16}}>
					{SECTIONS.map((s, i) => (
						<div key={s} style={{padding: '12px 26px', borderRadius: 999, border: '4px solid #1A1916', fontWeight: 800, fontSize: 38, scale: 0.6 + 0.4 * pop(f, chips + i * 4), opacity: pop(f, chips + i * 4)}}>
							{s}
							<Sfx at={chips + i * 4} src="tick" volume={0.3} />
						</div>
					))}
				</div>
			)}
			<div style={{position: 'relative', padding: '26px 54px', borderRadius: 22, background: tapped ? '#fa4c06' : '#1A1916', color: '#EDEBE6', fontWeight: 900, fontSize: 50, scale: press * (0.6 + 0.4 * pop(f, btnAt)), opacity: pop(f, btnAt)}}>
				{tapped ? '✓ Unlocked' : 'Start studying free'}
				<div style={{position: 'absolute', left: '50%', top: '50%'}}>
					<Ripple x={0} y={0} at={tap - 2} />
				</div>
			</div>
			<Sfx at={tap} src="stamp" volume={0.35} />
		</Stage>
	);
};

// "AAC guides, exam guides": real Biology AAC checklist (aac-guides.js), then the Higher Level paper guide (biology-exam-info.js).
const AAC_STEPS = ['Pick one testable research question', 'Research two reliable sources', 'Write your own hypothesis'];
const EXAM_FACTS = ['2h 30m · 300 marks', 'Question 1 is compulsory', 'Then any 5 of Questions 2–7'];
export const GuidesDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box; readonly swap?: number}> = ({swap = 18, ...p}) => (
	<Point {...p} name="Guides demo">
		<GuidesInner box={p.box} swap={swap} />
	</Point>
);
const GuidesInner: React.FC<{readonly box: Box; readonly swap: number}> = ({box, swap}) => {
	const f = useCurrentFrame();
	const exam = f >= swap;
	const t = exam ? f - swap : f;
	const tab = (on: boolean, label: string) => (
		<div style={{padding: '10px 26px', borderRadius: 999, background: on ? '#fa4c06' : 'transparent', border: '4px solid #fa4c06', color: on ? '#fff' : '#fa4c06', fontWeight: 900, fontSize: 34}}>{label}</div>
	);
	return (
		<Stage box={box} gap={16}>
			<div style={{display: 'flex', gap: 16}}>
				{tab(!exam, 'AAC GUIDE')}
				{tab(exam, 'EXAM GUIDE')}
			</div>
			<div style={{fontWeight: 900, fontSize: 44}}>{exam ? 'Biology · Higher Level paper' : 'Biology in Practice Investigation'}</div>
			{(exam ? EXAM_FACTS : AAC_STEPS).map((s, i) => {
				const on = pop(t, 2 + i * 4);
				return (
					<div key={s} style={{width: 760, display: 'flex', alignItems: 'center', gap: 20, opacity: on, translate: `${(1 - on) * 60}px 0`}}>
						<div style={{width: 46, height: 46, flexShrink: 0, borderRadius: 12, background: '#fa4c06', color: '#fff', fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{exam ? i + 1 : '✓'}</div>
						<div style={{fontWeight: 700, fontSize: 38}}>{s}</div>
					</div>
				);
			})}
			<Sfx at={swap} src="window-close" volume={0.3} />
			{[0, 1, 2].map((i) => <Sfx key={i} at={2 + i * 4} src="tick" volume={0.35} />)}
		</Stage>
	);
};

// "Every note on 10 subjects": a real Enzymes note gets highlighted, then the subject pill flicks through all ten note subjects.
const NOTE_SUBJECTS = ['Biology', 'Chemistry', 'Physics', 'English', 'History', 'Geography', 'Business', 'Economics', 'PE', 'Home Ec'];
export const NotesDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box; readonly flick?: number}> = ({flick = 13, ...p}) => (
	<Point {...p} name="Notes demo">
		<NotesInner box={p.box} flick={flick} />
	</Point>
);
const NotesInner: React.FC<{readonly box: Box; readonly flick: number}> = ({box, flick}) => {
	const f = useCurrentFrame();
	const i = Math.min(NOTE_SUBJECTS.length - 1, Math.max(0, Math.floor((f - flick) / 2)));
	const sweep = interpolate(f, [3, 12], [0, 100], clamp);
	return (
		<Stage box={box} gap={22}>
			<div style={{display: 'flex', alignItems: 'center', gap: 16}}>
				<div style={{width: 300, textAlign: 'center', padding: '10px 0', borderRadius: 999, background: '#1A1916', color: '#EDEBE6', fontWeight: 900, fontSize: 38}}>{NOTE_SUBJECTS[i]}</div>
				<div style={{fontWeight: 900, fontSize: 38, color: '#fa4c06', width: 110}}>{f >= flick ? `${i + 1}/10` : ''}</div>
			</div>
			<div style={{fontWeight: 900, fontSize: 50}}>13.1 Enzymes as catalysts</div>
			<div style={{width: 820, fontWeight: 700, fontSize: 40, lineHeight: 1.3, textAlign: 'center'}}>
				<span style={{backgroundImage: 'linear-gradient(#fa4c0659, #fa4c0659)', backgroundRepeat: 'no-repeat', backgroundSize: `${sweep}% 100%`, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
					A catalyst speeds up a chemical reaction without being used up.
				</span>
			</div>
			<Sfx at={3} src="window-open" volume={0.25} />
		</Stage>
	);
};

// "Every skill in Leaving Cert maths, step by step": adding algebraic fractions, one coloured step at a time.
const Frac: React.FC<{readonly n: React.ReactNode; readonly d: React.ReactNode}> = ({n, d}) => (
	<span style={{display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 6px'}}>
		<span style={{padding: '0 8px'}}>{n}</span>
		<span style={{alignSelf: 'stretch', height: 4, background: 'currentColor', borderRadius: 2}} />
		<span style={{padding: '0 8px'}}>{d}</span>
	</span>
);
const O: React.FC<{readonly children: React.ReactNode}> = ({children}) => <span style={{color: '#fa4c06'}}>{children}</span>;
const STEPS = [
	<>
		<Frac n="2" d="x + 1" /> + <Frac n="3" d="x − 2" />
	</>,
	<>
		= <Frac n={<><O>2(x − 2)</O> + <O>3(x + 1)</O></>} d={<O>(x + 1)(x − 2)</O>} />
	</>,
	<>
		= <Frac n={<O>5x − 1</O>} d="(x + 1)(x − 2)" />
	</>,
];
export const MathsDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = (p) => (
	<Point {...p} name="Maths demo">
		<MathsInner box={p.box} length={p.length} />
	</Point>
);
const MathsInner: React.FC<{readonly box: Box; readonly length: number}> = ({box, length}) => {
	const f = useCurrentFrame();
	const every = Math.round((length - 18) / STEPS.length);
	return (
		<Stage box={box} gap={10}>
			<Eyebrow>MATHS · ADD ALGEBRAIC FRACTIONS</Eyebrow>
			{STEPS.map((s, i) => {
				const on = pop(f, 2 + i * every);
				return (
					<div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, opacity: on, translate: `0 ${(1 - on) * 30}px`}}>
						<div style={{width: 50, height: 50, borderRadius: '50%', background: '#1A1916', color: '#EDEBE6', fontWeight: 900, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
						<div style={{fontWeight: 800, fontSize: 38, whiteSpace: 'nowrap'}}>{s}</div>
						<Sfx at={2 + i * every} src="tick" volume={0.35} />
					</div>
				);
			})}
		</Stage>
	);
};

// "Progress tracking": the course ring fills and the subject bars grow (the app's demo profile).
const BARS = [
	{s: 'Biology', v: 70},
	{s: 'Geography', v: 69},
	{s: 'PE', v: 65},
	{s: 'Business', v: 62},
];
export const ProgressDemo: React.FC<{readonly at: number; readonly length: number; readonly box: Box}> = (p) => (
	<Point {...p} name="Progress demo">
		<ProgressInner box={p.box} />
	</Point>
);
const ProgressInner: React.FC<{readonly box: Box}> = ({box}) => {
	const f = useCurrentFrame();
	const g = interpolate(f, [3, 22], [0, 1], {...clamp, easing: out});
	const r = 120;
	const c = 2 * Math.PI * r;
	return (
		<div style={{position: 'absolute', left: 0, right: 0, top: 0, height: clearH(box), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 60, fontFamily, color: '#1A1916'}}>
			<div style={{position: 'relative', width: 300, height: 300}}>
				<svg width={300} height={300} style={{rotate: '-90deg'}}>
					<circle cx={150} cy={150} r={r} fill="none" stroke="#CFCAC0" strokeWidth={34} />
					<circle cx={150} cy={150} r={r} fill="none" stroke="#fa4c06" strokeWidth={34} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - 0.68 * g)} />
				</svg>
				<div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{fontWeight: 900, fontSize: 86, lineHeight: 1}}>{Math.round(68 * g)}%</div>
					<div style={{fontWeight: 800, fontSize: 28, color: '#fa4c06'}}>LEARNED</div>
				</div>
			</div>
			<div style={{display: 'flex', flexDirection: 'column', gap: 18, width: 360}}>
				{BARS.map((b) => (
					<div key={b.s}>
						<div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 34}}>
							<span>{b.s}</span>
							<span>{Math.round(b.v * g)}%</span>
						</div>
						<div style={{height: 16, borderRadius: 8, background: '#CFCAC0'}}>
							<div style={{width: `${b.v * g}%`, height: '100%', borderRadius: 8, background: '#fa4c06'}} />
						</div>
					</div>
				))}
			</div>
			<Sfx at={3} src="success" volume={0.3} />
		</div>
	);
};

// Stand-alone b-roll: each custom point on a transparent 1080×700 canvas (rendered to promo/b-roll/).
export const BROLL_BOX: Box = {left: 40, top: 50, width: 1000, height: 600};
export const BROLL = [
	['Start', StartDemo, 60],
	['Flashcards', FlashcardDemo, 75],
	['MarkingScheme', MarkingDemo, 97],
	['Guides', GuidesDemo, 60],
	['Notes', NotesDemo, 50],
	['Maths', MathsDemo, 80],
	['Quote', QuoteCard, 50],
	['Progress', ProgressDemo, 55],
] as const;

// [word, start s, end s, page break after?] in source seconds → BrandCaptions input.
export const words = (ws: ReadonlyArray<readonly [string, number, number, boolean?]>) =>
	ws.map(([w, s, e, br]) => ({text: ` ${w}`, startMs: Math.round(s * 1000), endMs: Math.round(e * 1000), timestampMs: null, confidence: null, ...(br ? {pageBreakAfter: true} : {})}));
