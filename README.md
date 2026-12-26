# Reaction Rift

A 45-second booth reaction game built for **Category 3 (Event Mini Game)** of the
Cloud9 x JetBrains: Sky's The Limit Hackathon 2026 on Devpost.

Fans in line at a Cloud9 booth get one quick run: hit every glowing rift ◆,
dodge the gray decoys ✕, grab gold stars ★ for bonus points. Faster hits and
longer streaks multiply the score, targets expire quicker and decoys multiply
as the clock runs down, and every run lands on a local leaderboard that works
fully offline — no Wi-Fi, accounts, or installs needed at the booth.

![Gameplay](assets/screenshot-gameplay.png)

## Play

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8081 --directory .
# then visit http://localhost:8081
```

- **Controls:** mouse, touch, or keyboard (`1`–`4`, `Q`–`R`, `A`–`F`, `Z`–`V`
  map to the 4×4 grid). No tutorial needed.
- **Loop:** enter a name → 45-second run → score screen with hits, accuracy,
  average reaction time, best streak and rank → leaderboard → one-tap
  "Next player" reset for the next fan in line.
- **Booth-ready:** leaderboard persists in `localStorage` (top 10, staff can
  clear it), the timer pauses when the tab is hidden, sound can be muted,
  and the game has zero external assets or network calls, so it runs reliably
  all day on a booth laptop or tablet.

## Scoring

| Event | Points |
|---|---|
| Rift hit ◆ | 20 + speed bonus (≤250 ms: +20, ≤400 ms: +12, ≤600 ms: +6) |
| Gold star ★ (every 8th hit) | 50 + speed bonus |
| Streak multiplier | ×1, +1 every 5 streak, capped ×5 |
| Decoy ✕ | −30 and streak reset |
| Target expires / empty cell | streak reset |

Ranks: First Rift → Warming Up → Sharp → Pro Reflexes → Rift Master.

## Built with JetBrains tools

This project was developed and verified with **IntelliJ IDEA 2026.3.2**
(build IU-263.9005.84):

- The project is an IDEA project (`.idea/` + `reaction-rift.iml` are committed
  as supporting evidence, as the hackathon rules encourage).
- All source files were formatted with the IDEA command-line formatter
  (`bin/format.sh`).
- IDEA's headless code inspections (`idea.sh inspect`, Default profile) were
  run over the whole project; the report is in
  [`docs/jetbrains-inspection.txt`](docs/jetbrains-inspection.txt) and the
  actionable findings were fixed (remaining notes are style suggestions and
  unresolved-Node-reference warnings in the test file, which uses Node's
  built-in test runner).

## Tests

```bash
node --test game.test.js   # 6 tests, no dependencies
```

The pure scoring/difficulty/leaderboard logic in `game.js` is unit-tested;
the full loop (start → play → score screen → leaderboard → next-player reset)
was also exercised end-to-end in a real Chromium browser via
[`demo/capture_demo.mjs`](demo/capture_demo.mjs), which produced the
screenshots in `assets/` and the demo video
[`assets/reaction-rift-demo.mp4`](assets/reaction-rift-demo.mp4) (53.8 s).

## Project layout

```
index.html            game page
styles.css            booth-friendly dark UI
game.js               game logic + DOM UI (no dependencies)
game.test.js          Node unit tests
demo/capture_demo.mjs automated real-browser demo capture
demo/captions.srt     demo video captions
assets/               screenshots + demo video
docs/                 JetBrains inspection report
.idea/                IntelliJ IDEA project configuration
```

## Originality

Original name, artwork, and presentation. No Riot Games content, trademarks,
or third-party assets are used. GRID data is optional for Category 3 and is
not used.

## License

MIT — see [LICENSE](LICENSE).
