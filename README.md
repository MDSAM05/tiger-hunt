# 🐅 Tiger Hunt

A tiny tiger game in a single HTML file — built for phones and for 30-second reels.

**Play:** open `index.html` (or the GitHub Pages link). No install, no build, no dependencies.

| File | What it is |
|---|---|
| `index.html` | **Tiger Hunt** — 20-second one-tap game. Tigers pop out of bushes; tap them, chain combos to x9, golden tigers are worth 3×. |
| `tactical.html` | **Operation Tiger: Pursuit** — a slower tactical map: you're the tiger, police patrol with A\* pathfinding, line-of-sight detection, four levels. |
| `reel.html` | **30-second reel** — a self-playing 9:16 promo of the tap game, built to be screen-recorded for Instagram. `?t=12.5` freezes on a frame. |

## Play

**Tiger Hunt (mobile-first)**

- Tap the tiger before it slips back into the bushes.
- Each catch raises the multiplier (max x9). A miss or an escape resets it.
- Golden tiger = 3× points and +1.2s on the clock.
- 20 seconds. Best score is saved locally.

**Operation Tiger: Pursuit**

- WASD / arrows to move, `Shift` sprint, `C` conceal, click to set a waypoint.
- Reach one of the green exits. Police patrol routes, sweep sectors, chase, then search your last known position.
- Dense forest hides you and blocks their line of sight.

## Run it

```bash
git clone https://github.com/MDSAM05/tiger-hunt.git
cd tiger-hunt
# open index.html in a browser — that's it
```

Or serve it:

```bash
python3 -m http.server 8000
```

## Make the reel

1. Open `reel.html` in Chrome, F12 → device toolbar → 390 × 844.
2. Click **▶ PLAY** (sound needs one tap).
3. Record the viewport, export 1080 × 1920 at 60 fps.

`Space` pauses, `R` restarts, `G` toggles safe-area guides, `M` mutes.

## Tech

Vanilla HTML/CSS/JS, Canvas for the tactical map, DOM + CSS for the tap game and the reel. Emoji are used as sprites so there are no image assets to load. Audio is generated with the Web Audio API.

## License

MIT — see [LICENSE](LICENSE).
