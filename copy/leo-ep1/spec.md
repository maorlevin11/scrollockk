# Copy spec — "Raise Leo" Ep. 1 in the style of the reference glow-up series

## Scope
- **Reference:** user's WhatsApp clip (720×1280, 30 fps, 102 s), a 2D cartoon "30-day glow-up" series. Analysed 0–40 s in detail (frame strip), whole video by overview sheet. Reference file stays private; analysis only.
- **Footage:** none. All visuals are original vector art drawn in code (Leo, Kevin the canary, Brad, Grandpa, bedroom, office, mansion, shower, dentist).
- **Words:** our own Leo script (17 lines), voiced with Gemini TTS (`gemini-3.8-flash-lite-tts`, voice `Zubenelgenubi`, chosen to match the reference narrator's delivery: pitch 167 vs 162 Hz, one take, sped up 1.067× to 175 wpm), word timings from Whisper aligned to the script.
- **Fidelity:** `grammar` (same moves, layouts, rhythm; timing follows our voice).
- **Output:** 1080×1920, 30 fps, ≈54.4 s.

## Measured style (reference px → output px, ×1.5)
| Element | Measured | Used |
|---|---|---|
| Narration pace | 177 wpm (Whisper, 0–40 s), male, slangy | 175 wpm, Gemini `Zubenelgenubi` (casual storytime delivery, no voice cloning) |
| Caption | Heavy condensed sans (Anton-class), white + 1 coloured keyword, black stroke + drop shadow, rows 889–954 of 1280 → centre 0.72 H, cap height ≈ 65 px | Anton 132 px, centre y 1382, stroke 12 px, shadow 7 px |
| Caption chunk | 1–3 words, hard switch every ≈ 22 frames (0.73 s), stays until next | ≤ 3 words, break on punctuation/pause, hard switch + 3-frame 0.86→1 pop |
| Keyword colours | yellow `#fcd73b` names, red bad things, orange/blue objects | yellow names, red bad, green money, blue objects |
| HUD | Dark rounded boxes top-left (y ≈ 137–220 ref): DAY 1/30 (yellow), GLOW-UP 0% (green); 3rd box appears later (PARTY IN 30 DAYS) | DAY 1/30, BOSS-UP 0%, 3rd box INHERIT IN 30 DAYS at "company is his" |
| Opening | Giant "30 DAYS" calendar on a close-up face, shrinks into HUD slot as camera pulls out (frames 0–37) | Same move, calendar → HUD slot, camera 2.2× → 1× |
| Mission banner | Yellow banner under HUD ("30 DAYS TO …") | "30 DAYS TO BECOME THE BOSS" |
| Stickers | Name tags, status labels, phone UIs pop in with overshoot; one SFX each | Spring pop-ins, one SFX per event (`pop`, `cash`, `stamp`, `ding`, `boing`, `whoosh`) |
| Layouts | Before/after split, VS split (blue / red) with stat bars, calendar with day circled, phone screens | VS (confidence 2% vs 99%), Now → ? Real Boss, 30-day grid with day 30 circled, screen-time phone, Shower | Dentist split |
| Art | Flat 2D, thick dark outlines, purple-blue striped bedroom wall, brown floor with trash | Same treatment, all-new drawings |
| Cuts | Hard cuts between locations; zoom-ins inside a location | Hard cuts per scene, eased camera zooms inside |

## Beat → word mapping (trigger = word)
calendar→HUD: line 1 start · $50,000,000 tag: "fifty" · LEO tag: "Meet Leo" · LAST SEEN OUTSIDE: "since" · cans: "energy" · screen-time phone: "screen" · Kevin pops: "bird" · KEVIN tag: "Kevin" · will slides in: line 6 · $50M stamp: "fifty-million-dollar" · Brad slides in: "Brad" · coins to Brad: "every" · watch close-up: line 8 · FAKE stamp: "fake" · VS split: line 9 · FAILURE: "failure" · ONE CATCH: "catch" · Now→Boss: "real" · month grid: "thirty" · 3rd HUD box: "company" · PERMANENT + shake: "permanent" · controller/PLAYER: YOU: "you" · Shower/Dentist panels: line 14/15 · comment box: line 16.

## Deviations
- Story, characters, words and drawings are original; only the editing grammar is copied.
- No acne/pimples on Leo (the reference's look); Leo's markers are the hair-nest, Kevin, eye bags and stubble.
- Music is a simple synthesized loop (no licensed track), voice is Gemini TTS (re-voiced from the earlier Kokoro read).
- Narration pace matches the reference (175 vs 171–177 wpm), so the episode runs ≈54 s instead of under 50 s.
- **Check loop (compare.py, first 12 s, grammar mode), round 2:** cuts ✅, motion ✅ (DTW corr 0.85), longest hold ✅ (1.53 s vs 1.67 s).
  Not passed, accepted: rhythm 1.2 vs 0.9 graphic events/s (our first 12 s carries more story beats: $50M, Leo tag, 2021, cans, phone), timeline order ρ 0.35 (different story, different elements),
  framing (OpenCV face detector on cartoon faces is unreliable; by eye the wide shot now matches: character ≈ 0.40–0.89 of frame height, caption across the body).
