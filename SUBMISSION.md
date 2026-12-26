# Devpost submission text — Reaction Rift (Category 3)

Paste-ready. Fill the three URLs after PLAN.md steps 2–4.

- **Project name:** Reaction Rift
- **Tagline:** A 45-second booth reaction game: hit the rifts, dodge the
  decoys, top the offline leaderboard.
- **Category:** Category 3 (Event Mini Game)
- **Code repository:** TODO public GitHub URL
- **Working demo:** TODO public demo URL (GitHub Pages)
- **Demo video:** TODO public YouTube URL (< 3 min)
- **Images:** assets/screenshot-home.png, assets/screenshot-gameplay.png,
  assets/screenshot-result.png, assets/screenshot-reset-leaderboard.png

## Inspiration
Booth lines move fast, so the game had to teach itself in one glance and
finish before the next fan steps up. Reaction speed is also a real esports
skill, so a reaction drill fits a Cloud9 booth better than a generic
mini-game: fans literally test the reflexes pros train.

## What it does
Reaction Rift is a 45-second reaction game on a 4×4 grid. Hit every glowing
rift ◆, avoid gray decoys ✕ (−30 points, streak reset), and grab gold stars
★ for bonus points. Faster hits earn speed bonuses, streaks build a ×1–×5
multiplier, targets expire faster and decoys multiply as the clock runs
down. The score screen shows hits, accuracy, average reaction time in
milliseconds, best streak and a rank (First Rift → Rift Master). Scores are
saved to a top-10 leaderboard stored locally in the browser, so it works at
an offline booth with no Wi-Fi, and a one-tap "Next player" reset keeps the
line moving. Mouse, touch and keyboard are all supported.

## How we built it
Vanilla HTML/CSS/JavaScript with zero dependencies and zero external assets,
so it runs reliably all day on any booth laptop or tablet and can be hosted
as a static page. The scoring, difficulty ramp and leaderboard logic are
pure functions covered by Node unit tests (`node --test game.test.js`, 6/6
passing), and the full loop was exercised end-to-end in a real Chromium
browser.

## JetBrains tools used (tooling explanation)
**IntelliJ IDEA 2026.3.2** was used to develop and verify the project: the
repo is an IDEA project (`.idea/` committed as supporting evidence), all
source files were formatted with the IDEA command-line formatter, and IDEA's
headless code inspections (Default profile) were run over the whole project
— the report is committed at `docs/jetbrains-inspection.txt` and actionable
findings were fixed.

## Methodology
The category asks for a complete playable loop that is fast, intuitive and
booth-ready. We designed backwards from the booth: a sub-3-minute session
(45 s), one-glance rules, shape-and-color coding (◆/★/✕) so it works for
color-blind players, difficulty that ramps inside a single run so first-time
players succeed early and still get challenged, reaction-time feedback that
makes scores comparable between fans, and an offline local leaderboard plus
clean reset to drive repeat play and keep the queue moving.

## Challenges
Balancing scoring so reaction speed matters more than luck (speed bonuses +
streak multiplier), making decoys threatening without feeling unfair
(penalty plus streak reset, count ramps 1→4), and keeping booth operation
foolproof (timer pauses when the tab is hidden, leaderboard survives
reloads, staff can clear it, sound is mutable).

## What's next
A second-monitor leaderboard view for the booth, difficulty presets for
kids vs. pros, and a head-to-head two-player mode on split keyboards.

## Built with
JavaScript, HTML, CSS, IntelliJ IDEA (JetBrains), Node.js (tests)
