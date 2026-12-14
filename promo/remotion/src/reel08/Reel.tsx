// Reel 08 "Study method tier list" (IMG_1053 → take15, 4K, flipped). A black tier list board (slim grey lines, colour-coded tiers);
// each method pops into the tray as it's named and a cursor drags it into its tier, landing on the tier letter.
// Frames below are global (this reel's timeline).
import React from 'react';
import {Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {clamp, fontFamily, out, snap} from '../Graphics';
import {Sfx} from '../reel05/Graphics';
import {Wordmark} from '../Wordmark';
import {Reel, wordAt, type Timing} from '../reel06/kit';
import timing from './timing.json';

export const REEL08_FRAMES = timing.total;
const ORANGE = '#fa4c06';
const INK = '#1A1916';
const TIERS = [['S', '#ff7f7f'], ['A', '#ffbf7f'], ['B', '#ffdf7f'], ['C', '#ffff7f'], ['D', '#bfff7f'], ['F', '#7fbfff']] as const;
const BOARD = {left: 140, top: 1100, width: 800, row: 76, label: 100};
const TRAY_Y = BOARD.top + 3 * BOARD.row - 32; // a named item pops up on the right of the board, mid-height
const TILE = {w: 200, h: 64};

// appear = the name is said, land = the tier letter is said; looked up from each option's captions
type Item = {readonly id: string; readonly tier: number; readonly appear: number; readonly land: number};
const items = (t: Timing): Item[] => [
	{id: 'notes', tier: 5, appear: wordAt(t, 'reading'), land: wordAt(t, 'f')},
	{id: 'flashcards', tier: 3, appear: wordAt(t, 'writing'), land: wordAt(t, 'c')},
	{id: 'grinds', tier: 1, appear: wordAt(t, 'grinds'), land: wordAt(t, 'a')},
	{id: 'studyclix', tier: 2, appear: wordAt(t, 'studyclix'), land: wordAt(t, 'b')},
	{id: 'barebones', tier: 0, appear: wordAt(t, 'barebones'), land: wordAt(t, 's')},
];

const slotX = BOARD.left + BOARD.label + 16;
const rowY = (t: number) => BOARD.top + t * BOARD.row + (BOARD.row - TILE.h) / 2;
const trayX = BOARD.left + BOARD.width - TILE.w - 28;

const Face: React.FC<{readonly id: string}> = ({id}) => {
	const lbl = {fontFamily, fontWeight: 900, fontSize: 21, lineHeight: 1, color: INK, textTransform: 'uppercase', textAlign: 'center'} as const;
	if (id === 'studyclix') return <Img src={staticFile('ext/studyclix.svg')} style={{width: 164, height: 'auto'}} />;
	if (id === 'barebones') return <Wordmark width={168} />;
	const icon =
		id === 'notes' ? (
			<svg viewBox="0 0 30 36" width={30} height={37}><rect x={2} y={2} width={26} height={32} rx={3} fill="#fff" stroke={INK} strokeWidth={3} /><path d="M8 11h14M8 18h14M8 25h9" stroke={INK} strokeWidth={3} /></svg>
		) : id === 'flashcards' ? (
			<svg viewBox="0 0 40 32" width={40} height={32}><rect x={10} y={2} width={28} height={20} rx={3} fill="#fff" stroke={INK} strokeWidth={3} /><rect x={2} y={10} width={28} height={20} rx={3} fill={ORANGE} stroke={INK} strokeWidth={3} /></svg>
		) : (
			<div style={{fontFamily, fontWeight: 900, fontSize: 40, lineHeight: 1, color: ORANGE}}>€</div>
		);
	return (
		<div style={{display: 'flex', alignItems: 'center', gap: 8}}>
			{icon}
			<div style={lbl}>{id === 'notes' ? <>Reading<br />notes</> : id}</div>
		</div>
	);
};

const Tile: React.FC<{readonly item: Item; readonly same: number; readonly grey: number}> = ({item, same: SAME, grey}) => {
	const f = useCurrentFrame();
	const grab = item.land - 13;
	const pop = interpolate(f, [item.appear, item.appear + 6], [0, 1], {...clamp, easing: snap});
	const mv = interpolate(f, [grab, item.land], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const x = trayX + (slotX - trayX) * mv;
	const y = TRAY_Y + (rowY(item.tier) - TRAY_Y) * mv - Math.sin(mv * Math.PI) * 30; // a small arc while dragged
	const held = f >= grab - 3 && f < item.land;
	const drop = interpolate(f, [item.land, item.land + 3, item.land + 7], [1, 0.9, 1], clamp);
	const linked = (item.id === 'studyclix' || item.id === 'barebones') && f >= SAME;
	const s = f < item.appear ? 0 : (held ? 1.08 : 1) * drop * pop;
	return (
		<>
			<div
				style={{
					position: 'absolute', left: x, top: y, width: TILE.w, height: TILE.h, borderRadius: 10, backgroundColor: '#F7F6F2',
					display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
					border: `4px solid ${linked ? ORANGE : '#F7F6F2'}`,
					boxShadow: held ? '0 18px 30px rgba(0,0,0,0.55)' : '0 4px 10px rgba(0,0,0,0.35)',
					scale: String(s),
					filter: item.id === 'notes' && f >= grey ? 'grayscale(1) brightness(0.8)' : undefined, // "basically useless"
				}}
			>
				<Face id={item.id} />
			</div>
			{/* cursor: a plain arrow (no text, so it may tilt) that grabs the tile and lets go on the letter */}
			<svg
				viewBox="0 0 24 34"
				width={44}
				height={62}
				style={{position: 'absolute', left: x + TILE.w * 0.62, top: y + TILE.h * 0.45, opacity: interpolate(f, [grab - 7, grab - 4, item.land + 4, item.land + 7], [0, 1, 1, 0], clamp), rotate: held ? '-8deg' : '0deg', filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.5))'}}
			>
				<path d="M2 2 L2 28 L9 21 L14 32 L19 30 L14 19 L23 19 Z" fill="#fff" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
			</svg>
			<Sfx at={item.appear} src="drop" volume={0.32} />
			<Sfx at={grab} src="sfx-reel05/whoosh" volume={0.2} />
			<Sfx at={item.land} src={item.id === 'barebones' ? 'stamp' : 'sfx-reel05/toggle'} volume={item.id === 'barebones' ? 0.5 : 0.5} />
		</>
	);
};

const TierList: React.FC<{readonly t: Timing}> = ({t}) => {
	const f = useCurrentFrame();
	const ITEMS = items(t);
	const SAME = wordAt(t, 'all');
	const END = t.shots[t.shots.length - 1].from - 4; // the board drops away for the users counter
	const S0 = ITEMS[4].land;
	const grey = t.captions.some((c) => c.text.includes('basically')) ? wordAt(t, 'basically') : wordAt(t, 'wont');
	const gone = interpolate(f, [END, END + 4], [0, 1], {...clamp, easing: out});
	const sPulse = interpolate(f, [S0, S0 + 3, S0 + 9], [0, 1, 0], clamp);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: 1 - gone, translate: `0px ${gone * 120}px`}}>
			<div style={{position: 'absolute', left: BOARD.left, top: BOARD.top, width: BOARD.width, height: BOARD.row * 6, backgroundColor: '#111', borderRadius: 14, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)'}}>
				{TIERS.map(([t, c], i) => (
					<div key={t} style={{position: 'absolute', left: 0, right: 0, top: i * BOARD.row, height: BOARD.row, borderTop: i ? '2px solid #3a3a3a' : undefined}}>
						<div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: BOARD.label, backgroundColor: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily, fontWeight: 900, fontSize: 46, color: INK}}>{t}</div>
						{i === 0 ? <div style={{position: 'absolute', left: BOARD.label, right: 0, top: 0, bottom: 0, backgroundColor: c, opacity: sPulse * 0.35}} /> : null}
					</div>
				))}
			</div>
			{/* "All the same resources as Studyclix": the two tiles outline orange and a bracket joins S and B */}
			<div style={{position: 'absolute', left: slotX + TILE.w + 14, top: rowY(0) + TILE.h / 2, width: 26, height: rowY(2) - rowY(0), borderTop: `5px solid ${ORANGE}`, borderRight: `5px solid ${ORANGE}`, borderBottom: `5px solid ${ORANGE}`, borderRadius: '0 12px 12px 0', opacity: interpolate(f, [SAME, SAME + 3], [0, 1], clamp)}} />
			<div
				style={{
					position: 'absolute', left: slotX + TILE.w + 54, top: (rowY(0) + rowY(2)) / 2 + TILE.h / 2 - 26, height: 52, display: 'flex', alignItems: 'center', padding: '0 18px', borderRadius: 12, backgroundColor: ORANGE,
					fontFamily, fontWeight: 900, fontSize: 28, color: '#fff', whiteSpace: 'nowrap',
					opacity: interpolate(f, [SAME + 2, SAME + 4], [0, 1], clamp), scale: interpolate(f, [SAME + 2, SAME + 8], [0.6, 1], {...clamp, easing: snap, output: 'perceptual-scale'}),
				}}
			>
				SAME RESOURCES
			</div>
			{ITEMS.map((it) => (
				<Tile key={it.id} item={it} same={SAME} grey={grey} />
			))}
			<Sfx at={SAME} src="window-open" volume={0.25} />
			<Sfx at={END} src="window-close" volume={0.25} />
		</div>
	);
};

export const Reel08: React.FC<{readonly t?: Timing}> = ({t = timing}) => (
	<Reel timing={t}>
		<Sequence name="Tier list" from={0} durationInFrames={t.shots[t.shots.length - 1].from + 1}><TierList t={t} /></Sequence>
	</Reel>
);
