// Reel 01: face take with word-timed cuts, site b-roll cards and karaoke captions.
// Times below are in SOURCE seconds of IMG_0875.mov (see src/words.json); a new take needs new numbers.
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Archivo';
import WORDS from './words.json';

const { fontFamily } = loadFont('normal', { weights: ['800', '900'], subsets: ['latin'] });

const FPS = 30;
const INK = '#1A1916', BONE = '#EDEBE6', ACCENT = '#fa4c06';

// Kept stretches of the take. Dropped: pauses, "but it doesn't have to be", "So sign up while it's still free and".
const SEGMENTS = [[0.0, 2.55], [2.7, 5.62], [7.25, 11.75], [12.0, 15.92], [17.84, 21.17]];
// Caption chunks start at these source times; the hook (before 2.7 s) gets a title instead.
const CHUNK_STARTS = [2.78, 3.47, 4.38, 7.32, 7.63, 8.44, 10.13, 10.91, 12.1, 12.43, 13.7, 14.44, 17.78, 19.18, 20.12];
const EMPHASIS = /^(wasted|20%|80%|free|flexing)$/i;
// [clip, clip start (s), source start, source end]
const BROLL = [['wall', 0.2, 2.7, 5.62], ['crunch', 3.4, 7.25, 9.68], ['crunchnotes', 3.6, 9.68, 11.75], ['landing', 0.3, 12.0, 15.92]];

const f = (s) => Math.round(s * FPS);
const SEG = SEGMENTS.reduce((acc, [a, b]) => {
  const from = acc.length ? acc[acc.length - 1].from + acc[acc.length - 1].len : 0;
  return [...acc, { a, b, from, len: f(b) - f(a) }];
}, []);
export const REEL01_FRAMES = SEG[SEG.length - 1].from + SEG[SEG.length - 1].len;

const segOf = (s) => SEG.find((x) => s >= x.a - 1e-6 && s <= x.b + 1e-6);
// Source seconds -> output frame (null if that moment was cut).
const outF = (s) => {
  const g = segOf(s);
  return g ? g.from + f(s) - f(g.a) : null;
};

const CHUNKS = CHUNK_STARTS.map((start, i) => {
  const end = CHUNK_STARTS[i + 1] ?? Infinity;
  const words = WORDS.filter((w) => w.s >= start - 0.02 && w.s < end - 0.02 && segOf((w.s + w.e) / 2))
    .map((w) => ({ ...w, from: outF(Math.max(w.s, segOf((w.s + w.e) / 2).a)) }));
  const g = segOf((words[0].s + words[0].e) / 2);
  const to = Math.min(outF(end) ?? Infinity, g.from + g.len); // until the next chunk, or the cut
  return { words, from: words[0].from, to };
});

const Face = () => (
  <>
    {SEG.map((s, i) => (
      <Sequence key={i} from={s.from} durationInFrames={s.len}>
        {/* Alternate a slight punch-in on each cut so the jump cuts read as intentional. */}
        <AbsoluteFill style={{ transform: `scale(${i % 2 ? 1.1 : 1})`, transformOrigin: '50% 30%' }}>
          <OffthreadVideo src={staticFile('take.mp4')} trimBefore={f(s.a)}
            volume={(fr) => Math.min(1, (fr + 1) / 2, (s.len - fr) / 2)} />
        </AbsoluteFill>
      </Sequence>
    ))}
  </>
);

const Card = ({ clip, start, pop }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = pop ? spring({ frame, fps, config: { damping: 14, stiffness: 180 } }) : 1;
  return (
    <AbsoluteFill style={{ alignItems: 'center' }}>
      <div style={{
        position: 'absolute', top: 740, width: 605, borderRadius: 30, overflow: 'hidden', border: `6px solid ${INK}`,
        boxShadow: '0 30px 60px rgba(0,0,0,.45)', opacity: Math.min(1, p * 1.5),
        transform: `translateY(${(1 - p) * 160}px) scale(${0.88 + 0.12 * p}) rotate(${(1 - p) * -4}deg)`,
      }}>
        <OffthreadVideo src={staticFile(`clips/${clip}.mp4`)} trimBefore={f(start)} muted style={{ width: '100%', display: 'block' }} />
      </div>
    </AbsoluteFill>
  );
};

const BRoll = () => {
  let prevEnd = -1;
  return BROLL.map(([clip, start, a, b]) => {
    const from = outF(a), to = outF(b);
    const pop = from !== prevEnd; // back-to-back clips hard-cut; a fresh card pops in
    prevEnd = to;
    return (
      <Sequence key={clip} from={from} durationInFrames={to - from}>
        <Card clip={clip} start={start} pop={pop} />
      </Sequence>
    );
  });
};

const pill = { background: BONE, color: INK, padding: '0.06em 0.22em', borderRadius: 10,
  boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' };

const Caption = ({ chunk }) => {
  const frame = useCurrentFrame() + chunk.from; // absolute frame
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', top: 560, left: 90, right: 150, textAlign: 'center' }}>
        <span style={{ ...pill, fontFamily, fontWeight: 900, fontSize: 66, lineHeight: 1.05, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
          {chunk.words.map((w, i) => {
            const on = frame >= w.from;
            const hot = EMPHASIS.test(w.w.replace(/[.,]/g, ''));
            const pop = hot && on ? interpolate(frame - w.from, [0, 3, 6], [1, 1.18, 1], { extrapolateRight: 'clamp' }) : 1;
            return (
              <span key={i} style={{ display: 'inline-block', marginRight: '0.22em', transform: `scale(${pop})`,
                color: hot && on ? ACCENT : INK, opacity: on ? 1 : 0.35 }}>
                {w.w.replace(/[.,]$/, '')}
              </span>
            );
          })}
        </span>
      </div>
    </AbsoluteFill>
  );
};

const Hook = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });
  const t = { fontFamily, fontWeight: 900, fontSize: 84, lineHeight: 1.0, textTransform: 'uppercase', letterSpacing: '-0.02em' };
  return (
    <AbsoluteFill>
      {/* Visible from frame 0 (scale only), so the first frame already carries the hook for sound-off viewers. */}
      <div style={{ position: 'absolute', top: 215, left: 80, right: 140, textAlign: 'center', transform: `scale(${0.9 + 0.1 * p})` }}>
        <span style={{ ...pill, ...t }}>The Leaving Cert doesn't have to <span style={{ color: ACCENT }}>ruin your life</span></span>
      </div>
    </AbsoluteFill>
  );
};

const EndTag = () => (
  <AbsoluteFill>
    <div style={{ position: 'absolute', top: 250, width: '100%', textAlign: 'center' }}>
      <span style={{ background: ACCENT, color: '#fff', fontFamily, fontWeight: 900, fontSize: 58, padding: '0.12em 0.45em', borderRadius: 14 }}>
        barebones.ie
      </span>
    </div>
  </AbsoluteFill>
);

export const Reel01 = () => {
  const last = SEG[SEG.length - 1];
  return (
    <AbsoluteFill style={{ background: INK }}>
      <Face />
      <BRoll />
      <Sequence from={0} durationInFrames={SEG[0].len}><Hook /></Sequence>
      {CHUNKS.map((c, i) => (
        <Sequence key={i} from={c.from} durationInFrames={c.to - c.from}><Caption chunk={c} /></Sequence>
      ))}
      <Sequence from={last.from}><EndTag /></Sequence>
    </AbsoluteFill>
  );
};
