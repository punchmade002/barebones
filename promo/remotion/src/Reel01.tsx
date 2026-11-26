// Reel 01. Times are frames (30 fps) of the source take IMG_0875.mov (public/take.mp4).
// Each shot keeps its footage, cutaways and captions on one clock; edit any of them in Remotion Studio.
import {colorCorrection} from '@remotion/effects/color-correction';
import {loadFont} from '@remotion/google-fonts/Archivo';
import {Video} from '@remotion/media';
import {TransitionSeries} from '@remotion/transitions';
import {AbsoluteFill, Interactive, Track, staticFile} from 'remotion';
import {BrandCaptions} from './BrandCaptions';

const {fontFamily} = loadFont('normal', {weights: ['900'], subsets: ['latin']});

export const REEL01_FRAMES = 518;

export const Reel01 = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#1A1916'}}>
      <TransitionSeries name="Shots">
        <TransitionSeries.Sequence name="Hook" trimBefore={0} durationInFrames={77}>
          <Video
            name="Hook footage"
            src={staticFile('take.mp4')}
            effects={[colorCorrection({exposure: 0.1, temperature: -0.15, saturation: 0.92})]}
          />
          <Interactive.Div
            name="Hook title"
            style={{position: 'absolute', left: 90, right: 90, bottom: 380, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 84, lineHeight: 1.02, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#1A1916'}}
          >
            <span style={{background: '#EDEBE6', padding: '0.06em 0.2em', borderRadius: 12, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>
              The Leaving Cert doesn’t have to <span style={{color: '#fa4c06'}}>ruin your life</span>
            </span>
          </Interactive.Div>
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Wasted" trimBefore={81} durationInFrames={88}>
          <Video
            name="Wasted footage"
            src={staticFile('take.mp4')}
            effects={[colorCorrection({exposure: 0.1, temperature: -0.15, saturation: 0.92})]}
          />
          <Track name="Cutaways">
            <Video
              name="Faded notes"
              src={staticFile('clips/faded.mp4')}
              from={81}
              trimBefore={6}
              durationInFrames={88}
              muted
              style={{position: 'absolute', inset: 0, backgroundColor: '#EDEBE6'}}
            />
          </Track>
          <BrandCaptions
            name="Wasted captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 380}}
            captions={[
              {text: ' Most', startMs: 2780, endMs: 2830, timestampMs: null, confidence: null},
              {text: ' of', startMs: 2780, endMs: 2920, timestampMs: null, confidence: null},
              {text: ' the', startMs: 2920, endMs: 3010, timestampMs: null, confidence: null},
              {text: ' time', startMs: 3010, endMs: 3270, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' you', startMs: 3270, endMs: 3470, timestampMs: null, confidence: null},
              {text: ' spend', startMs: 3470, endMs: 3820, timestampMs: null, confidence: null},
              {text: ' studying', startMs: 3820, endMs: 4380, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' is', startMs: 4380, endMs: 4520, timestampMs: null, confidence: null},
              {text: ' completely', startMs: 4520, endMs: 5080, timestampMs: null, confidence: null},
              {text: ' wasted', startMs: 5080, endMs: 5780, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Crunch" trimBefore={218} durationInFrames={135}>
          <Video
            name="Crunch footage"
            src={staticFile('take.mp4')}
            effects={[colorCorrection({exposure: 0.1, temperature: -0.15, saturation: 0.92})]}
          />
          <Track name="Cutaways">
            <Video
              name="Grade 74% to 91%"
              src={staticFile('clips/grade.mp4')}
              from={228}
              trimBefore={0}
              durationInFrames={76}
              muted
              style={{position: 'absolute', inset: 0, backgroundColor: '#EDEBE6'}}
            />
            <Video
              name="Page collapses"
              src={staticFile('clips/collapse.mp4')}
              from={304}
              trimBefore={0}
              durationInFrames={49}
              muted
              style={{position: 'absolute', inset: 0, backgroundColor: '#EDEBE6'}}
            />
          </Track>
          <BrandCaptions
            name="Crunch captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 380}}
            captions={[
              {text: ' I', startMs: 7320, endMs: 7370, timestampMs: null, confidence: null},
              {text: ' built', startMs: 7320, endMs: 7370, timestampMs: null, confidence: null},
              {text: ' a', startMs: 7360, endMs: 7460, timestampMs: null, confidence: null},
              {text: ' site', startMs: 7460, endMs: 7630, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' that', startMs: 7630, endMs: 7900, timestampMs: null, confidence: null},
              {text: ' finds', startMs: 7900, endMs: 8240, timestampMs: null, confidence: null},
              {text: ' you', startMs: 8240, endMs: 8440, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' the', startMs: 8440, endMs: 8640, timestampMs: null, confidence: null},
              {text: ' 20%', startMs: 8640, endMs: 9110, timestampMs: null, confidence: null},
              {text: ' of', startMs: 9110, endMs: 9240, timestampMs: null, confidence: null},
              {text: ' the', startMs: 9240, endMs: 9440, timestampMs: null, confidence: null},
              {text: ' course', startMs: 9440, endMs: 10130, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' that', startMs: 10130, endMs: 10180, timestampMs: null, confidence: null},
              {text: ' gets', startMs: 10170, endMs: 10340, timestampMs: null, confidence: null},
              {text: ' you', startMs: 10340, endMs: 10520, timestampMs: null, confidence: null},
              {text: ' 80%', startMs: 10520, endMs: 10910, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' of', startMs: 10910, endMs: 11020, timestampMs: null, confidence: null},
              {text: ' the', startMs: 11020, endMs: 11300, timestampMs: null, confidence: null},
              {text: ' marks', startMs: 11300, endMs: 11660, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Free" trimBefore={360} durationInFrames={118}>
          <Video
            name="Free footage"
            src={staticFile('take.mp4')}
            effects={[colorCorrection({exposure: 0.1, temperature: -0.15, saturation: 0.92})]}
            style={{scale: 1.08, transformOrigin: '50% 30%'}}
          />
          <BrandCaptions
            name="Free captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 380}}
            captions={[
              {text: ' Best', startMs: 12100, endMs: 12150, timestampMs: null, confidence: null},
              {text: ' bit', startMs: 12150, endMs: 12240, timestampMs: null, confidence: null},
              {text: ' is', startMs: 12240, endMs: 12430, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' it’s', startMs: 12430, endMs: 12710, timestampMs: null, confidence: null},
              {text: ' completely', startMs: 12710, endMs: 13400, timestampMs: null, confidence: null},
              {text: ' free', startMs: 13400, endMs: 13700, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' if', startMs: 13700, endMs: 13830, timestampMs: null, confidence: null},
              {text: ' you', startMs: 13830, endMs: 14040, timestampMs: null, confidence: null},
              {text: ' sign', startMs: 14040, endMs: 14320, timestampMs: null, confidence: null},
              {text: ' up', startMs: 14320, endMs: 14440, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' before', startMs: 14440, endMs: 14950, timestampMs: null, confidence: null},
              {text: ' next', startMs: 14950, endMs: 15230, timestampMs: null, confidence: null},
              {text: ' Friday', startMs: 15230, endMs: 15840, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Sequence name="Send to a friend" trimBefore={535} durationInFrames={100}>
          <Video
            name="Send to a friend footage"
            src={staticFile('take.mp4')}
            effects={[colorCorrection({exposure: 0.1, temperature: -0.15, saturation: 0.92})]}
          />
          <Interactive.Div
            name="End tag"
            style={{position: 'absolute', left: 0, right: 0, bottom: 560, textAlign: 'center', fontFamily, fontWeight: 900, fontSize: 56, color: '#ffffff'}}
          >
            <span style={{background: '#fa4c06', padding: '0.1em 0.45em', borderRadius: 14}}>barebones.ie</span>
          </Interactive.Div>
          <BrandCaptions
            name="Send to a friend captions"
            style={{position: 'absolute', left: 0, right: 0, bottom: 380}}
            captions={[
              {text: ' send', startMs: 17833, endMs: 18040, timestampMs: null, confidence: null},
              {text: ' this', startMs: 18040, endMs: 18290, timestampMs: null, confidence: null},
              {text: ' to', startMs: 18290, endMs: 18420, timestampMs: null, confidence: null},
              {text: ' your', startMs: 18420, endMs: 18830, timestampMs: null, confidence: null},
              {text: ' friend', startMs: 18830, endMs: 19180, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' who’s', startMs: 19180, endMs: 19430, timestampMs: null, confidence: null},
              {text: ' still', startMs: 19430, endMs: 19700, timestampMs: null, confidence: null},
              {text: ' flexing', startMs: 19700, endMs: 20120, timestampMs: null, confidence: null, pageBreakAfter: true},
              {text: ' how', startMs: 20120, endMs: 20300, timestampMs: null, confidence: null},
              {text: ' long', startMs: 20300, endMs: 20440, timestampMs: null, confidence: null},
              {text: ' they', startMs: 20440, endMs: 20630, timestampMs: null, confidence: null},
              {text: ' study', startMs: 20630, endMs: 20870, timestampMs: null, confidence: null},
              {text: ' for', startMs: 20870, endMs: 21180, timestampMs: null, confidence: null, pageBreakAfter: true},
            ]}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
