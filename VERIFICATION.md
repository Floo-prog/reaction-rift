# VERIFICATION — Cloud9 x JetBrains: Sky's The Limit Hackathon 2026

Verified 2026-12-26 WIB against official Devpost pages (fetched that day):
- Rules: https://cloud9.devpost.com/rules
- Overview: https://cloud9.devpost.com/
- Submission Specifics: https://cloud9.devpost.com/details/submission-specifics

Note: this Cloud9 is Cloud9 Esports, Inc. with JetBrains — NOT AWS Cloud9.
Rules §2 Sponsor: "Cloud9 Esports, Inc., 2720 Neilson Way, #5697, Santa
Monica, California, 90409"; Administrator: Devpost, Inc.

## Facts (official rules wording, paraphrased only where noted)

- **Free:** "NO PURCHASE OR PAYMENT NECESSARY TO ENTER OR WIN." (rules header)
- **Deadline:** Registration & Submission Period Nov 17, 2026 11:00 PT –
  **Jan 12, 2027 11:00 PT** (§1) = **Wed Jan 13, 2027 02:00 WIB**
  (converted with `date`: 2027-01-12 11:00 PST → 2027-01-13 02:00 WIB).
  Initial claim "13 Jan 2027 02:00 WIB" CONFIRMED.
- Judging Jan 27 – Feb 3, 2027 PT; winners on/around Feb 8, 2027 12:00 PT (§1).
- **Eligibility (§3):** individuals at least the age of majority where they
  reside; teams; organizations. NOT open to residents of Brazil, Quebec,
  Russia, Crimea, Cuba, Iran, North Korea / OFAC-comprehensively-sanctioned
  countries, promotion-entity staff/families/judges. **Indonesia is not named
  as excluded.** Floo is 19 (per task brief); age of majority in Indonesia is
  18 — the rules themselves only say "age of majority where they reside", so
  the 18 figure is general knowledge, not from the rules text.
- **Category 3 (Event Mini Game):** "Use a JetBrains tool (Rider recommended)
  to build a mini game playable at a Cloud9 booth or event." (§4)
  Submission Specifics: session ideally under 3 minutes, intuitive controls
  (aim-trainer/reaction game given as example), booth-ready clean reset,
  local offline leaderboard is "a massive plus", judges look for a complete
  playable loop (start → play → clear ending/score screen).
- **Prizes (§8):** Best of each category $6,000 cash + $100 Cloud9 Store gift
  card + 1-year JetBrains All Products Pack + GRID Premium Media Package +
  GDC ticket + GDC trip (flight+hotel, 1 person). Runner-up each category
  $2,000 + gift card + All Products Pack. Bonus Best AI-Powered Workflow
  Story $1,000 + gift card + All Products Pack. Total cash $25,000.
  One category prize + up to one bonus per project.
- **Required JetBrains use (§4):** build/significantly update a working
  project using at least one JetBrains tool (IDE such as IntelliJ IDEA,
  PyCharm, WebStorm, Rider, DataGrip; JetBrains Air; or Junie). Text
  description must demonstrate use of the required technology. Committing
  `.idea`/`.junie`/`.air` is encouraged as supporting evidence.
  Registrants get 1 All Products Pack code + 1 AI Ultimate code while
  supplies last (overview: trial codes by email within 5 business days).
- **Submission requirements (§4):**
  - Public code repo on GitHub/GitLab/Bitbucket with all source, assets, run
    instructions; open-source license file visible in repo About section.
  - Text description + methodology write-up.
  - Working demo link (website) or judge-accessible build.
  - Demo video < 3 minutes, **publicly visible on YouTube** (only platform
    named), showing the project functioning on its target device, no
    third-party trademarks/copyrighted music without permission.
  - English, or English translation of all materials.
  - Project free for judges until judging ends (Feb 3, 2027 PT).
  - Original names/artwork/assets; Riot-inspired games must not recreate
    Riot content. GRID data optional for Category 3.
- **Payout/KYC (§8):** prize subject to identity/qualification verification
  and post-competition prize affidavits; Required Forms due within 10
  business days; monetary prize mailed or sent electronically to bank
  account after forms; delivered within 60 days of completed forms.
  Non-US winners may need form W-8BEN; winners pay their own fees/taxes.
  GDC trip: winner must confirm attendance and obtain own US visa; if unable
  to attend, GDC prizes are forfeited but remaining prizes may still be
  received. The rules do NOT mention KTP upload or face-scan KYC.
  Exact bank/payout rails beyond "mailed or sent electronically to bank
  account": Insufficient data / I cannot verify this information.

## Build status (2026-12-26 WIB)

- Reaction Rift upgraded from 60s prototype to full Category 3 loop:
  45s session, name entry, streak multiplier, gold bonus, decoys 1→4,
  shrinking target lifetime, reaction-time tracking, score screen
  (hits/accuracy/avg ms/best streak/rank), offline localStorage top-10
  leaderboard, next-player reset, keyboard/mouse/touch, mute, pause when tab
  hidden. Original name/art, no external assets.
- Tests: `node --test game.test.js` → 6/6 pass.
- Real-browser end-to-end run (Chromium via Puppeteer, automated player on
  the real UI): 90 hits, 98% accuracy, avg reaction 486 ms, leaderboard #1,
  reset verified. Screenshots + 53.8s captioned demo video in `assets/`.
- JetBrains use (genuine): IntelliJ IDEA 2026.3.2 downloaded from JetBrains,
  project opened as IDEA project, all sources formatted with IDEA formatter,
  headless inspections run (report in `docs/jetbrains-inspection.txt`),
  actionable finding fixed. IDEA GUI itself could not launch in this VM
  (missing libXtst), so no GUI editing claim is made. Junie/Air NOT used;
  bonus prize NOT claimed (see AI_SHOWCASE.md).
- NOT done (needs live browser / accounts): Devpost registration (Join
  Hackathon), public GitHub repo push (gh CLI not logged in here), public
  demo hosting, YouTube upload, Devpost submission. Nothing has been
  registered or submitted as of this verification.
