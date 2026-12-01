import React from "react";

// Flat cartoon look: thick dark outlines, flat fills, one soft shadow tone.
export const INK = "#1c1b26";
const SW = 7; // outline width in art units

export const C = {
  skinPale: "#f3d2b6",
  skinPaleShade: "#e2b596",
  hair: "#5b3a20",
  hairShade: "#462b16",
  hoodie: "#5d6170",
  hoodieShade: "#4a4d5a",
  jeans: "#4b6a9b",
  jeansShade: "#3d5781",
  shoe: "#e9e6df",
  canary: "#ffd23f",
  canaryShade: "#f2b705",
  crest: "#ff7a1a",
  tan: "#d79d6a",
  tanShade: "#bf8352",
  blond: "#f3cd57",
  polo: "#f7f7f2",
  chino: "#c7ad84",
  gold: "#f6c33b",
  yellow: "#fcd73b",
  green: "#4cd04c",
  red: "#e8453c",
};

// ---------------------------------------------------------------- Kevin the canary
export const Kevin: React.FC<{ frame: number; size?: number; look?: number; flap?: boolean }> = ({ frame, size = 160, look = 0, flap = false }) => {
  const wing = flap ? Math.sin(frame * 1.6) * 25 : Math.sin(frame * 0.15) * 4;
  const blink = frame % 95 < 4;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      {/* crest */}
      <path d="M95 38 C90 10 110 5 112 30 C118 8 136 14 122 42 Z" fill={C.crest} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* tail */}
      <path d="M150 128 L190 118 L182 150 Z" fill={C.canaryShade} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {/* body */}
      <ellipse cx="105" cy="110" rx="62" ry="66" fill={C.canary} stroke={INK} strokeWidth={SW} />
      {/* wing */}
      <g transform={`rotate(${-wing} 135 110)`}>
        <path d="M120 100 C160 95 170 140 130 150 C115 140 112 115 120 100 Z" fill={C.canaryShade} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      </g>
      {/* eye */}
      <g transform={`translate(${look * 8} 0)`}>
        {blink ? (
          <path d="M70 92 Q82 98 94 92" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        ) : (
          <>
            <circle cx="82" cy="92" r="15" fill="#fff" stroke={INK} strokeWidth={5} />
            <circle cx={84 + look * 4} cy="94" r="8" fill={INK} />
            <circle cx={87 + look * 4} cy="90" r="3" fill="#fff" />
          </>
        )}
      </g>
      {/* beak */}
      <path d="M48 104 L22 114 L50 122 Z" fill={C.crest} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {/* blush */}
      <ellipse cx="72" cy="122" rx="10" ry="6" fill="#ff9e7a" opacity="0.7" />
    </svg>
  );
};

// ---------------------------------------------------------------- Leo
export type LeoPose = "stand" | "scratch" | "drink" | "sad" | "point";
export const Leo: React.FC<{
  frame: number;
  height?: number;
  pose?: LeoPose;
  eyes?: "tired" | "up" | "wide" | "sweat";
  bird?: "hidden" | "peek" | "out";
  birdLook?: number;
  birdFlap?: boolean;
  birdPop?: number; // 0..1 pop progress
}> = ({ frame, height = 900, pose = "stand", eyes = "tired", bird = "peek", birdLook = 0, birdFlap = false, birdPop = 1 }) => {
  const breathe = 1 + Math.sin(frame * 0.12) * 0.012;
  const blink = frame % 110 < 4;
  const w = (height * 460) / 1000;
  const armL = pose === "scratch" ? -150 : pose === "point" ? -70 : pose === "sad" ? 8 : 12;
  const armR = pose === "drink" ? 125 : pose === "sad" ? -8 : -12;
  return (
    <svg width={w} height={height} viewBox="0 0 460 1000" style={{ overflow: "visible" }}>
      {/* shadow */}
      <ellipse cx="230" cy="985" rx="150" ry="18" fill="#000" opacity="0.22" />
      {/* legs */}
      <rect x="160" y="700" width="62" height="250" rx="14" fill={C.jeans} stroke={INK} strokeWidth={SW} />
      <rect x="238" y="700" width="62" height="250" rx="14" fill={C.jeans} stroke={INK} strokeWidth={SW} />
      <rect x="226" y="700" width="10" height="200" fill={C.jeansShade} />
      {/* shoes */}
      <path d="M140 945 Q140 915 175 915 L222 915 L224 975 L140 975 Z" fill={C.shoe} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M320 945 Q320 915 285 915 L238 915 L236 975 L320 975 Z" fill={C.shoe} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={`translate(230 700) scale(1 ${breathe}) translate(-230 -700)`}>
        {/* back arm (right side of image = Leo's left) */}
        <g transform={`rotate(${armR} 330 470)`}>
          <rect x="305" y="455" width="62" height="250" rx="30" fill={C.hoodie} stroke={INK} strokeWidth={SW} />
          <circle cx="336" cy="712" r="32" fill={C.skinPale} stroke={INK} strokeWidth={SW} />
          {pose === "drink" && (
            <g transform="translate(300 600) rotate(-125 36 60)">
              <rect x="0" y="0" width="72" height="130" rx="10" fill="#2fbf5a" stroke={INK} strokeWidth={SW} />
              <rect x="0" y="0" width="72" height="20" rx="6" fill="#c8c8c8" stroke={INK} strokeWidth={5} />
              <path d="M40 40 L22 75 L40 75 L30 108 L56 66 L40 66 L50 40 Z" fill={C.yellow} stroke={INK} strokeWidth={4} />
            </g>
          )}
        </g>
        {/* hoodie body */}
        <path d="M120 470 Q120 420 175 410 L285 410 Q340 420 340 470 L345 740 Q230 760 115 740 Z" fill={C.hoodie} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M160 620 L300 620 L290 700 L170 700 Z" fill={C.hoodieShade} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {/* stains + strings */}
        <ellipse cx="270" cy="520" rx="16" ry="10" fill="#8a6a3c" opacity="0.7" />
        <circle cx="185" cy="560" r="8" fill="#c0563f" opacity="0.6" />
        <line x1="205" y1="425" x2="200" y2="510" stroke="#e8e8e8" strokeWidth={6} strokeLinecap="round" />
        <line x1="255" y1="425" x2="260" y2="510" stroke="#e8e8e8" strokeWidth={6} strokeLinecap="round" />
        <circle cx="200" cy="514" r="7" fill="#e8e8e8" stroke={INK} strokeWidth={3} />
        <circle cx="260" cy="514" r="7" fill="#e8e8e8" stroke={INK} strokeWidth={3} />
        {/* front arm */}
        <g transform={`rotate(${armL} 130 470)`}>
          <rect x="93" y="455" width="62" height="250" rx="30" fill={C.hoodie} stroke={INK} strokeWidth={SW} />
          <circle cx="124" cy="712" r="32" fill={C.skinPale} stroke={INK} strokeWidth={SW} />
        </g>
        {/* neck + head */}
        <rect x="205" y="370" width="50" height="50" fill={C.skinPaleShade} stroke={INK} strokeWidth={SW} />
        <ellipse cx="230" cy="290" rx="118" ry="128" fill={C.skinPale} stroke={INK} strokeWidth={SW} />
        <ellipse cx="112" cy="300" rx="20" ry="30" fill={C.skinPale} stroke={INK} strokeWidth={SW} />
        <ellipse cx="348" cy="300" rx="20" ry="30" fill={C.skinPale} stroke={INK} strokeWidth={SW} />
        {/* stubble */}
        {[...Array(18)].map((_, i) => (
          <circle key={i} cx={170 + (i % 6) * 24 + ((i * 7) % 5)} cy={360 + Math.floor(i / 6) * 13} r="3" fill="#7a6450" opacity="0.7" />
        ))}
        {/* eyes */}
        {(() => {
          const lookY = eyes === "up" ? -6 : 0;
          const r = eyes === "wide" ? 26 : 22;
          return [182, 278].map((x) => (
            <g key={x}>
              {/* eye bags */}
              <path d={`M${x - 30} ${318} Q${x} ${338} ${x + 30} ${318}`} stroke="#9b7bb0" strokeWidth={6} fill="none" strokeLinecap="round" />
              {blink ? (
                <path d={`M${x - 22} 292 Q${x} 300 ${x + 22} 292`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx={x} cy={292} rx={r} ry={r} fill="#fff" stroke={INK} strokeWidth={6} />
                  <circle cx={x + 2} cy={295 + lookY} r={10} fill={INK} />
                  <circle cx={x + 6} cy={290 + lookY} r={3.5} fill="#fff" />
                  {eyes === "tired" && <path d={`M${x - r - 2} ${286} L${x + r + 2} ${286} L${x + r + 2} ${268} L${x - r - 2} ${268} Z`} fill={C.skinPale} stroke="none" />}
                  {eyes === "tired" && <line x1={x - r} y1={286} x2={x + r} y2={286} stroke={INK} strokeWidth={6} strokeLinecap="round" />}
                </>
              )}
            </g>
          ));
        })()}
        {/* mouth */}
        {eyes === "wide" || eyes === "sweat" ? (
          <ellipse cx="230" cy="366" rx="16" ry="20" fill="#7a2a2a" stroke={INK} strokeWidth={6} />
        ) : eyes === "up" ? (
          <path d="M205 362 Q230 372 255 362" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        ) : (
          <path d="M208 368 Q230 358 252 368" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        {eyes === "sweat" && <path d="M340 240 Q352 262 340 272 Q328 262 340 240 Z" fill="#7fd0ff" stroke={INK} strokeWidth={4} />}
        {/* bird sits in the nest (behind front hair) */}
        {bird !== "hidden" && (
          <g transform={`translate(${150} ${bird === "out" ? 20 - 70 * birdPop : 70 + (1 - birdPop) * 60})`}>
            <Kevin frame={frame} size={170} look={birdLook} flap={birdFlap} />
          </g>
        )}
        {/* hair nest: big scruffy cloud with twigs */}
        <path
          d="M95 270 C60 200 95 120 150 125 C160 70 230 55 260 95 C300 60 370 90 360 150 C410 170 405 250 368 275 C360 230 330 215 310 225 C300 190 260 205 255 215 C235 180 200 200 190 215 C170 195 130 205 125 240 C110 235 100 250 95 270 Z"
          fill={C.hair}
          stroke={INK}
          strokeWidth={SW}
          strokeLinejoin="round"
        />
        <path d="M150 160 C190 150 220 165 240 150 M260 140 C290 130 320 150 340 165" stroke={C.hairShade} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M120 150 L80 130 M345 120 L380 95 M300 105 L318 78" stroke="#8b5e34" strokeWidth={7} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- Brad
export const Brad: React.FC<{ frame: number; height?: number; flex?: number }> = ({ frame, height = 980, flex = 0 }) => {
  const breathe = 1 + Math.sin(frame * 0.1) * 0.01;
  const w = (height * 460) / 1000;
  const arm = -10 - flex * 90;
  return (
    <svg width={w} height={height} viewBox="0 0 460 1000" style={{ overflow: "visible" }}>
      <ellipse cx="230" cy="985" rx="150" ry="18" fill="#000" opacity="0.22" />
      <rect x="160" y="690" width="64" height="260" rx="12" fill={C.chino} stroke={INK} strokeWidth={SW} />
      <rect x="236" y="690" width="64" height="260" rx="12" fill={C.chino} stroke={INK} strokeWidth={SW} />
      <path d="M140 945 Q140 918 175 918 L224 918 L224 975 L140 975 Z" fill="#6b3d1f" stroke={INK} strokeWidth={SW} />
      <path d="M320 945 Q320 918 285 918 L236 918 L236 975 L320 975 Z" fill="#6b3d1f" stroke={INK} strokeWidth={SW} />
      <g transform={`translate(230 700) scale(1 ${breathe}) translate(-230 -700)`}>
        {/* left arm (static, hand in pocket) */}
        <rect x="300" y="440" width="64" height="230" rx="30" fill={C.tan} stroke={INK} strokeWidth={SW} />
        <path d="M296 440 Q340 420 370 470 L370 520 L300 520 Z" fill={C.polo} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {/* torso: tight polo */}
        <path d="M110 460 Q120 410 175 400 L285 400 Q340 410 350 460 L330 720 Q230 735 130 720 Z" fill={C.polo} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M200 400 L230 450 L260 400" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M175 470 Q230 495 285 470" stroke="#d9d9d0" strokeWidth={6} fill="none" />
        <rect x="140" y="690" width="180" height="22" fill="#3b2a1a" stroke={INK} strokeWidth={5} />
        <rect x="212" y="686" width="36" height="30" rx="4" fill={C.gold} stroke={INK} strokeWidth={4} />
        {/* flexing arm with watch */}
        <g transform={`rotate(${arm} 130 460)`}>
          <rect x="96" y="440" width="64" height="240" rx="30" fill={C.tan} stroke={INK} strokeWidth={SW} />
          <path d="M92 440 Q120 420 164 450 L164 520 L94 520 Z" fill={C.polo} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <rect x="88" y="600" width="80" height="44" rx="10" fill={C.gold} stroke={INK} strokeWidth={6} />
          <circle cx="128" cy="622" r="15" fill="#fff8d6" stroke={INK} strokeWidth={4} />
          <circle cx="128" cy="690" r="33" fill={C.tan} stroke={INK} strokeWidth={SW} />
        </g>
        {/* head */}
        <rect x="203" y="345" width="54" height="62" fill={C.tanShade} stroke={INK} strokeWidth={SW} />
        <path d="M120 250 Q120 140 230 140 Q340 140 340 250 L335 320 Q320 390 230 395 Q140 390 125 320 Z" fill={C.tan} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        {/* slick blond hair */}
        <path d="M112 245 Q105 120 230 105 Q350 105 352 220 Q330 175 280 170 Q300 150 250 145 Q200 160 150 190 Q125 210 112 245 Z" fill={C.blond} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M170 150 Q230 125 300 150" stroke="#fff3b0" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* brows (one raised) */}
        <path d="M160 238 Q185 222 210 236" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M252 230 Q277 212 302 226" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* half-closed smug eyes */}
        {[185, 277].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={270} rx={20} ry={14} fill="#fff" stroke={INK} strokeWidth={6} />
            <circle cx={x + 3} cy={272} r={8} fill="#2e6fb5" />
            <path d={`M${x - 22} 266 L${x + 22} 266`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}
        {/* smirk with veneers */}
        <path d="M185 330 Q240 360 285 318" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M188 332 Q240 348 282 322" stroke="#e6e6e6" strokeWidth={3} fill="none" />
        {/* sparkle */}
        <g opacity={0.5 + 0.5 * Math.sin(frame * 0.3)} transform="translate(300 330)">
          <path d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" fill="#fff" stroke={INK} strokeWidth={3} />
        </g>
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- backgrounds (1080x1920)
const Stripes: React.FC<{ color: string; dark: string; y2?: number }> = ({ color, dark, y2 = 1250 }) => (
  <>
    <rect width="1080" height={y2} fill={color} />
    {[...Array(18)].map((_, i) => (
      <rect key={i} x={i * 64} y="0" width="32" height={y2} fill={dark} opacity="0.35" />
    ))}
  </>
);

export const Bedroom: React.FC<{ frame: number; glow?: boolean }> = ({ frame, glow = true }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <Stripes color="#3b3f8f" dark="#2f3274" />
    {/* blackout curtains over window */}
    <rect x="560" y="330" width="380" height="330" fill="#1d1d3a" stroke={INK} strokeWidth={SW} />
    <path d="M545 320 L760 320 L740 690 L560 690 Z" fill="#4a2b5e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <path d="M955 320 L740 320 L760 690 L940 690 Z" fill="#4a2b5e" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <rect x="530" y="300" width="440" height="26" rx="10" fill="#8b5e34" stroke={INK} strokeWidth={SW} />
    {/* poster */}
    <rect x="90" y="420" width="190" height="250" fill="#e8453c" stroke={INK} strokeWidth={SW} />
    <path d="M185 470 L230 600 L140 600 Z" fill="#fcd73b" stroke={INK} strokeWidth={6} />
    {/* floor */}
    <rect y="1250" width="1080" height="670" fill="#6b4a2f" />
    {[...Array(7)].map((_, i) => (
      <line key={i} x1="0" y1={1300 + i * 90} x2="1080" y2={1300 + i * 90} stroke="#5a3d25" strokeWidth="6" />
    ))}
    <line x1="0" y1="1250" x2="1080" y2="1250" stroke={INK} strokeWidth={SW} />
    {/* desk + monitor */}
    <rect x="720" y="980" width="330" height="26" fill="#8b5e34" stroke={INK} strokeWidth={SW} />
    <rect x="740" y="1006" width="22" height="250" fill="#6b4425" stroke={INK} strokeWidth={6} />
    <rect x="1008" y="1006" width="22" height="250" fill="#6b4425" stroke={INK} strokeWidth={6} />
    <rect x="770" y="790" width="250" height="160" rx="10" fill={glow ? "#4da3ff" : "#22305c"} stroke={INK} strokeWidth={SW} />
    <rect x="880" y="950" width="30" height="32" fill="#333" stroke={INK} strokeWidth={5} />
    {glow && <ellipse cx="895" cy="870" rx="300" ry="220" fill="#4da3ff" opacity={0.12 + 0.04 * Math.sin(frame * 0.5)} />}
    {/* can pyramid on desk */}
    {[0, 1, 2, 3].map((row) =>
      [...Array(4 - row)].map((_, i) => (
        <g key={`${row}-${i}`} transform={`translate(${760 + i * 40 + row * 20} ${930 - row * 52 - 50})`}>
          <rect width="34" height="50" rx="5" fill="#2fbf5a" stroke={INK} strokeWidth={4} />
          <path d="M18 12 L11 26 L18 26 L14 40 L25 22 L18 22 L22 12 Z" fill={C.yellow} />
        </g>
      ))
    )}
    {/* beanbag */}
    <path d="M60 1290 Q40 1150 170 1130 Q320 1120 330 1260 Q330 1330 190 1335 Q70 1335 60 1290 Z" fill="#7b4fb0" stroke={INK} strokeWidth={SW} />
    {/* floor trash */}
    <rect x="110" y="1500" width="170" height="26" rx="6" fill="#d9b27a" stroke={INK} strokeWidth={5} />
    <text x="195" y="1520" textAnchor="middle" fontFamily="Anton" fontSize="20" fill="#b5442f">PIZZA</text>
    <g transform="translate(860 1480) rotate(70)">
      <rect width="34" height="60" rx="6" fill="#2fbf5a" stroke={INK} strokeWidth={4} />
    </g>
    <g transform="translate(600 1620) rotate(-30)">
      <rect width="34" height="60" rx="6" fill="#2fbf5a" stroke={INK} strokeWidth={4} />
    </g>
    <ellipse cx="420" cy="1700" rx="60" ry="18" fill="#cfcfcf" stroke={INK} strokeWidth={5} />
  </svg>
);

export const Office: React.FC = () => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <rect width="1080" height="1920" fill="#e9d6b0" />
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={i * 130} y="0" width="8" height="1150" fill="#d8c193" />
    ))}
    <rect y="1050" width="1080" height="120" fill="#7a4b2a" stroke={INK} strokeWidth={SW} />
    {/* bookshelf */}
    <rect x="70" y="300" width="300" height="600" fill="#6b3f22" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x="70" y={490 + r * 190} width="300" height="16" fill="#4e2d17" />
        {[...Array(7)].map((_, i) => (
          <rect key={i} x={90 + i * 38} y={330 + r * 190 + (i % 2) * 14} width="30" height={150 - (i % 2) * 14} fill={["#b5442f", "#2e6fb5", "#3c9a5f", "#d9a63a"][(i + r) % 4]} stroke={INK} strokeWidth={4} />
        ))}
      </g>
    ))}
    {/* grandpa portrait */}
    <rect x="600" y="280" width="340" height="420" fill="#c99a3b" stroke={INK} strokeWidth={SW} />
    <rect x="630" y="310" width="280" height="360" fill="#5a7f8f" stroke={INK} strokeWidth={5} />
    <path d="M680 670 Q680 560 770 550 Q860 560 860 670 Z" fill="#2b2b3a" stroke={INK} strokeWidth={5} />
    <path d="M745 560 L770 600 L795 560" fill="#fff" stroke={INK} strokeWidth={4} />
    <circle cx="770" cy="470" r="80" fill="#f1cfae" stroke={INK} strokeWidth={6} />
    <path d="M690 450 Q700 380 770 385 Q840 380 850 450 Q830 420 770 425 Q710 420 690 450 Z" fill="#fff" stroke={INK} strokeWidth={5} />
    <path d="M720 520 Q770 560 820 520 Q800 570 770 572 Q740 570 720 520 Z" fill="#fff" stroke={INK} strokeWidth={4} />
    <circle cx="742" cy="470" r="20" fill="none" stroke={INK} strokeWidth={5} />
    <circle cx="798" cy="470" r="20" fill="none" stroke={INK} strokeWidth={5} />
    <line x1="762" y1="470" x2="778" y2="470" stroke={INK} strokeWidth={5} />
    <rect x="700" y="700" width="140" height="34" fill={C.gold} stroke={INK} strokeWidth={4} />
    <text x="770" y="725" textAnchor="middle" fontFamily="Anton" fontSize="24" fill={INK}>GRANDPA</text>
    {/* floor */}
    <rect y="1170" width="1080" height="750" fill="#8f5d38" />
  </svg>
);

export const Mansion: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5ec2ff" />
        <stop offset="1" stopColor="#bfe8ff" />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#sky)" />
    <g transform={`translate(${(frame * 0.6) % 1300 - 200} 0)`}>
      <path d="M100 300 Q130 250 180 280 Q220 240 260 290 Q300 290 290 320 L110 320 Q80 320 100 300 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    </g>
    {/* modern mansion */}
    <rect x="60" y="560" width="960" height="700" fill="#f4f1ea" stroke={INK} strokeWidth={SW} />
    <rect x="40" y="520" width="1000" height="50" fill="#d8d2c4" stroke={INK} strokeWidth={SW} />
    <rect x="560" y="360" width="460" height="180" fill="#f4f1ea" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={110 + i * 220} y="640" width="170" height="300" fill="#8fd3ff" stroke={INK} strokeWidth={6} />
    ))}
    {[0, 1].map((i) => (
      <rect key={i} x={600 + i * 200} y="400" width="170" height="110" fill="#8fd3ff" stroke={INK} strokeWidth={6} />
    ))}
    <rect x="460" y="1000" width="160" height="260" fill="#6b4425" stroke={INK} strokeWidth={SW} />
    <circle cx="590" cy="1130" r="10" fill={C.gold} stroke={INK} strokeWidth={3} />
    {/* palms */}
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i ? 980 : 40} 760)`}>
        <rect x="-14" y="0" width="28" height="520" fill="#a8743f" stroke={INK} strokeWidth={6} />
        {[-60, -20, 20, 60, 100].map((a) => (
          <path key={a} d="M0 0 Q90 -30 160 30 Q90 0 0 10 Z" fill="#3c9a5f" stroke={INK} strokeWidth={5} transform={`rotate(${a + (i ? 180 : 0)})`} />
        ))}
      </g>
    ))}
    {/* lawn + driveway */}
    <rect y="1260" width="1080" height="660" fill="#7ccf5a" />
    <line x1="0" y1="1260" x2="1080" y2="1260" stroke={INK} strokeWidth={SW} />
    <path d="M430 1260 L650 1260 L780 1920 L300 1920 Z" fill="#cfcac0" />
  </svg>
);

export const Split: React.FC<{ left: string; right: string; diag?: boolean }> = ({ left, right }) => (
  <svg width="1080" height="1920" viewBox="0 0 1080 1920">
    <rect width="540" height="1920" fill={left} />
    <rect x="540" width="540" height="1920" fill={right} />
    {[...Array(9)].map((_, i) => (
      <rect key={i} x={i * 64} y="0" width="32" height="1920" fill="#000" opacity="0.08" />
    ))}
    {[...Array(9)].map((_, i) => (
      <rect key={`r${i}`} x={540 + i * 64} y="0" width="32" height="1920" fill="#000" opacity="0.08" />
    ))}
    <rect x="532" y="0" width="16" height="1920" fill={INK} />
  </svg>
);

export const ShowerBG: React.FC = () => (
  <svg width="540" height="1920" viewBox="0 0 540 1920">
    <rect width="540" height="1920" fill="#bfe6f2" />
    {[...Array(9)].map((_, c) =>
      [...Array(20)].map((_, r) => <rect key={`${c}-${r}`} x={c * 64} y={r * 64} width="64" height="64" fill="none" stroke="#8cc4d6" strokeWidth="4" />)
    )}
    <rect x="240" y="420" width="16" height="200" fill="#9aa3ad" stroke={INK} strokeWidth={5} />
    <path d="M190 620 L310 620 L290 660 L210 660 Z" fill="#c9d1d9" stroke={INK} strokeWidth={6} />
    {[...Array(12)].map((_, i) => (
      <line key={i} x1={215 + i * 7} y1={670} x2={180 + i * 15} y2={1100} stroke="#4da3ff" strokeWidth={5} strokeDasharray="30 25" opacity="0.8" />
    ))}
    <rect y="1250" width="540" height="670" fill="#e8f4f8" />
    <line x1="0" y1="1250" x2="540" y2="1250" stroke={INK} strokeWidth={SW} />
  </svg>
);

export const DentistBG: React.FC = () => (
  <svg width="540" height="1920" viewBox="0 0 540 1920">
    <rect width="540" height="1920" fill="#d8f3ea" />
    <rect y="1250" width="540" height="670" fill="#9fd9c6" />
    <line x1="0" y1="1250" x2="540" y2="1250" stroke={INK} strokeWidth={SW} />
    {/* lamp arm */}
    <path d="M520 300 L330 420" stroke="#9aa3ad" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx="320" cy="440" rx="70" ry="40" fill="#fff6c8" stroke={INK} strokeWidth={6} />
    {/* chair */}
    <path d="M120 1000 L380 1000 Q430 1000 440 940 L470 700 Q480 650 430 650 L400 660 L380 900 L150 900 Q100 900 110 950 Z" fill="#2ab3a0" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    <rect x="230" y="1000" width="40" height="250" fill="#9aa3ad" stroke={INK} strokeWidth={6} />
    {/* tooth sign */}
    <path d="M60 300 Q60 240 110 245 Q130 250 140 260 Q150 250 170 245 Q220 240 220 300 Q215 360 190 420 Q180 440 170 400 Q160 370 140 370 Q120 370 110 400 Q100 440 90 420 Q65 360 60 300 Z" fill="#fff" stroke={INK} strokeWidth={6} />
    {/* drill */}
    <g transform="translate(90 700) rotate(-20)">
      <rect width="120" height="22" rx="10" fill="#c9d1d9" stroke={INK} strokeWidth={5} />
      <rect x="120" y="7" width="40" height="8" fill="#888" stroke={INK} strokeWidth={3} />
    </g>
  </svg>
);
