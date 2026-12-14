// Reel 06 "140 quotes" (IMG_1046 → take09, 4K, flipped). The quote learner as it works in the app (english.js / ENGLISH_PLAN.md):
// pick your texts → it suggests starter quotes (letter for letter from english-quotes.js) → practise by typing until word-perfect; a miss un-learns it.
// Keyframes are frames from each card's start; comments give the word and its global frame.
import React from 'react';
import {Easing, interpolate, Sequence} from 'remotion';
import {clamp, fontFamily, out, snap} from '../Graphics';
import {Card, slam} from '../reel05/Graphics';
import {Reel, Sx, useF, type Timing} from './kit';
import timing from './timing.json';

export const REEL06_FRAMES = timing.total;
const INK = '#1A1916';
const ORANGE = '#fa4c06';
const MUTED = '#8d877c';
const GREEN = '#1f9d55';
const RED = '#d93025';
const label = {fontFamily, fontWeight: 800, fontSize: 26, letterSpacing: '0.08em', color: MUTED, textTransform: 'uppercase'} as const;

// ── "You need to learn 140 quotes for your English Paper Two," (113, on frame 0) ─ 140 +33, Paper +97.
const Quotes140: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	return (
		<Card length={len} enter={false}>
			<div style={{position: 'absolute', left: 0, right: 0, top: 26, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 18, scale: interpolate(f, [33, 36, 41], [1, 1.1, 1], {...clamp, easing: out})}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 170, lineHeight: 0.85, color: ORANGE, letterSpacing: '-0.03em'}}>140</div>
				<div style={{fontFamily, fontWeight: 900, fontSize: 76, lineHeight: 1, color: INK}}>QUOTES</div>
			</div>
			{/* 140 little quote cards stack up by "140" */}
			<div style={{position: 'absolute', left: 50, top: 210, display: 'grid', gridTemplateColumns: 'repeat(20, 30px)', gap: 5}}>
				{Array.from({length: 140}, (_, i) => {
					const p = interpolate(f, [i * 0.22 - 14, i * 0.22 - 10], [0, 1], {...clamp, easing: snap});
					return (
						<div key={i} style={{width: 30, height: 22, borderRadius: 4, backgroundColor: '#fff', border: `2px solid ${i % 9 === 0 ? ORANGE : '#B9B3A8'}`, scale: String(p), display: 'grid', alignContent: 'center', gap: 3, padding: '0 4px'}}>
							<div style={{height: 2, backgroundColor: '#B9B3A8'}} />
							<div style={{height: 2, width: '60%', backgroundColor: '#B9B3A8'}} />
						</div>
					);
				})}
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 255, display: 'flex', justifyContent: 'center', ...slam(f, 97)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 70, lineHeight: 1, color: '#fff', backgroundColor: ORANGE, borderRadius: 16, padding: '14px 30px 18px'}}>ENGLISH PAPER 2</div>
			</div>
			{[0, 6, 12, 18, 24, 30].map((t) => (
				<Sx key={t} at={t} src="sfx-reel05/tick" volume={0.22} />
			))}
			<Sx at={33} src="drop" volume={0.35} />
			<Sx at={97} src="stamp" volume={0.45} />
		</Card>
	);
};

// ── "and this is the fastest way to do it." (50) ─ fastest +21, way +32.
const Fastest: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	const a = interpolate(f, [4, 21, 24, 27], [-80, 85, 76, 80], {...clamp, easing: out});
	return (
		<Card length={len}>
			<div style={{position: 'absolute', left: 250, top: 40, width: 300, height: 150, overflow: 'hidden'}}>
				<div style={{position: 'absolute', left: 0, top: 0, width: 300, height: 300, borderRadius: 150, background: `conic-gradient(from 270deg, #CFCAC0 0deg 90deg, ${ORANGE} 90deg 180deg, transparent 180deg)`}} />
				<div style={{position: 'absolute', left: 40, top: 40, width: 220, height: 220, borderRadius: 110, backgroundColor: '#EDEBE6'}} />
				<div style={{position: 'absolute', left: 146, top: 20, width: 8, height: 130, borderRadius: 4, backgroundColor: INK, transformOrigin: '4px 130px', rotate: `${a}deg`}} />
				<div style={{position: 'absolute', left: 134, top: 136, width: 32, height: 32, borderRadius: 16, backgroundColor: INK}} />
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 236, display: 'flex', justifyContent: 'center', ...slam(f, 21)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 92, lineHeight: 1, color: INK, whiteSpace: 'nowrap'}}>FASTEST WAY</div>
			</div>
			<Sx at={4} src="sfx-reel05/whoosh" volume={0.35} />
			<Sx at={21} src="stamp" volume={0.4} />
		</Card>
	);
};

// ── "Tell barebones what your study texts are" (73) ─ taps on Othello +20, Gatsby +34, Yeats +48 (study +44, texts +54).
const TEXTS = ['Othello', 'The Great Gatsby', 'Dracula', 'W.B. Yeats', 'John Donne', 'Macbeth'];
const PICK = [[0, 20], [1, 34], [3, 48]] as const;
const CHIP = (i: number) => ({x: 50 + (i % 2) * 360, y: 110 + Math.floor(i / 2) * 104});
const Picker: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	const k = PICK.filter(([, t]) => f >= t - 8).length - 1;
	const target = CHIP(PICK[Math.max(0, k)][0]);
	const prev = CHIP(PICK[Math.max(0, k - 1)][0]);
	const mv = k < 0 ? 0 : interpolate(f, [PICK[k][1] - 8, PICK[k][1] - 1], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const cx = k <= 0 ? target.x : prev.x + (target.x - prev.x) * mv;
	const cy = k <= 0 ? target.y : prev.y + (target.y - prev.y) * mv;
	return (
		<Card length={len}>
			<div style={{...label, position: 'absolute', left: 50, top: 40}}>Your texts · Paper 2</div>
			{TEXTS.map((t, i) => {
				const at = PICK.find(([j]) => j === i)?.[1];
				const on = at !== undefined && f >= at;
				const pop = at === undefined ? 1 : interpolate(f, [at, at + 3, at + 7], [1, 0.92, 1], clamp);
				const {x, y} = CHIP(i);
				return (
					<div key={t} style={{position: 'absolute', left: x, top: y, width: 340, height: 84, borderRadius: 20, display: 'flex', alignItems: 'center', gap: 14, padding: '0 22px', boxSizing: 'border-box', backgroundColor: on ? ORANGE : '#fff', border: `4px solid ${on ? ORANGE : '#CFCAC0'}`, scale: String(pop)}}>
						<div style={{width: 30, height: 30, borderRadius: 8, border: `4px solid ${on ? '#fff' : '#B3ADA2'}`, color: '#fff', fontFamily, fontWeight: 900, fontSize: 24, lineHeight: '26px', textAlign: 'center'}}>{on ? '✓' : ''}</div>
						<div style={{fontFamily, fontWeight: 800, fontSize: 32, color: on ? '#fff' : INK, whiteSpace: 'nowrap'}}>{t}</div>
					</div>
				);
			})}
			{/* the tap: a finger-tip circle that glides between picks */}
			<div style={{position: 'absolute', left: cx + 230, top: cy + 30, width: 54, height: 54, borderRadius: 27, backgroundColor: 'rgba(26,25,22,0.35)', border: '4px solid #fff', opacity: interpolate(f, [8, 10, 60, 64], [0, 1, 1, 0], clamp), scale: String(PICK.some(([, t]) => f >= t && f < t + 4) ? 0.75 : 1)}} />
			{PICK.map(([, t]) => (
				<Sx key={t} at={t} src="sfx-reel05/toggle" volume={0.45} />
			))}
		</Card>
	);
};

// ── "and it'll suggest quotes for you." (46) ─ suggest +13, quotes +24. Starter quotes, letter for letter.
const SUGGESTED = [
	{text: '“I am not what I am.”', from: 'Othello · Act 1, Scene 1', at: 10},
	{text: '“a single green light, minute and far away”', from: 'The Great Gatsby · Chapter 1', at: 22},
];
const Suggest: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	return (
		<Card length={len}>
			<div style={{...label, position: 'absolute', left: 50, top: 40, color: ORANGE}}>Suggested for you</div>
			{SUGGESTED.map((q, i) => (
				<div
					key={i}
					style={{
						position: 'absolute', left: 40, right: 40, top: 96 + i * 168, height: 148, borderRadius: 22, backgroundColor: '#fff', border: '4px solid #CFCAC0', padding: '22px 30px', boxSizing: 'border-box',
						opacity: interpolate(f, [q.at, q.at + 2], [0, 1], clamp),
						translate: interpolate(f, [q.at, q.at + 6], ['0px 120px', '0px 0px'], {...clamp, easing: snap}),
					}}
				>
					<div style={{fontFamily, fontWeight: 900, fontSize: 38, lineHeight: 1.1, color: INK}}>{q.text}</div>
					<div style={{...label, fontSize: 22, marginTop: 12}}>{q.from}</div>
				</div>
			))}
			{SUGGESTED.map((q) => (
				<Sx key={q.at} at={q.at} src="window-open" volume={0.2} />
			))}
		</Card>
	);
};

// ── "Then it prompts you until you remember them word for word." (78)
// prompts +9: the cue shows; a wrong try is typed, shakes red (a miss un-learns the quote); the right one is typed; word for word +51.
const WRONG = 'I am not who I am.';
const RIGHT = 'I am not what I am.';
const Practice: React.FC<{readonly len: number}> = ({len}) => {
	const f = useF();
	const first = f < 26;
	const typed = first ? WRONG.slice(0, Math.max(0, Math.floor((f - 6) * 1.1))) : RIGHT.slice(0, Math.max(0, Math.floor((f - 28) * 1.1)));
	const miss = f >= 22 && f < 26;
	const done = f >= 50;
	const shake = miss ? ['-10px 0px', '10px 0px', '-6px 0px', '0px 0px'][f - 22] : '0px 0px';
	const box = done ? GREEN : miss ? RED : INK;
	return (
		<Card length={len}>
			<div style={{...label, position: 'absolute', left: 50, top: 40}}>Othello · Act 1, Scene 1</div>
			<div style={{position: 'absolute', left: 50, right: 50, top: 86, fontFamily, fontWeight: 800, fontSize: 38, lineHeight: 1.15, color: INK}}>Iago admits he is not what he seems</div>
			<div style={{position: 'absolute', left: 50, right: 50, top: 196, height: 110, borderRadius: 20, border: `6px solid ${box}`, backgroundColor: '#fff', display: 'flex', alignItems: 'center', padding: '0 28px', translate: shake}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 52, color: miss ? RED : INK, whiteSpace: 'nowrap'}}>
					{typed}
					<span style={{opacity: done || Math.floor(f / 6) % 2 ? 0 : 1, color: ORANGE}}>|</span>
				</div>
			</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 340, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 40, color: RED, opacity: miss || (f >= 26 && f < 30) ? 1 : 0}}>NOT QUITE · TRY AGAIN</div>
			<div style={{position: 'absolute', left: 0, right: 0, top: 326, display: 'flex', justifyContent: 'center', ...slam(f, 51)}}>
				<div style={{fontFamily, fontWeight: 900, fontSize: 60, lineHeight: 1, color: '#fff', backgroundColor: GREEN, borderRadius: 14, padding: '12px 26px 16px'}}>✓ WORD FOR WORD</div>
			</div>
			{[7, 9, 11, 13, 15, 17, 19, 29, 31, 33, 35, 37, 39, 41, 43].map((t) => (
				<Sx key={t} at={t} src="sfx-reel05/tick" volume={0.14} />
			))}
			<Sx at={22} src="drop" volume={0.35} />
			<Sx at={51} src="stamp" volume={0.45} />
		</Card>
	);
};

const PARTS = [['140 quotes', Quotes140], ['Fastest', Fastest], ['Pick texts', Picker], ['Suggested quotes', Suggest], ['Practice', Practice]] as const;
export const Reel06: React.FC<{readonly t?: Timing}> = ({t = timing}) => (
	<Reel timing={t}>
		{PARTS.map(([name, C], i) => (
			<Sequence key={name} name={name} from={t.shots[i].from} durationInFrames={t.shots[i].durationInFrames}>
				<C len={t.shots[i].durationInFrames} />
			</Sequence>
		))}
	</Reel>
);
