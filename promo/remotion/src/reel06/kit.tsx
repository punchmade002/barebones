// Shared by reels 06–08 (4K, flipped takes from 2026-12-13): footage cut list, captions on top, the users counter.
// Authored at 1080×1920 and rendered with --scale=2, so the 2160×3840 takes keep their full resolution.
import {Video} from '@remotion/media';
import React from 'react';
import {AbsoluteFill, Sequence, Series, staticFile} from 'remotion';
import {BrandCaptions} from '../BrandCaptions';
import {TAN} from '../Features';
import {UsersCounter} from '../reel05/Graphics';

export const USERS = 440; // real count, confirmed by the user 2026-12-13

type Timing = {readonly shots: ReadonlyArray<{readonly take: string; readonly trimBefore: number; readonly durationInFrames: number; readonly from: number}>; readonly captions: ReadonlyArray<object>; readonly total: number};

// Every other shot is a 1.08 punch-in, so jump cuts inside one take read as deliberate.
export const Reel: React.FC<{readonly timing: Timing; readonly children: React.ReactNode; readonly captionsTop?: number}> = ({timing, children, captionsTop = 1000}) => (
	<AbsoluteFill style={{backgroundColor: '#1A1916'}}>
		<Series>
			{timing.shots.map((s, i) => (
				<Series.Sequence key={i} name={`Shot ${i + 1}`} durationInFrames={s.durationInFrames}>
					<Video src={staticFile(`${s.take}v.mp4`)} trimBefore={s.trimBefore} style={{filter: TAN, scale: i % 2 ? '1.08' : '1', transformOrigin: '50% 30%'}} />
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
);
