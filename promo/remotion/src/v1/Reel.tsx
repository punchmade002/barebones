// Variant 1 of Reel 02 (starting copy). Times are frames (30 fps) of the source take IMG_0920.mov (public/take02.mp4); the pauses between
// lines are cut by trimming each shot. Each shot keeps its footage, graphic and captions on one clock.
import {Video} from '@remotion/media';
import {TransitionSeries} from '@remotion/transitions';
import {AbsoluteFill, Track, staticFile} from 'remotion';
import {BrandCaptions} from '../BrandCaptions';
import {CutLine, FreeUntilFriday, GrindsBill, NotesVanish, Ranking, TargetSlider} from '../Graphics02';

// The shared pop-up window sits at x 213–867, y 1105–1425 (Graphics.tsx). Reel 02 scales it ×1.175 and shifts it to
// x 106–874, y 1215–1590: as big as fits under the captions (bottom-anchored at y 1200, clear of the chin even on the
// 1.08 punch-in shots), left of Instagram's button column (x ≈ 950+) and above its username/caption area.
const GRAPHICS_PLACE = {transformOrigin: '540px 1265px', scale: 1.175, translate: '-50px 137px'} as const;
// A light warm, slightly deeper grade on the footage only (user asked for a more tanned look).
const TAN = 'sepia(0.22) saturate(1.35) brightness(0.92) contrast(1.04)';

export const V1_FRAMES = 482;

export const V1 = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#1A1916'}}>
      <TransitionSeries name="Shots">
        <TransitionSeries.Sequence name="Hook" trimBefore={72} durationInFrames={80}>
          <Video
            name="Hook footage"
            src={staticFile('take02.mp4')}
            style={{filter: TAN}}
          />
          <AbsoluteFill style={GRAPHICS_PLACE}>
          <Track name="Cutaways">
            <GrindsBill name="Grinds bill" from={72} durationInFrames={80} />
          </Track>
          </AbsoluteFill>
          <BrandCaptions
            name="Hook captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 720}}
            captions={[
              {text: ' Don’t', startMs: 2470, endMs: 2580, timestampMs: null, confidence: null},
              {text: ' waste', startMs: 2580, endMs: 2860, timestampMs: null, confidence: null},
              {text: ' your', startMs: 2860, endMs: 3080, timestampMs: null, confidence: null},
              {text: ' money', startMs: 3080, endMs: 3380, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' on', startMs: 3380, endMs: 3520, timestampMs: null, confidence: null},
              {text: ' grinds', startMs: 3520, endMs: 4040, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' until', startMs: 4040, endMs: 4260, timestampMs: null, confidence: null},
              {text: ' you’ve', startMs: 4260, endMs: 4520, timestampMs: null, confidence: null},
              {text: ' tried', startMs: 4520, endMs: 4740, timestampMs: null, confidence: null},
              {text: ' this.', startMs: 4740, endMs: 4940, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Ranks" trimBefore={198} durationInFrames={123}>
          <Video
            name="Ranks footage"
            src={staticFile('take02.mp4')}
            style={{scale: 1.08, transformOrigin: '50% 30%', filter: TAN}}
          />
          <AbsoluteFill style={GRAPHICS_PLACE}>
          <Track name="Cutaways">
            <Ranking name="Chapters ranked" from={198} durationInFrames={123} />
          </Track>
          </AbsoluteFill>
          <BrandCaptions
            name="Ranks captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 720}}
            captions={[
              {text: ' Crunch', startMs: 6680, endMs: 6890, timestampMs: null, confidence: null},
              {text: ' Mode', startMs: 6890, endMs: 7120, timestampMs: null, confidence: null},
              {text: ' ranks', startMs: 7120, endMs: 7400, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' everything', startMs: 7400, endMs: 7990, timestampMs: null, confidence: null},
              {text: ' on', startMs: 7990, endMs: 8100, timestampMs: null, confidence: null},
              {text: ' the', startMs: 8100, endMs: 8250, timestampMs: null, confidence: null},
              {text: ' Leaving', startMs: 8250, endMs: 8660, timestampMs: null, confidence: null},
              {text: ' Cert', startMs: 8660, endMs: 9020, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' from', startMs: 9020, endMs: 9170, timestampMs: null, confidence: null},
              {text: ' most', startMs: 9170, endMs: 9450, timestampMs: null, confidence: null},
              {text: ' to', startMs: 9450, endMs: 9620, timestampMs: null, confidence: null},
              {text: ' least', startMs: 9620, endMs: 10020, timestampMs: null, confidence: null},
              {text: ' valuable.', startMs: 10020, endMs: 10710, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Cut" trimBefore={476} durationInFrames={50}>
          <Video
            name="Cut footage"
            src={staticFile('take02.mp4')}
            style={{filter: TAN}}
          />
          <AbsoluteFill style={GRAPHICS_PLACE}>
          <Track name="Cutaways">
            <CutLine name="Cut line" from={476} durationInFrames={50} />
          </Track>
          </AbsoluteFill>
          <BrandCaptions
            name="Cut captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 720}}
            captions={[
              {text: ' then', startMs: 15910, endMs: 16090, timestampMs: null, confidence: null},
              {text: ' cut', startMs: 16090, endMs: 16310, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' what', startMs: 16310, endMs: 16600, timestampMs: null, confidence: null},
              {text: ' you', startMs: 16600, endMs: 16820, timestampMs: null, confidence: null},
              {text: ' don’t', startMs: 16820, endMs: 17180, timestampMs: null, confidence: null},
              {text: ' need.', startMs: 17180, endMs: 17500, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Choose" trimBefore={613} durationInFrames={66}>
          <Video
            name="Choose footage"
            src={staticFile('take02.mp4')}
            style={{scale: 1.08, transformOrigin: '50% 30%', filter: TAN}}
          />
          <AbsoluteFill style={GRAPHICS_PLACE}>
          <Track name="Cutaways">
            <TargetSlider name="Target grade slider" from={613} durationInFrames={66} />
          </Track>
          </AbsoluteFill>
          <BrandCaptions
            name="Choose captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 720}}
            captions={[
              {text: ' You', startMs: 20530, endMs: 20710, timestampMs: null, confidence: null},
              {text: ' just', startMs: 20710, endMs: 20910, timestampMs: null, confidence: null},
              {text: ' choose', startMs: 20910, endMs: 21350, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' how', startMs: 21350, endMs: 21570, timestampMs: null, confidence: null},
              {text: ' much', startMs: 21570, endMs: 21860, timestampMs: null, confidence: null},
              {text: ' time', startMs: 21860, endMs: 22170, timestampMs: null, confidence: null},
              {text: ' to', startMs: 22170, endMs: 22290, timestampMs: null, confidence: null},
              {text: ' save.', startMs: 22290, endMs: 22640, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Disappear" trimBefore={751} durationInFrames={82}>
          <Video
            name="Disappear footage"
            src={staticFile('take02.mp4')}
            style={{filter: TAN}}
          />
          <AbsoluteFill style={GRAPHICS_PLACE}>
          <Track name="Cutaways">
            <NotesVanish name="Notes vanish" from={751} durationInFrames={82} />
          </Track>
          </AbsoluteFill>
          <BrandCaptions
            name="Disappear captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 720}}
            captions={[
              {text: ' then', startMs: 25130, endMs: 25220, timestampMs: null, confidence: null},
              {text: ' the', startMs: 25220, endMs: 25380, timestampMs: null, confidence: null},
              {text: ' notes', startMs: 25380, endMs: 25640, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' worth', startMs: 25640, endMs: 25920, timestampMs: null, confidence: null},
              {text: ' the', startMs: 25920, endMs: 26080, timestampMs: null, confidence: null},
              {text: ' least', startMs: 26080, endMs: 26490, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' completely', startMs: 26490, endMs: 27130, timestampMs: null, confidence: null},
              {text: ' disappear.', startMs: 27130, endMs: 27800, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        {/* Ends at 32.95 s: the hand reaches for the camera from about 33.1 s. */}
        <TransitionSeries.Sequence name="Free" trimBefore={907} durationInFrames={81}>
          <Video
            name="Free footage"
            src={staticFile('take02.mp4')}
            style={{scale: 1.08, transformOrigin: '50% 30%', filter: TAN}}
          />
          <AbsoluteFill style={GRAPHICS_PLACE}>
          <Track name="Cutaways">
            <FreeUntilFriday name="Free until Friday" from={907} durationInFrames={81} />
          </Track>
          </AbsoluteFill>
          <BrandCaptions
            name="Free captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 720}}
            captions={[
              {text: ' It’s', startMs: 30310, endMs: 30650, timestampMs: null, confidence: null},
              {text: ' free', startMs: 30650, endMs: 30690, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' until', startMs: 30690, endMs: 31010, timestampMs: null, confidence: null},
              {text: ' next', startMs: 31010, endMs: 31390, timestampMs: null, confidence: null},
              {text: ' Friday', startMs: 31390, endMs: 31680, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' at', startMs: 31680, endMs: 31910, timestampMs: null, confidence: null},
              {text: ' barebones.ie', startMs: 31910, endMs: 32700, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
