// Reel 07 "Can't pick up a book" (IMG_1049 → take11, 4K, flipped). Stickman opens a book and face-plants, then a card for each thing said.
// Keyframes are frames from each card's start; comments give the word and its global frame.
import React from 'react';
import {Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {clamp, fontFamily, out, snap} from '../Graphics';
import {RANKED, SHUFFLED, VALUE} from '../Graphics02';
import {Card, Sfx, slam} from '../reel05/Graphics';
import {Wordmark} from '../Wordmark';
import {Reel, Sx, useF, wordAt, type Timing} from '../reel06/kit';
import timing from './timing.json';

export const REEL07_FRAMES = timing.total;
const INK = '#1A1916';
const ORANGE = '#fa4c06';
const MUTED = '#8d877c';
const GREEN = '#1f9d55';
const label = {fontFamily, fontWeight: 800, fontSize: 26, letterSpacing: '0.08em', color: MUTED, textTransform: 'uppercase'} as const;

// ── "If you're a sixth year who can't pick up a book to save their life, try this." (113, on frame 0)
// pick up +48 (book lifts), book +63 (opens), save +74 (head shakes), life +89 (head crashes onto the book).
const Stickman: React.FC<{readonly len: number; readonly k: {readonly pick: number; readonly book: number; readonly save: number; readonly life: number}}> = ({len, k}) => {
	const f = useCurrentFrame(); // keyed straight to this option's word frames (the hook take can change)
	const lift = interpolate(f, [k.pick, k.pick + 8], [0, 1], {...clamp, easing: snap});
	const open = interpolate(f, [k.book - 2, k.book + 4], [0, 1], {...clamp, easing: out});
	const shake = f >= k.save - 2 && f < k.life - 5 ? Math.sin((f - k.save + 2) * 1.6) * 7 : 0;
	const crash = interpolate(f, [k.life - 5, k.life, k.life + 3, k.life + 6], [0, 81, 75, 79], {...clamp, easing: Easing.in(Easing.quad)});
	const hit = interpolate(f, [k.life, k.life + 1, k.life + 11], [0, 1, 0], clamp);
	const jolt = f >= k.life && f < k.life + 6 ? ['0px 8px', '0px -5px', '4px 3px', '-3px 0px', '0px 2px', '0px 0px'][f - k.life] : '0px 0px';
	const S = {stroke: INK, strokeWidth: 9, strokeLinecap: 'round', fill: 'none'} as const;
	const bookY = 318 - lift * 30;
	// arms go limp onto the desk as the body folds (target points are in the rotating body's own frame)
	const c = crash / 81;
	const m = (a: number, b: number) => a + (b - a) * c;
	const arm = (ex: number, ey: number, hx: number, hy: number) => `215,215 ${m(ex, 236)},${m(ey, 186)} ${m(hx, 249)},${m(hy, 158)}`;
	return (
		<Card length={len} enter={false}>
			<svg viewBox="0 0 800 470" style={{position: 'absolute', inset: 0, translate: jolt}}>
				{/* desk + chair */}
				<line x1={290} y1={340} x2={720} y2={340} {...S} strokeWidth={12} />
				<line x1={330} y1={340} x2={330} y2={440} {...S} />
				<line x1={680} y1={340} x2={680} y2={440} {...S} />
				<line x1={150} y1={330} x2={260} y2={330} {...S} />
				<line x1={160} y1={330} x2={160} y2={440} {...S} />
				<line x1={250} y1={330} x2={250} y2={440} {...S} />
				<line x1={150} y1={330} x2={150} y2={220} {...S} />
				{/* legs (seated) */}
				<polyline points="215,320 300,322 300,430" {...S} />
				{/* book: closed, then lifted and opened (two pages) */}
				<g transform={`translate(0 ${bookY - 318})`}>
					<rect x={345} y={312} width={110} height={22} rx={4} fill={ORANGE} stroke={INK} strokeWidth={5} opacity={1 - open} />
					<g opacity={open}>
						<path d="M400 330 Q365 312 320 318 L320 334 Q365 328 400 340 Z" fill="#fff" stroke={INK} strokeWidth={5} />
						<path d="M400 330 Q435 312 480 318 L480 334 Q435 328 400 340 Z" fill="#fff" stroke={INK} strokeWidth={5} />
					</g>
				</g>
				{/* upper body pivots at the hip and slams forward onto the book */}
				<g transform={`rotate(${crash} 215 320)`}>
					<line x1={215} y1={320} x2={215} y2={190} {...S} />
					<polyline points={arm(270 + lift * 20, 275 - lift * 10, 345 + lift * 5, bookY - 4)} {...S} />
					<polyline points={arm(265 + lift * 30, 285 - lift * 4, 370 + lift * 80, bookY - 4)} {...S} />
					<g transform={`rotate(${shake} 215 150)`}>
						<circle cx={215} cy={142} r={44} fill="#EDEBE6" stroke={INK} strokeWidth={9} />
						{/* eyes: open, then shut tight on the crash */}
						{crash < 60 ? (
							<>
								<circle cx={232} cy={136} r={5} fill={INK} />
								<circle cx={250} cy={136} r={5} fill={INK} />
							</>
						) : (
							<>
								<line x1={226} y1={136} x2={238} y2={136} {...S} strokeWidth={5} />
								<line x1={245} y1={136} x2={257} y2={136} {...S} strokeWidth={5} />
							</>
						)}
					</g>
				</g>
				{/* impact lines where the head lands */}
				{[[-40, -30], [0, -50], [40, -30]].map(([dx, dy], i) => (
					<line key={i} x1={400 + dx * 0.6} y1={250 + dy * 0.6} x2={400 + dx * (1 + hit)} y2={250 + dy * (1 + hit)} stroke={ORANGE} strokeWidth={9} strokeLinecap="round" opacity={hit} />
				))}
			</svg>
			<Sfx at={k.book - 2} src="window-close" volume={0.3} />
			<Sfx at={k.life} src="sfx-reel05/impact" volume={0.6} />
			<Sfx at={k.life} src="stamp" volume={0.3} />
		</Card>
	);
};

// ── "Barebones gives you everything you need to study for your Leaving Cert," (98)
// Barebones +1 (wordmark), everything +27 (tiles pop in), Leaving Cert +78 (all light up).
const FEATURES = ['Notes', 'Flashcards', 'Past papers', 'Marking schemes', 'Exam guides', 'Games'];
const Everything: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	const lit = f >= 78;
	return (
		<Card length={len}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 40, display: 'flex', justifyContent: 'center', ...slam(f, 2)}}>
				<Wordmark width={430} />
			</div>
			<div style={{position: 'absolute', left: 40, right: 40, top: 160, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16}}>
				{FEATURES.map((t, i) => {
					const p = interpolate(f, [27 + i * 4, 33 + i * 4], [0, 1], {...clamp, easing: snap});
					return (
						<div key={t} style={{height: 118, borderRadius: 18, backgroundColor: lit ? ORANGE : '#fff', border: `4px solid ${lit ? ORANGE : '#CFCAC0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 10px', scale: String(p), opacity: p, fontFamily, fontWeight: 900, fontSize: 30, lineHeight: 1.05, textTransform: 'uppercase', color: lit ? '#fff' : INK}}>
							{t}
						</div>
					);
				})}
			</div>
			{FEATURES.map((_, i) => (
				<Sx key={i} at={27 + i * 4} src="drop" volume={0.22} />
			))}
			<Sx at={78} src="sfx-reel05/whoosh" volume={0.3} />
		</Card>
	);
};

// ── "sorted by how valuable it is in an exam," (80) ─ sorted +1, valuable +27. Biology, in Crunch Mode's real order.
const ROW = 50;
const Sorted: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	const sort = interpolate(f, [3, 15], [0, 1], {...clamp, easing: snap});
	return (
		<Card length={len}>
			<div style={{...label, position: 'absolute', left: 44, top: 34}}>Biology · by exam value</div>
			{RANKED.map((name, i) => (
				<div key={name} style={{position: 'absolute', left: 44, width: 540, top: 86 + (SHUFFLED[i] + (i - SHUFFLED[i]) * sort) * ROW, height: ROW - 10, display: 'flex', alignItems: 'center', gap: 14}}>
					<div style={{width: 260, fontFamily, fontWeight: 800, fontSize: 28, color: INK, whiteSpace: 'nowrap'}}>{name}</div>
					<div style={{flex: 1, height: 20, borderRadius: 10, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
						<div style={{width: `${VALUE[i] * 100}%`, height: '100%', borderRadius: 10, backgroundColor: i < 4 ? ORANGE : '#CFCAC0'}} />
					</div>
				</div>
			))}
			<div style={{position: 'absolute', left: 600, width: 170, top: 92, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 26, lineHeight: 1, color: ORANGE, ...slam(f, 27)}}>
				▲ MOST
				<br />
				VALUABLE
			</div>
			<div style={{position: 'absolute', left: 600, width: 170, top: 86 + 4 * ROW + 10, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 26, lineHeight: 1, color: MUTED, ...slam(f, 40)}}>
				LEAST
				<br />▼
			</div>
			<Sx at={3} src="window-close" volume={0.3} />
			<Sx at={27} src="stamp" volume={0.35} />
			<Sx at={40} src="drop" volume={0.3} />
		</Card>
	);
};

// ── "with tests, exam guides, notes, flashcards and games." (121) ─ tests +8, exam guides +23, notes +49, flashcards +72, games +103.
const PANELS = [8, 23, 49, 72, 103];
const Test = ({f}: {f: number}) => (
	<>
		<div style={{fontFamily, fontWeight: 800, fontSize: 34, color: INK, marginBottom: 18}}>Which organelle makes ATP?</div>
		{['Ribosome', 'Mitochondrion', 'Nucleus'].map((o, i) => {
			const right = i === 1 && f >= 10;
			return (
				<div key={o} style={{height: 56, borderRadius: 14, marginBottom: 10, padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily, fontWeight: 800, fontSize: 30, color: right ? '#fff' : INK, backgroundColor: right ? GREEN : '#fff', border: `4px solid ${right ? GREEN : '#CFCAC0'}`}}>
					{o}
					<span>{right ? '✓' : ''}</span>
				</div>
			);
		})}
	</>
);
const Guide = ({f}: {f: number}) => (
	<>
		<div style={{fontFamily, fontWeight: 800, fontSize: 34, color: INK, marginBottom: 18}}>Biology HL · exam guide</div>
		{['Section A: short questions', 'Section B: experiments', 'Section C: long questions'].map((o, i) => (
			<div key={o} style={{display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18, fontFamily, fontWeight: 800, fontSize: 30, color: INK}}>
				<div style={{width: 40, height: 40, borderRadius: 10, backgroundColor: f >= 4 + i * 4 ? ORANGE : '#fff', border: `4px solid ${ORANGE}`, color: '#fff', textAlign: 'center', lineHeight: '34px', fontSize: 28}}>{f >= 4 + i * 4 ? '✓' : ''}</div>
				{o}
			</div>
		))}
	</>
);
const Notes = ({f}: {f: number}) => (
	<>
		<div style={{fontFamily, fontWeight: 800, fontSize: 34, color: INK, marginBottom: 22}}>Enzymes · notes</div>
		{[560, 480, 600, 420, 520].map((w, i) => (
			<div key={i} style={{position: 'relative', width: w, height: 18, borderRadius: 9, backgroundColor: '#B9B3A8', marginBottom: 24}}>
				{i === 1 ? <div style={{position: 'absolute', left: -8, top: -8, height: 34, borderRadius: 6, width: interpolate(f, [4, 12], [0, w + 16], clamp), backgroundColor: 'rgba(250,76,6,0.35)'}} /> : null}
			</div>
		))}
	</>
);
const Flash = ({f}: {f: number}) => {
	const flip = interpolate(f, [8, 16], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	return (
		<div style={{display: 'flex', justifyContent: 'center', paddingTop: 10}}>
			<div style={{width: 560, height: 250, borderRadius: 22, backgroundColor: flip > 0.5 ? INK : '#fff', border: `5px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 24, boxSizing: 'border-box', scale: `${Math.abs(1 - flip * 2)} 1`}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: flip > 0.5 ? 34 : 54, lineHeight: 1.1, color: flip > 0.5 ? '#EDEBE6' : INK}}>{flip > 0.5 ? 'A biological catalyst, usually a protein' : 'Enzyme'}</div>
			</div>
		</div>
	);
};
const Game = ({f}: {f: number}) => (
	<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, paddingTop: 6}}>
		<svg viewBox="0 0 200 260" width={200} height={260}>
			<rect x={88} y={120} width={24} height={140} fill="#8a5a33" />
			{[[40, 70], [100, 30], [160, 70], [70, 110], [130, 110]].map(([x, y], i) => (
				<rect key={i} x={x - 38} y={y - 30} width={76} height={60} rx={8} fill={i % 2 ? '#3f9d4a' : '#2f7d3a'} />
			))}
			<rect x={86} y={interpolate(f, [4, 20], [214, 120], {...clamp, easing: out})} width={28} height={28} rx={6} fill="#6b4226" />
		</svg>
		<div style={{fontFamily, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: INK}}>
			5 questions
			<br />
			a day
			<br />
			<span style={{color: ORANGE}}>15 s each</span>
		</div>
	</div>
);
const NAMES = ['Tests', 'Exam guides', 'Notes', 'Flashcards', 'Games'];
const Features: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	const k = PANELS.filter((t) => f >= t - 2).length - 1;
	return (
		<Card length={len}>
			{[Test, Guide, Notes, Flash, Game].map((P, i) => {
				const at = PANELS[i] - 2;
				const next = PANELS[i + 1] === undefined ? 1e6 : PANELS[i + 1] - 2;
				const x = interpolate(f, [at, at + 6, next, next + 5], [820, 0, 0, -820], {...clamp, easing: out});
				if (i !== k && i !== k - 1) return null;
				return (
					<div key={i} style={{position: 'absolute', left: 50, right: 50, top: 40, height: 300, translate: `${x}px 0px`}}>
						<P f={f - at} />
					</div>
				);
			})}
			<div style={{position: 'absolute', left: 0, right: 0, top: 362, display: 'flex', justifyContent: 'center'}}>
				{k >= 0 ? (
					<div key={k} style={{fontFamily, fontWeight: 900, fontSize: 56, lineHeight: 1, color: '#fff', backgroundColor: ORANGE, borderRadius: 14, padding: '10px 26px 14px', textTransform: 'uppercase', ...slam(f, PANELS[k])}}>
						{NAMES[k]}
					</div>
				) : null}
			</div>
			{PANELS.map((t) => (
				<Sx key={t} at={t - 2} src="window-open" volume={0.22} />
			))}
		</Card>
	);
};

const shot = (t: Timing, line: string) => {
	const x = t.shots.find((v) => (v as {line?: string}).line === line);
	if (!x) throw new Error(`no shot ${line}`);
	return x;
};

export const Reel07: React.FC<{readonly t?: Timing}> = ({t = timing}) => {
	const [a, b, c] = [shot(t, 's2'), shot(t, 's3'), shot(t, 's4')];
	const k = {pick: wordAt(t, 'pick'), book: wordAt(t, 'book'), save: wordAt(t, 'save'), life: wordAt(t, 'life')};
	return (
		<Reel timing={t}>
			<Sequence name="Stickman" from={0} durationInFrames={a.from}><Stickman len={a.from} k={k} /></Sequence>
			<Sequence name="Everything" from={a.from} durationInFrames={a.durationInFrames}><Everything len={a.durationInFrames} /></Sequence>
			<Sequence name="Sorted" from={b.from} durationInFrames={b.durationInFrames}><Sorted len={b.durationInFrames} /></Sequence>
			<Sequence name="Features" from={c.from} durationInFrames={c.durationInFrames}><Features len={c.durationInFrames} /></Sequence>
		</Reel>
	);
};
