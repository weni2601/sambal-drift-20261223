# 🌶 SAMBAL DRIFT — 12 sirkuit · 96 tikungan · 24 item · 16 pembalap · 8 kart · 4 mode

[![make.fun competition](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![make.fun rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/weni2601/sambal-drift-20261223/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![make.fun reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/weni2601/sambal-drift-20261223/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

**Twist — DRIFT = ISI SAMBAL, PENUH = TURBO API!** Every drift fills your
sambal meter; at 100% your kart bursts into flame turbo. Race 7 AI rivals
over 3 laps, grab item boxes (Cabai Turbo, Roket Sate, Pisang Licin...),
watch position and lap HUD, and cross the chequered finish first.

## Depth (implemented, counted from `game/src/data-tracks.js`)
- **12 sirkuit** Nusantara, each own palette, seed-shaped ribbon, 8 corners
- **96 tikungan**, **48 landmark**, **24 item** in item boxes
- **16 pembalap** (8 on grid), **8 kart**, **6 cuaca**, **4 mode**
- Drift-sambal turbo, off-track slowdown, AI steering, lap/position HUD

## Controls
Arrows/WASD drive · SHIFT drift · E use item · A atlas · ENTER race

## Measured autopilot
Headless autopilot drives the same engine through public inputs only,
finishing 3 laps on tested tracks/seeds. Counts verified by script,
all JS `node --check`, no network calls in `game/`.

Open `game/index.html` offline, or run `node main.ts` for the dossier.
MIT licensed — see `LICENSE`.
