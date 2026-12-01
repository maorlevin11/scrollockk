import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import timing from "./timing.json";
import { Bedroom, Brad, C, DentistBG, INK, Kevin, Leo, Mansion, Office, ShowerBG, Split } from "./art";

const { fontFamily } = loadFont();
export const FPS = 30;
const T = (s: number) => Math.round(s * FPS);

type W = { w: string; s: number; e: number; line: number };
const WORDS = (timing as any).words as W[];
const LINES = (timing as any).lines as { text: string; start: number; end: number }[];
const L = (i: number) => T(LINES[i].start);
const LE = (i: number) => T(LINES[i].end);
// frame where a word (by prefix match) is spoken inside a line
const WF = (line: number, word: string) => {
  const w = WORDS.find((x) => x.line === line && x.w.toLowerCase().replace(/[^a-z0-9-]/g, "").startsWith(word));
  return w ? T(w.s) : L(line);
};
export const DURATION = LE(16) + T(1.6);

// ------------------------------------------------------------------ measured style constants (ref 720px → 1080px)
const CAP_Y = 1382; // caption centre (ref 0.72 of height)
const CAP_SIZE = 132; // Anton, cap height ≈ 98px
const CAP_STROKE = 12;
const HUD_TOP = 205;
const YELLOW = "#fcd73b";
const GREEN = "#4cd04c";
const RED = "#ff4b3e";
const BLUE = "#4fc3ff";
const easeOut = Easing.out(Easing.cubic);

// ------------------------------------------------------------------ helpers
const usePop = (at: number, damping = 11) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - at, fps, config: { damping, stiffness: 180, mass: 0.6 } });
};

const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode; until?: number; rot?: number; origin?: string }> = ({ at, x, y, children, until, rot = 0, origin = "center" }) => {
  const f = useCurrentFrame();
  const p = usePop(at);
  if (f < at || (until !== undefined && f >= until)) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${p}) rotate(${rot}deg)`, transformOrigin: origin }}>{children}</div>;
};

const Tag: React.FC<{ text: string; bg: string; fg?: string; size?: number; sub?: string }> = ({ text, bg, fg = "#fff", size = 64, sub }) => (
  <div style={{ background: bg, border: `6px solid ${INK}`, borderRadius: 16, padding: "6px 26px 10px", fontFamily, fontSize: size, color: fg, lineHeight: 1.1, textAlign: "center", boxShadow: `0 8px 0 ${INK}`, whiteSpace: "nowrap" }}>
    {text}
    {sub && <div style={{ fontSize: size * 0.42, opacity: 0.9 }}>{sub}</div>}
  </div>
);

const Stamp: React.FC<{ at: number; text: string; x: number; y: number; color?: string; size?: number; rot?: number }> = ({ at, text, x, y, color = RED, size = 120, rot = -12 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f - at, [0, 5], [2.6, 1], { extrapolateRight: "clamp", easing: easeOut });
  const o = interpolate(f - at, [0, 3], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${k})`, opacity: o }}>
      <div style={{ border: `12px solid ${color}`, color, fontFamily, fontSize: size, padding: "0 30px", borderRadius: 18, background: "rgba(255,255,255,0.15)", letterSpacing: 4, whiteSpace: "nowrap" }}>{text}</div>
    </div>
  );
};

// camera: list of [frame, scale, x, y] (x,y = focus point in canvas px)
const Camera: React.FC<{ keys: [number, number, number, number][]; children: React.ReactNode; shakeAt?: number[] }> = ({ keys, children, shakeAt = [] }) => {
  const f = useCurrentFrame();
  const fr = keys.map((k) => k[0]);
  const ip = (i: number) => (fr.length === 1 ? keys[0][i] : interpolate(f, fr, keys.map((k) => k[i]), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }));
  const s = ip(1), x = ip(2), y = ip(3);
  let sx = 0, sy = 0;
  for (const a of shakeAt) {
    const d = f - a;
    if (d >= 0 && d < 10) {
      const amp = 18 * (1 - d / 10);
      sx += Math.sin(d * 2.7) * amp;
      sy += Math.cos(d * 3.1) * amp;
    }
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${540 - x * s + sx}px, ${960 - y * s + sy}px) scale(${s})`, transformOrigin: "0 0" }}>
      {children}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ HUD (persistent, game style)
const HudBox: React.FC<{ label: string; value: string; color: string; w: number }> = ({ label, value, color, w }) => (
  <div style={{ width: w, height: 124, background: "rgba(12,12,22,0.92)", borderRadius: 18, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily, lineHeight: 1 }}>
    <div style={{ color: "#eee", fontSize: 34 }}>{label}</div>
    <div style={{ color, fontSize: 64, marginTop: 4 }}>{value}</div>
  </div>
);

const HUD: React.FC = () => {
  const f = useCurrentFrame();
  const inherit = usePop(WF(11, "company"));
  const hudIn = interpolate(f, [4, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 40, top: HUD_TOP, display: "flex", gap: 22, opacity: hudIn }}>
      <HudBox label="DAY" value="1/30" color={YELLOW} w={197} />
      <HudBox label="BOSS-UP" value="0%" color={GREEN} w={300} />
      {f >= WF(11, "company") && (
        <div style={{ transform: `scale(${inherit})` }}>
          <HudBox label="INHERIT IN" value="30 DAYS" color={RED} w={250} />
        </div>
      )}
    </div>
  );
};

// opening: giant calendar flies into the HUD slot
const OpeningCalendar: React.FC = () => {
  const f = useCurrentFrame();
  const end = L(1);
  if (f > end + 8) return null;
  const k = interpolate(f, [end - 6, end + 6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  const x = interpolate(k, [0, 1], [140, 540]);
  const y = interpolate(k, [0, 1], [270, 520]);
  const s = interpolate(k, [0, 1], [0.32, 1.5]) * (f < 4 ? interpolate(f, [0, 4], [1.3, 1]) : 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${s})` }}>
      <Calendar />
    </div>
  );
};

const Calendar: React.FC<{ n?: string; label?: string }> = ({ n = "30", label = "DAYS" }) => (
  <div style={{ width: 300, background: "#fff", border: `8px solid ${INK}`, borderRadius: 26, overflow: "hidden", fontFamily, textAlign: "center", boxShadow: `0 10px 0 ${INK}` }}>
    <div style={{ background: "#e23b3b", color: "#fff", fontSize: 54, padding: "4px 0", borderBottom: `8px solid ${INK}` }}>{label}</div>
    <div style={{ fontSize: 190, lineHeight: 1.05, color: INK }}>{n}</div>
  </div>
);

const MissionBanner: React.FC<{ from: number; until: number }> = ({ from, until }) => {
  const f = useCurrentFrame();
  const p = usePop(from);
  if (f < from || f >= until) return null;
  return (
    <div style={{ position: "absolute", left: 540, top: 395, transform: `translate(-50%,-50%) scale(${p})` }}>
      <div style={{ background: YELLOW, border: `6px solid ${INK}`, borderRadius: 14, fontFamily, fontSize: 46, color: INK, padding: "2px 26px", whiteSpace: "nowrap" }}>30 DAYS TO BECOME THE BOSS</div>
    </div>
  );
};

// ------------------------------------------------------------------ captions: ≤3 words, keyword colours
const DISPLAY: Record<string, string> = { thirty: "30", fifty: "50", "fifty-million-dollar": "$50 MILLION", nineteen: "19", million: "MILLION" };
const COLOR: Record<string, string> = {
  leo: YELLOW, "leo's": YELLOW, kevin: YELLOW, brad: RED, "brad's": RED, grandpa: YELLOW,
  "30": YELLOW, days: YELLOW, fifty: GREEN, "50": GREEN, million: GREEN, dollars: GREEN, "$50 million": GREEN, cent: GREEN, company: GREEN,
  room: BLUE, "2021": BLUE, energy: BLUE, drinks: BLUE, "19": BLUE, hours: BLUE, bird: YELLOW, hair: BLUE, watch: YELLOW,
  fake: RED, failure: RED, catch: RED, permanent: RED, boss: GREEN, you: YELLOW, shower: BLUE, dentist: GREEN, human: RED, forever: RED, word: YELLOW,
};
type Chunk = { words: string[]; s: number; e: number };
const buildChunks = (): Chunk[] => {
  const ws: { w: string; s: number; e: number }[] = [];
  for (let i = 0; i < WORDS.length; i++) {
    const a = WORDS[i];
    if (a.w.toLowerCase() === "twenty" && WORDS[i + 1]?.w.toLowerCase().startsWith("twenty-one")) {
      ws.push({ w: "2021.", s: a.s, e: WORDS[i + 1].e });
      i++;
      continue;
    }
    ws.push({ w: a.w, s: a.s, e: a.e });
  }
  const out: Chunk[] = [];
  let cur: typeof ws = [];
  ws.forEach((w, i) => {
    cur.push(w);
    const next = ws[i + 1];
    const brk = cur.length >= 3 || /[,.?!:]$/.test(w.w) || !next || next.s - w.e > 0.25 || w.w.length > 12;
    if (brk) {
      out.push({ words: cur.map((c) => c.w), s: cur[0].s, e: cur[cur.length - 1].e });
      cur = [];
    }
  });
  return out;
};
const CHUNKS = buildChunks();

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const i = CHUNKS.findIndex((c, k) => t >= c.s && t < (CHUNKS[k + 1] ? Math.min(CHUNKS[k + 1].s, c.e + 0.6) : c.e + 0.8));
  if (i < 0) return null;
  const c = CHUNKS[i];
  const pop = interpolate(f - T(c.s), [0, 3], [0.86, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: CAP_Y, transform: `translateY(-50%) scale(${pop})`, display: "flex", justifyContent: "center", gap: 24, padding: "0 50px", flexWrap: "wrap" }}>
      {c.words.map((w, k) => {
        const key = w.toLowerCase().replace(/[^a-z0-9$'\- ]/g, "");
        const disp = (DISPLAY[key] ?? w.replace(/[.,?!]$/, (m) => (m === "?" ? "?" : ""))).toUpperCase();
        const col = COLOR[key] ?? COLOR[disp.toLowerCase()] ?? "#fff";
        return (
          <span key={k} style={{ fontFamily, fontSize: CAP_SIZE, color: col, WebkitTextStroke: `${CAP_STROKE}px ${INK}`, paintOrder: "stroke fill", textShadow: `0 7px 0 ${INK}`, lineHeight: 1.05, whiteSpace: "nowrap" } as React.CSSProperties}>
            {disp}
          </span>
        );
      })}
    </div>
  );
};

// ------------------------------------------------------------------ scene pieces
const Phone: React.FC<{ children: React.ReactNode; w?: number }> = ({ children, w = 360 }) => (
  <div style={{ width: w, height: w * 1.9, background: "#14141f", borderRadius: 50, border: `8px solid ${INK}`, padding: 16, boxShadow: `0 10px 0 ${INK}` }}>
    <div style={{ width: "100%", height: "100%", borderRadius: 36, overflow: "hidden", background: "linear-gradient(#7b3fe4,#e0459b)", display: "flex", flexDirection: "column", alignItems: "center", fontFamily, color: "#fff" }}>{children}</div>
  </div>
);

const CanStack: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const cans: [number, number][] = [];
  [4, 3, 2, 1].forEach((n, row) => {
    for (let i = 0; i < n; i++) cans.push([i * 92 + row * 46, -row * 120]);
  });
  return (
    <div style={{ position: "absolute", left: 640, top: 1180 }}>
      {cans.map(([x, y], i) => {
        const d = f - (at + i * 2);
        if (d < 0) return null;
        const drop = interpolate(d, [0, 6], [-300, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.bounce) });
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y + drop }}>
            <svg width="84" height="118" viewBox="0 0 84 118">
              <rect x="3" y="3" width="78" height="112" rx="12" fill="#2fbf5a" stroke={INK} strokeWidth="6" />
              <rect x="3" y="3" width="78" height="18" rx="8" fill="#cfcfcf" stroke={INK} strokeWidth="5" />
              <path d="M46 32 L26 66 L44 66 L34 98 L62 56 L44 56 L54 32 Z" fill={C.yellow} stroke={INK} strokeWidth="4" />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

const Coins: React.FC<{ at: number; from: [number, number]; to: [number, number]; n?: number }> = ({ at, from, to, n = 14 }) => {
  const f = useCurrentFrame();
  return (
    <>
      {[...Array(n)].map((_, i) => {
        const d = f - at - i * 2;
        if (d < 0 || d > 22) return null;
        const p = interpolate(d, [0, 18], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
        const x = from[0] + (to[0] - from[0]) * p + Math.sin(i * 2.1) * 60 * Math.sin(Math.PI * p);
        const y = from[1] + (to[1] - from[1]) * p - 260 * Math.sin(Math.PI * p);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, width: 70, height: 70, borderRadius: 35, background: C.gold, border: `6px solid ${INK}`, fontFamily, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center", color: "#8a5a00", transform: `scale(${1 - p * 0.4})` }}>$</div>
        );
      })}
    </>
  );
};

const Will: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const slide = interpolate(f - at, [0, 8], [500, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <div style={{ position: "absolute", left: 270, top: 760 + slide, width: 540, height: 640, background: "#fffbea", border: `8px solid ${INK}`, borderRadius: 10, transform: "rotate(-4deg)", padding: 40, fontFamily, boxShadow: `0 12px 0 ${INK}` }}>
      <div style={{ fontSize: 62, color: INK, textAlign: "center" }}>LAST WILL</div>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{ height: 14, background: "#cfc6a8", margin: "22px 0", width: `${90 - (i % 3) * 15}%`, borderRadius: 7 }} />
      ))}
      <div style={{ fontSize: 40, color: "#666" }}>– GRANDPA</div>
    </div>
  );
};

const MonthGrid: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const circle = interpolate(f - (at + 18), [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ width: 720, background: "#fff", border: `8px solid ${INK}`, borderRadius: 30, overflow: "hidden", fontFamily, boxShadow: `0 12px 0 ${INK}` }}>
      <div style={{ background: "#e23b3b", color: "#fff", fontSize: 70, textAlign: "center", borderBottom: `8px solid ${INK}` }}>30 DAYS</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 12, padding: 26 }}>
        {[...Array(30)].map((_, i) => (
          <div key={i} style={{ position: "relative", height: 86, border: `5px solid ${INK}`, borderRadius: 12, fontSize: 46, color: INK, display: "flex", alignItems: "center", justifyContent: "center", background: i === 0 ? YELLOW : "#f3f3f3" }}>
            {i + 1}
            {i === 29 && (
              <svg width="130" height="130" viewBox="0 0 130 130" style={{ position: "absolute", left: -27, top: -27 }}>
                <circle cx="65" cy="65" r="56" fill="none" stroke={RED} strokeWidth="9" strokeDasharray={352} strokeDashoffset={352 * (1 - circle)} />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const Controller: React.FC = () => (
  <svg width="420" height="260" viewBox="0 0 420 260">
    <path d="M70 60 Q210 20 350 60 Q420 80 410 190 Q400 250 340 230 L290 180 L130 180 L80 230 Q20 250 10 190 Q0 80 70 60 Z" fill="#2b2d3a" stroke={INK} strokeWidth="9" />
    <rect x="80" y="100" width="70" height="22" rx="6" fill="#ddd" />
    <rect x="104" y="76" width="22" height="70" rx="6" fill="#ddd" />
    <circle cx="300" cy="90" r="16" fill={GREEN} stroke={INK} strokeWidth="4" />
    <circle cx="335" cy="120" r="16" fill={RED} stroke={INK} strokeWidth="4" />
    <circle cx="265" cy="120" r="16" fill={BLUE} stroke={INK} strokeWidth="4" />
    <circle cx="300" cy="150" r="16" fill={YELLOW} stroke={INK} strokeWidth="4" />
  </svg>
);

// ------------------------------------------------------------------ scenes
const SceneBedroom: React.FC = () => {
  const f = useCurrentFrame();
  const birdPopAt = WF(5, "bird");
  const birdPop = interpolate(f, [birdPopAt, birdPopAt + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  const pose = f >= WF(4, "energy") && f < WF(4, "his") ? "drink" : f >= L(3) && f < WF(4, "energy") ? "scratch" : "stand";
  const eyes = f >= birdPopAt ? "wide" : "tired";
  return (
    <AbsoluteFill>
      <Camera
        keys={[
          [0, 2.2, 540, 830],
          [L(1) - 4, 2.2, 540, 830],
          [L(1) + 8, 1.05, 540, 880],
          [L(2) - 2, 1.05, 540, 880],
          [L(2) + 6, 1.35, 520, 1060],
          [L(4) - 2, 1.35, 520, 1060],
          [L(4) + 6, 1.05, 600, 880],
          [L(5) - 2, 1.05, 600, 880],
          [birdPopAt - 8, 2.3, 470, 720],
          [LE(5), 2.4, 470, 720],
        ]}
      >
        <Bedroom frame={f} />
        <div style={{ position: "absolute", left: 250, top: 700 }}>
          <Leo frame={f} height={900} pose={pose} eyes={eyes} bird={f >= birdPopAt ? "out" : "hidden"} birdPop={birdPop} birdLook={f > birdPopAt + 20 ? -1 : 0} birdFlap={f >= birdPopAt && f < birdPopAt + 14} />
        </div>
        {f >= WF(4, "energy") && <CanStack at={WF(4, "energy")} />}
      </Camera>
      {/* overlays in screen space */}
      <Pop at={WF(1, "fifty")} x={540} y={640} until={L(2)}>
        <Tag text="$50,000,000" bg={GREEN} size={110} />
      </Pop>
      <Pop at={L(2) + 4} x={700} y={620} until={L(4)} rot={6}>
        <Tag text="LEO" bg="#ff5fa2" size={80} sub="AGE 22 · LVL 1" />
      </Pop>
      <Pop at={WF(3, "since")} x={300} y={820} until={L(4)} rot={-5}>
        <Tag text="LAST SEEN OUTSIDE: 2021" bg="#2b2d3a" fg={YELLOW} size={52} />
      </Pop>
      <Pop at={WF(4, "screen")} x={820} y={820} until={L(5)}>
        <Phone w={300}>
          <div style={{ fontSize: 40, marginTop: 70 }}>SCREEN TIME</div>
          <div style={{ fontSize: 120, color: YELLOW, WebkitTextStroke: `4px ${INK}`, paintOrder: "stroke fill" } as React.CSSProperties}>19H</div>
          <div style={{ fontSize: 34 }}>DAILY AVERAGE</div>
          <div style={{ width: "80%", height: 26, background: "#ffffff55", borderRadius: 13, marginTop: 30 }}>
            <div style={{ width: "97%", height: "100%", background: RED, borderRadius: 13 }} />
          </div>
        </Phone>
      </Pop>
      <Pop at={WF(5, "kevin")} x={760} y={560} until={L(6)} rot={8}>
        <Tag text="KEVIN" bg={C.crest} size={86} sub="ROOMMATE SINCE 2021" />
      </Pop>
    </AbsoluteFill>
  );
};

const SceneOffice: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera keys={[[L(6), 1.12, 540, 900], [L(7), 1.0, 540, 960]]}>
        <Office />
        <Will at={L(6) + 2} />
      </Camera>
      <Stamp at={WF(6, "fifty-million-dollar")} text="$50M COMPANY" x={540} y={1120} color="#1f9d3a" size={104} />
      {f >= WF(6, "company") && <Coins at={WF(6, "company")} from={[540, 1700]} to={[540, 1100]} n={10} />}
    </AbsoluteFill>
  );
};

const SceneBrad: React.FC = () => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [WF(7, "brad") - 4, WF(7, "brad") + 8], [700, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  const flexAt = L(8);
  const flex = interpolate(f, [flexAt, flexAt + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.6)) });
  return (
    <AbsoluteFill>
      <Camera
        keys={[
          [L(7), 1, 540, 960],
          [flexAt, 1, 540, 960],
          [flexAt + 10, 2.3, 590, 1060],
          [LE(8), 2.45, 595, 1080],
        ]}
      >
        <Mansion frame={f} />
        <div style={{ position: "absolute", left: 320 + enter, top: 690 }}>
          <Brad frame={f} height={980} flex={flex} />
        </div>
        {f >= WF(7, "every") && f < flexAt && <Coins at={WF(7, "every")} from={[150, 300]} to={[560, 1100]} n={16} />}
      </Camera>
      <Pop at={WF(7, "brad") + 4} x={780} y={620} until={flexAt} rot={-6}>
        <Tag text="BRAD" bg={RED} size={90} sub="OLDER BROTHER · 28" />
      </Pop>
      <Pop at={WF(8, "gold")} x={760} y={700} until={WF(8, "fake")}>
        <Tag text="100% REAL GOLD ✓" bg={YELLOW} fg={INK} size={60} />
      </Pop>
      <Stamp at={WF(8, "fake")} text="FAKE" x={560} y={1060} size={170} />
    </AbsoluteFill>
  );
};

const SceneVS: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (v: number) => interpolate(f, [L(9) + 6, L(9) + 20], [0, v], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <AbsoluteFill>
      <Split left="#2f5fd0" right="#d63a3a" />
      {(
        [
          ["LEO", 0, 2, "#2f5fd0"],
          ["BRAD", 540, 99, "#d63a3a"],
        ] as [string, number, number, string][]
      ).map(([n, x, v]) => (
        <div key={n} style={{ position: "absolute", left: x, width: 540, top: 470, textAlign: "center", fontFamily, color: "#fff" }}>
          <div style={{ fontSize: 84, WebkitTextStroke: `6px ${INK}`, paintOrder: "stroke fill" } as React.CSSProperties}>{n}</div>
          <div style={{ fontSize: 34, marginTop: 6 }}>CONFIDENCE</div>
          <div style={{ margin: "10px auto", width: 330, height: 34, background: "#00000055", border: `5px solid ${INK}`, borderRadius: 17, overflow: "hidden" }}>
            <div style={{ width: `${bar(v)}%`, height: "100%", background: n === "LEO" ? RED : GREEN }} />
          </div>
          <div style={{ fontSize: 46 }}>{Math.round(bar(v))}%</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 40, top: 860 }}>
        <Leo frame={f} height={700} pose="sad" eyes="tired" bird="peek" />
      </div>
      <div style={{ position: "absolute", left: 650, top: 820 }}>
        <Brad frame={f} height={740} flex={0.3} />
      </div>
      <Pop at={L(9) + 2} x={540} y={1150}>
        <div style={{ width: 150, height: 150, borderRadius: 75, background: YELLOW, border: `8px solid ${INK}`, fontFamily, fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center", color: INK }}>VS</div>
      </Pop>
      <Pop at={WF(9, "failure")} x={270} y={790} rot={-8}>
        <Tag text="FAILURE ↓" bg={RED} size={64} />
      </Pop>
    </AbsoluteFill>
  );
};

const SceneCatch: React.FC = () => {
  const f = useCurrentFrame();
  const gridAt = WF(11, "thirty");
  return (
    <AbsoluteFill>
      <Camera keys={[[L(10), 1.25, 770, 500], [L(11), 1.1, 700, 600], [gridAt, 1, 540, 960]]}>
        <Office />
      </Camera>
      <AbsoluteFill style={{ background: "rgba(10,10,30,0.55)", opacity: interpolate(f, [L(11), L(11) + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <Pop at={WF(10, "catch")} x={540} y={850} until={WF(11, "real")} rot={-4}>
        <Tag text="⚠ ONE CATCH" bg={RED} size={110} />
      </Pop>
      <Pop at={WF(11, "real")} x={540} y={850} until={gridAt}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
          <div style={{ textAlign: "center", fontFamily, color: "#fff", fontSize: 56 }}>
            <Leo frame={f} height={560} pose="sad" eyes="tired" bird="peek" />
            <div>NOW</div>
          </div>
          <div style={{ fontFamily, color: YELLOW, fontSize: 150, marginBottom: 260 }}>→</div>
          <div style={{ textAlign: "center", fontFamily, color: "#fff", fontSize: 56 }}>
            <div style={{ width: 258, height: 560, background: "#000", border: `8px solid ${INK}`, borderRadius: "130px 130px 20px 20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 260, color: YELLOW }}>?</div>
            <div>REAL BOSS</div>
          </div>
        </div>
      </Pop>
      <Pop at={gridAt} x={540} y={930}>
        <MonthGrid at={gridAt} />
      </Pop>
      <Pop at={gridAt + 22} x={760} y={1262} rot={-6}>
        <Tag text="BOSS-UP REVEAL" bg="#ff5fa2" size={56} />
      </Pop>
    </AbsoluteFill>
  );
};

const ScenePermanent: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera keys={[[L(12), 1.6, 520, 900]]} shakeAt={[WF(12, "permanent")]}>
        <Bedroom frame={f} />
        <div style={{ position: "absolute", left: 250, top: 700 }}>
          <Leo frame={f} height={900} pose="stand" eyes="sweat" bird="out" birdLook={1} />
        </div>
      </Camera>
      <AbsoluteFill style={{ background: "#ff000022" }} />
      <Stamp at={WF(12, "permanent")} text="PERMANENT" x={540} y={760} size={130} />
    </AbsoluteFill>
  );
};

const SceneControl: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Camera keys={[[L(13), 1.3, 470, 950], [LE(13), 2.0, 470, 1000]]}>
        <Bedroom frame={f} />
        <div style={{ position: "absolute", left: 250, top: 700 }}>
          <Leo frame={f} height={900} pose="stand" eyes="up" bird="out" birdLook={-1} />
        </div>
      </Camera>
      <Pop at={WF(13, "you")} x={540} y={720}>
        <div style={{ textAlign: "center" }}>
          <Controller />
          <Tag text="PLAYER: YOU" bg={YELLOW} fg={INK} size={64} />
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

const SceneChoice: React.FC = () => {
  const f = useCurrentFrame();
  const leftIn = interpolate(f, [L(14) - 2, L(14) + 8], [-540, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  const rightIn = interpolate(f, [L(15) - 4, L(15) + 6], [540, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeOut });
  return (
    <AbsoluteFill style={{ background: "#14141f" }}>
      <div style={{ position: "absolute", left: leftIn, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
        <ShowerBG />
        <div style={{ position: "absolute", left: 60, top: 900 }}>
          <Leo frame={f} height={620} eyes="wide" bird="out" birdFlap={f > WF(14, "kevin")} birdLook={1} />
        </div>
        <div style={{ position: "absolute", width: 540, top: 560, textAlign: "center", fontFamily, fontSize: 110, color: BLUE, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill" } as React.CSSProperties}>SHOWER</div>
      </div>
      <div style={{ position: "absolute", left: 540 + rightIn, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
        <DentistBG />
        <div style={{ position: "absolute", left: 90, top: 900 }}>
          <Leo frame={f} height={620} eyes="sweat" bird="out" birdLook={-1} />
        </div>
        <div style={{ position: "absolute", width: 540, top: 560, textAlign: "center", fontFamily, fontSize: 110, color: GREEN, WebkitTextStroke: `10px ${INK}`, paintOrder: "stroke fill" } as React.CSSProperties}>DENTIST</div>
      </div>
      <div style={{ position: "absolute", left: 532, top: 0, width: 16, height: 1920, background: INK }} />
      <Pop at={WF(14, "forever")} x={270} y={820} rot={-6}>
        <Tag text="KEVIN LEAVES?" bg={RED} size={50} />
      </Pop>
      <Pop at={WF(15, "human")} x={810} y={820} rot={6}>
        <Tag text="TALK TO A HUMAN?!" bg={RED} size={44} />
      </Pop>
    </AbsoluteFill>
  );
};

const SceneComment: React.FC = () => {
  const f = useCurrentFrame();
  const typed = "SHOWER or DENTIST?";
  const n = Math.floor(interpolate(f, [WF(16, "shower"), WF(16, "dentist") + 8], [0, typed.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <AbsoluteFill>
      <Split left="#2f6fd6" right="#1f9d6a" />
      <div style={{ position: "absolute", left: 340, top: 300 }}>
        <Kevin frame={f} size={400} look={Math.sin(f * 0.25) > 0 ? 1 : -1} />
      </div>
      <Pop at={L(16)} x={540} y={1000}>
        <div style={{ width: 900, background: "#fff", border: `8px solid ${INK}`, borderRadius: 40, padding: 36, fontFamily, boxShadow: `0 12px 0 ${INK}` }}>
          <div style={{ fontSize: 44, color: "#888" }}>ADD A COMMENT...</div>
          <div style={{ fontSize: 96, color: INK, minHeight: 120 }}>
            {typed.slice(0, n)}
            <span style={{ opacity: f % 20 < 10 ? 1 : 0 }}>|</span>
          </div>
        </div>
      </Pop>
      <Pop at={WF(16, "one")} x={540} y={720} rot={-3}>
        <Tag text="COMMENT ONE WORD" bg={YELLOW} fg={INK} size={64} />
      </Pop>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ sound design: one sound per visual event
const SFX: [number, string, number][] = [
  [0, "whoosh", 0.7],
  [L(1) - 4, "whoosh", 0.6],
  [WF(1, "fifty"), "cash", 0.8],
  [L(2) + 4, "pop", 0.8],
  [WF(3, "since"), "pop", 0.8],
  [WF(4, "energy"), "pop", 0.7],
  [WF(4, "screen"), "pop", 0.8],
  [WF(5, "bird") - 8, "whoosh", 0.6],
  [WF(5, "bird"), "boing", 0.9],
  [WF(5, "kevin"), "pop", 0.8],
  [L(6), "whoosh", 0.7],
  [WF(6, "fifty-million-dollar"), "stamp", 1],
  [WF(6, "company"), "cash", 0.7],
  [WF(7, "brad") - 4, "whoosh", 0.7],
  [WF(7, "brad") + 4, "pop", 0.8],
  [WF(7, "every"), "cash", 0.7],
  [L(8), "whoosh", 0.6],
  [WF(8, "gold"), "ding", 0.7],
  [WF(8, "fake"), "stamp", 1],
  [L(9), "whoosh", 0.7],
  [L(9) + 2, "pop", 0.8],
  [WF(9, "failure"), "pop", 0.8],
  [WF(10, "catch"), "stamp", 0.8],
  [WF(11, "real"), "pop", 0.8],
  [WF(11, "thirty"), "pop", 0.8],
  [WF(11, "company"), "ding", 0.7],
  [WF(12, "permanent"), "stamp", 1],
  [WF(13, "you"), "pop", 0.9],
  [L(14) - 2, "whoosh", 0.7],
  [L(15) - 4, "whoosh", 0.7],
  [WF(14, "forever"), "pop", 0.7],
  [WF(15, "human"), "pop", 0.7],
  [L(16), "pop", 0.9],
  [WF(16, "one"), "ding", 0.6],
];

export const LeoEp1: React.FC = () => {
  const f = useCurrentFrame();
  // scene switch points (hard cuts, like the reference)
  const scene =
    f < L(6) ? <SceneBedroom /> : f < L(7) ? <SceneOffice /> : f < L(9) ? <SceneBrad /> : f < L(10) ? <SceneVS /> : f < L(12) ? <SceneCatch /> : f < L(13) ? <ScenePermanent /> : f < L(14) - 2 ? <SceneControl /> : f < L(16) ? <SceneChoice /> : <SceneComment />;
  return (
    <AbsoluteFill style={{ background: "#14141f", overflow: "hidden" }}>
      {scene}
      <HUD />
      <MissionBanner from={L(2)} until={L(6)} />
      <OpeningCalendar />
      <Captions />
      <Audio src={staticFile("voice.wav")} />
      <Audio src={staticFile("sfx/music.wav")} volume={0.16} />
      {SFX.map(([at, name, vol], i) => (
        <Sequence key={i} from={Math.max(0, at)} durationInFrames={45}>
          <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol * 0.55} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
