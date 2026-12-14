// Shared by reels 06–08 (4K, flipped takes from 2026-12-13): footage cut list, captions on top, the users counter.
// Authored at 1080×1920 and rendered with --scale=2, so the 2160×3840 takes keep their full resolution.
import {Video} from '@remotion/media';
import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Sequence, Series, staticFile, useCurrentFrame} from 'remotion';
import {BrandCaptions} from '../BrandCaptions';
import {TAN} from '../Features';
import {Sfx, UsersCounter} from '../reel05/Graphics';

export const USERS = 440; // real count, confirmed by the user 2026-12-13

// Graphics are keyed in 1× source frames; an energised (sped-up) option plays them `speed` times faster so they still land on the words.
const Speed = createContext(1);
export const useF = () => useCurrentFrame() * useContext(Speed);
export const Sx: React.FC<React.ComponentProps<typeof Sfx>> = (p) => <Sfx {...p} at={Math.round(p.at / useContext(Speed))} />;

export type Timing = {readonly shots: ReadonlyArray<{readonly take: string; readonly trimBefore: number; readonly durationInFrames: number; readonly from: number}>; readonly captions: ReadonlyArray<{readonly text: string; readonly startMs: number}>; readonly total: number; readonly speed?: number};

// Every other shot is a 1.08 punch-in, so jump cuts inside one take read as deliberate.
export const Reel: React.FC<{readonly timing: Timing; readonly children: React.ReactNode; readonly captionsTop?: number}> = ({timing, children, captionsTop = 1000}) => (
	<Speed.Provider value={timing.speed ?? 1}>
	<AbsoluteFill style={{backgroundColor: '#1A1916'}}>
		<Series>
			{timing.shots.map((s, i) => (
				<Series.Sequence key={i} name={`Shot ${i + 1}`} durationInFrames={s.durationInFrames}>
					<Video src={staticFile(`${s.take}.mp4`)} trimBefore={s.trimBefore} style={{filter: TAN, scale: i % 2 ? '1.08' : '1', transformOrigin: '50% 30%'}} />
				</Series.Sequence>
			))}
		</Series>
		{children}
		{/* the last caption page runs on "Free until a thousand users"; the counter card sits under it to the end */}
		<Sequence name="Users" from={timing.total - (timing.shots[timing.shots.length - 1].durationInFrames)}>
			<UsersCounter users={USERS} />
		</Sequence>
		<BrandCaptions name="Captions" style={{position: 'absolute', left: 0, right: 0, top: captionsTop}} captions={timing.captions as never} />
	</AbsoluteFill>
	</Speed.Provider>
);

// Global frame of the n-th caption word matching `w` (case and punctuation ignored).
export const wordAt = (timing: Timing, w: string, n = 0) => {
	const hits = timing.captions.filter((c) => c.text.trim().toLowerCase().replace(/[^a-z0-9]/g, '') === w);
	if (!hits[n]) throw new Error(`no caption word "${w}" #${n}`);
	return Math.round((hits[n].startMs / 1000) * 30);
};
