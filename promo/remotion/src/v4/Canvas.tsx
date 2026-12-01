// V4: one persistent graphic canvas (a card under the captions) that evolves through all six lines.
// Everything is driven by the OUTPUT frame. Shot starts (output frames): 0, 80, 203, 253, 319, 401, end 482.
// Card = x 140–940, y 1010–1590 (800×580). Inner coordinates below are card-local; centre line x = 400 = 540 on screen.
import React from 'react';
import {Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {CrunchWord} from '../CrunchWord';
import {Sfx, clamp, fontFamily, out, snap} from '../Graphics';
import {RANKED, SHUFFLED, VALUE} from '../Graphics02';

const INK = '#1A1916';
const BONE = '#EDEBE6';
const ORANGE = '#fa4c06';
const GREY = '#CFCAC0';
const MUTED = '#8d877c';

const [S1, S2, S3, S4, S5, S6] = [0, 80, 203, 253, 319, 401];
const ROWTOP = 112;
const PITCH = 62;
const BARX = 352;

const abs = (style: React.CSSProperties): React.CSSProperties => ({position: 'absolute', ...style});
const label = (size: number, color = INK): React.CSSProperties => ({fontFamily, fontWeight: 900, fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap'});

export const Canvas: React.FC = () => {
	const frame = useCurrentFrame();
	const I = (inp: number[], outp: number[], extra: object = {}) => interpolate(frame, inp, outp, {...clamp, ...extra});
	const pop = (at: number, len = 6) => ({
		opacity: I([at, at + 1], [0, 1]),
		scale: I([at, at + len], [0.6, 1], {easing: snap, output: 'perceptual-scale'}),
	});

	// ── the money object: big "€1,500" (grinds, estimate) → header chip → counts down to a big "€0" ──
	const euros = frame < S6
		? Math.round(I([20, 44], [0, 1500], {easing: out}) / 10) * 10
		: Math.round(I([S6, S6 + 12], [1500, 0], {easing: Easing.in(Easing.quad)}) / 10) * 10;
	const cx = I([64, 74, S6, S6 + 12], [400, 668, 668, 400], {easing: out});
	const cy = I([64, 74, S6, S6 + 12], [215, 63, 63, 215], {easing: out});
	const sc = I([64, 74, S6, S6 + 12, S6 + 17], [1, 0.27, 0.27, 1.12, 1.05], {easing: out});
	const moneyColor = euros === 0 && frame >= S6 + 12 ? ORANGE : interpolateColors(frame, [64, 74, S6, S6 + 1], [INK, BONE, BONE, INK]);

	// ── the course list ──
	const sort = I([S2 + 28, S2 + 40], [0, 1], {easing: snap});
	const dim = I([S3 + 16, S3 + 19], [1, 0.5]);
	const fall = I([S3 + 29, S3 + 40], [0, 1], {easing: Easing.in(Easing.cubic)});
	const collapse = I([S5, S5 + 8], [0, 1], {easing: Easing.in(Easing.cubic)});
	const lastGone = I([S6, S6 + 4], [0, 1], {easing: Easing.in(Easing.cubic)});

	// ── the line: cut-line (shot 3) that becomes the slider track (shot 4) ──
	const lineLeft = I([S4, S4 + 9], [20, 60], {easing: out});
	const lineW = frame < S4 ? I([S3 + 7, S3 + 15], [0, 760], {easing: out}) : I([S4, S4 + 9], [760, 668], {easing: out});
	const lineTop = I([S4, S4 + 9], [355, 435], {easing: out});
	const gx = (g: number) => 60 + ((g - 55) / 45) * 668;
	const target = I([S4 + 14, S4 + 40], [100, 70], {easing: Easing.inOut(Easing.cubic)});
	const studyW = I([S4 + 14, S4 + 44], [100, 42], {easing: Easing.inOut(Easing.cubic)});

	// ── notes (shot 5) ──
	const NOTES = [{w: 640, keep: true}, {w: 520, keep: false}, {w: 700, keep: true}, {w: 450, keep: false}, {w: 600, keep: true}, {w: 560, keep: false}];
	const noteGone = I([S5 + 43, S5 + 58], [0, 1], {easing: Easing.in(Easing.cubic)});
	const noteClose = I([S5 + 56, S5 + 64], [0, 1], {easing: snap});
	const noteFlag = I([S5 + 31, S5 + 34], [0, 1]);
	const notesOut = I([S6, S6 + 4], [0, 1]);

	return (
		<>
			{/* lower half of the split: an ink ground the card sits on */}
			<div style={abs({left: 0, top: 985, width: 1080, height: 935, backgroundColor: INK})} />
			<div
				style={abs({
					left: 140, top: 1010, width: 800, height: 580, overflow: 'hidden', borderRadius: 32, backgroundColor: BONE,
					opacity: I([0, 2], [0, 1]),
					translate: `0px ${I([0, 7], [220, 0], {easing: snap})}px`,
				})}
			>
				{/* header: CRUNCH word (shot 2 onward) */}
				<div
					style={abs({
						left: I([S2 + 14, S2 + 24], [80, 16], {easing: out}), top: I([S2 + 14, S2 + 24], [118, 14], {easing: out}),
						opacity: I([S2 + 1, S2 + 2], [0, 1]),
						scale: I([S2 + 1, S2 + 7], [0.7, 1], {easing: snap, output: 'perceptual-scale'}),
					})}
				>
					<CrunchWord style={{width: I([S2 + 14, S2 + 24], [640, 310], {easing: out}), height: I([S2 + 14, S2 + 24], [190, 80], {easing: out})}} />
				</div>

				{/* money chip background + label */}
				<div style={abs({left: 552, top: 10, width: 232, height: 86, borderRadius: 18, backgroundColor: INK, opacity: I([64, 74, S6, S6 + 4], [0, 1, 1, 0])})} />
				<div style={abs({left: 552, top: 15, width: 232, textAlign: 'center', ...label(15, GREY), letterSpacing: '0.04em', opacity: I([68, 74, S6, S6 + 3], [0, 1, 1, 0])})}>GRINDS A YEAR · EST.</div>
				<div
					style={abs({
						left: 0, width: 800, height: 190, top: cy - 95, textAlign: 'center', lineHeight: '190px', fontFamily, fontWeight: 900, fontSize: 190,
						fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em', color: moneyColor, whiteSpace: 'nowrap',
						translate: `${cx - 400}px 0px`, scale: sc, opacity: I([3, 5], [0, 1]),
					})}
				>
					€{euros.toLocaleString('en-IE')}
				</div>

				{/* shot 1: what the number is */}
				<div style={abs({left: 0, width: 800, top: 345, display: 'flex', justifyContent: 'center', opacity: I([64, 67], [1, 0]), ...(frame < 64 ? pop(34) : {})})}>
					<div style={{...label(56, '#ffffff'), backgroundColor: ORANGE, borderRadius: 14, padding: '8px 24px 12px'}}>A YEAR OF GRINDS</div>
				</div>
				<div style={abs({left: 0, width: 800, top: 440, textAlign: 'center', ...label(24, '#6b6760'), letterSpacing: '0.02em', opacity: I([40, 44, 64, 67], [0, 1, 1, 0])})}>
					ESTIMATE · €50 AN HOUR · WEEKLY · 30 WEEKS
				</div>

				{/* the six chapters (Biology, Crunch Mode's real order) */}
				{RANKED.map((name, i) => {
					const slot = SHUFFLED[i] + (i - SHUFFLED[i]) * sort;
					const gone = i >= 4 ? fall : i === 0 ? lastGone : collapse;
					const appear = S2 + 16 + i * 2;
					return (
						<div
							key={name}
							style={abs({
								left: 16, width: 640, top: ROWTOP + slot * PITCH, height: 54, display: 'flex', alignItems: 'center', gap: 14,
								opacity: I([appear, appear + 2], [0, 1]) * (i >= 4 ? dim : 1) * (1 - gone),
								scale: I([appear, appear + 5], [0.6, 1], {easing: snap, output: 'perceptual-scale'}),
								translate: i >= 4 ? `0px ${fall * 260}px` : i === 0 ? `0px ${-lastGone * 40}px` : `0px ${-collapse * i * PITCH * 0.5}px`,
							})}
						>
							<div style={{width: 38, height: 38, borderRadius: 19, backgroundColor: i < 4 ? ORANGE : GREY, display: 'flex', alignItems: 'center', justifyContent: 'center', ...label(22, i < 4 ? '#ffffff' : INK), opacity: I([S2 + 40, S2 + 42], [0, 1])}}>{i + 1}</div>
							<div style={{width: 276, ...label(27)}}>{name}</div>
							<div style={{width: 298, height: 18, borderRadius: 9, backgroundColor: '#DDD9D0', overflow: 'hidden'}}>
								<div style={{width: `${VALUE[i] * 100 * I([appear + 2, appear + 12], [0, 1], {easing: out})}%`, height: '100%', borderRadius: 9, backgroundColor: i < 4 ? ORANGE : GREY}} />
							</div>
						</div>
					);
				})}
				{/* MOST / LEAST markers → KEEP */}
				<div style={abs({left: 672, width: 116, top: ROWTOP + 8, textAlign: 'center', ...label(24, ORANGE), ...(frame < S3 + 29 ? pop(S2 + 77) : pop(S3 + 29)), opacity: frame < S3 + 29 ? I([S2 + 77, S2 + 78], [0, 1]) : I([S3 + 29, S3 + 30, S5, S5 + 6], [0, 1, 1, 0])})}>
					{frame < S3 + 29 ? '▲ MOST' : 'KEEP'}
				</div>
				<div style={abs({left: 672, width: 116, top: ROWTOP + 5 * PITCH + 12, textAlign: 'center', ...label(22, MUTED), ...pop(S2 + 91), opacity: I([S2 + 91, S2 + 92], [0, 1]) * (1 - fall), translate: `0px ${fall * 260}px`})}>
					LEAST ▼
				</div>
				<div style={abs({left: 0, width: 800, top: 520, textAlign: 'center', ...label(18, MUTED), letterSpacing: '0.06em', opacity: I([S2 + 30, S2 + 34, S3 + 3, S3 + 7], [0, 1, 1, 0])})}>
					BIOLOGY · RANKED BY CRUNCH MODE
				</div>

				{/* cut line → slider, grade labels, study-time bar (shots 3–4); fades out at shot 5 */}
				<div style={abs({left: 0, top: 0, width: 800, height: 580, opacity: I([S5, S5 + 6], [1, 0]), translate: `0px ${I([S5, S5 + 6], [0, 30])}px`})}>
					<div style={abs({left: lineLeft, width: lineW, top: lineTop, height: 0, borderTop: `5px dashed ${ORANGE}`, opacity: I([S4, S4 + 9], [1, 0])})} />
					<div style={abs({left: gx(55), width: 668, top: lineTop - 5, height: 14, borderRadius: 7, backgroundColor: '#DDD9D0', opacity: I([S4, S4 + 9], [0, 1])})} />
					<div style={abs({left: gx(55), width: gx(target) - gx(55), top: 430, height: 14, borderRadius: 7, backgroundColor: ORANGE, opacity: I([S4 + 8, S4 + 9], [0, 1])})} />
					<div style={abs({left: gx(target) - 22, top: 413, width: 44, height: 44, borderRadius: 22, backgroundColor: INK, border: `6px solid ${ORANGE}`, boxSizing: 'border-box', ...pop(S4 + 6), scale: I([S4 + 6, S4 + 11, S4 + 14, S4 + 40, S4 + 43], [0.6, 1, 1.2, 1.2, 1], {easing: snap})})} />
					<div style={abs({left: 0, width: 800, top: 372, textAlign: 'center', ...label(26), ...pop(S4 + 8)})}>YOUR TARGET GRADE</div>
					{[['H4', 60], ['H3', 70], ['H2', 80], ['H1', 90]].map(([g, v]) => (
						<div key={g} style={abs({left: gx(v as number) - 40, width: 80, top: 466, textAlign: 'center', ...label(22, MUTED), opacity: I([S4 + 8, S4 + 10], [0, 1])})}>{g}</div>
					))}
					<div style={abs({left: 24, top: 516, ...label(24), opacity: I([S4 + 10, S4 + 12], [0, 1])})}>STUDY TIME</div>
					<div style={abs({left: 230, width: 554, top: 504, height: 48, borderRadius: 12, backgroundColor: '#DDD9D0', overflow: 'hidden', opacity: I([S4 + 10, S4 + 12], [0, 1])})}>
						<div style={{width: `${studyW}%`, height: '100%', borderRadius: 12, backgroundColor: INK}} />
					</div>
					<div style={abs({left: 508, width: 230, top: 512, display: 'flex', justifyContent: 'center', ...pop(S4 + 55)})}>
						<div style={{...label(30, '#ffffff'), backgroundColor: ORANGE, borderRadius: 10, padding: '4px 16px 7px'}}>TIME SAVED</div>
					</div>
				</div>

				{/* notes (shot 5): the least valuable lines fade away and the rest close up */}
				{NOTES.map((l, i) => {
					const keptAbove = NOTES.slice(0, i).filter((x) => x.keep).length;
					const y = 200 + (i + (keptAbove - i) * noteClose) * 46;
					return (
						<div
							key={i}
							style={abs({
								left: 24, top: y, display: 'flex', alignItems: 'center', gap: 16,
								opacity: I([S5 + 6 + i * 2, S5 + 8 + i * 2], [0, 1]) * (l.keep ? 1 : 1 - noteGone) * (1 - notesOut),
								scale: l.keep ? undefined : `${1 + noteGone * 0.15} ${1 - noteGone}`,
								filter: l.keep ? undefined : `blur(${noteGone * 8}px)`,
							})}
						>
							<div style={{width: 16, height: 16, borderRadius: 8, backgroundColor: l.keep ? ORANGE : 'transparent', border: `4px solid ${l.keep ? ORANGE : '#B3ADA2'}`}} />
							<div style={{width: l.w, height: 18, borderRadius: 9, backgroundColor: !l.keep && noteFlag > 0.5 ? '#f3b9a0' : '#B9B3A8'}} />
						</div>
					);
				})}
				<div style={abs({left: 0, width: 800, top: 372, display: 'flex', justifyContent: 'center', opacity: I([S5 + 64, S5 + 65, S6, S6 + 6], [0, 1, 1, 0]), scale: I([S5 + 64, S5 + 70], [0.6, 1], {easing: snap, output: 'perceptual-scale'})})}>
					<div style={{...label(36, BONE), backgroundColor: INK, borderRadius: 10, padding: '4px 16px 8px'}}>JUST WHAT COUNTS</div>
				</div>
				<div style={abs({left: 0, width: 800, top: 450, textAlign: 'center', ...label(22, '#6b6760'), opacity: I([S5 + 70, S5 + 73, S6, S6 + 6], [0, 1, 1, 0])})}>
					Hidden notes come back with one tap
				</div>

				{/* shot 6: the deadline and the site */}
				<div style={abs({left: 0, width: 800, top: 340, display: 'flex', justifyContent: 'center', ...pop(S6 + 34)})}>
					<div style={{...label(60, BONE), backgroundColor: INK, borderRadius: 14, padding: '8px 24px 12px'}}>UNTIL FRIDAY</div>
				</div>
				<div style={abs({left: 0, width: 800, top: 448, display: 'flex', justifyContent: 'center', ...pop(S6 + 50)})}>
					<div style={{...label(76, '#ffffff'), backgroundColor: ORANGE, borderRadius: 16, padding: '8px 30px 14px'}}>barebones.ie</div>
				</div>
			</div>

			{/* sounds: motion sounds only, under the voice */}
			<Sfx at={0} src="window-open" volume={0.22} />
			{[22, 26, 30, 34, 38, 42].map((f) => <Sfx key={f} at={f} src="tick" volume={0.3} />)}
			<Sfx at={34} src="stamp" volume={0.4} />
			<Sfx at={64} src="success" volume={0.35} />
			<Sfx at={S2 + 1} src="stamp" volume={0.4} />
			<Sfx at={S2 + 14} src="window-close" volume={0.3} />
			<Sfx at={S2 + 28} src="window-close" volume={0.3} />
			<Sfx at={S2 + 77} src="stamp" volume={0.35} />
			<Sfx at={S2 + 91} src="drop" volume={0.4} />
			<Sfx at={S3 + 7} src="window-open" volume={0.22} />
			<Sfx at={S3 + 29} src="drop" volume={0.45} />
			<Sfx at={S4} src="window-close" volume={0.3} />
			{[18, 24, 30, 36].map((f) => <Sfx key={f} at={S4 + f} src="tick" volume={0.3} />)}
			<Sfx at={S4 + 55} src="stamp" volume={0.4} />
			<Sfx at={S5 + 2} src="window-close" volume={0.3} />
			<Sfx at={S5 + 31} src="tick" volume={0.4} />
			<Sfx at={S5 + 43} src="window-close" volume={0.4} />
			<Sfx at={S5 + 64} src="stamp" volume={0.3} />
			<Sfx at={S6} src="window-open" volume={0.3} />
			{[2, 4, 6, 8, 10].map((f) => <Sfx key={f} at={S6 + f} src="tick" volume={0.3} />)}
			<Sfx at={S6 + 12} src="stamp" volume={0.4} />
			<Sfx at={S6 + 13} src="success" volume={0.3} />
			<Sfx at={S6 + 34} src="drop" volume={0.45} />
			<Sfx at={S6 + 50} src="window-open" volume={0.3} />
		</>
	);
};
