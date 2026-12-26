# JetBrains Tooling Note (honest status)

What was actually used on this project, and what was not:

- **IntelliJ IDEA 2026.3.2 (build IU-263.9005.84)** — used for real:
  the project was opened as an IDEA project (`.idea/` committed), all source
  files were formatted with the IDEA command-line formatter, and IDEA's
  headless inspections (Default profile) were run over the whole project.
  The inspection report is in `docs/jetbrains-inspection.txt`; actionable
  findings were fixed.
- **JetBrains Air / AI Coding Agent Junie** — NOT used yet. No JetBrains
  account session or hackathon trial codes were available in the build
  environment, so no AI-workflow claim is made here.

Therefore this file does **not** claim the "Best AI-Powered Workflow Story"
bonus prize as-is. If Junie or Air is genuinely used on this repo later
(e.g. after claiming the hackathon's JetBrains codes), replace this note
with that story: tool + version, what it generated/refactored/debugged with
commit links, and what failed and how it was fixed.
