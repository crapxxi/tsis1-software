# TSIS #01 — Progress State (resume from here)

Deadline: **2026-12-06 23:59:59** · Submit to **kibo.kz.contact.01@gmail.com** (NOT z.aldamuratov@kbtu.kz, not even CC)
Subject: `Software Engineering - TSIS #01 - Turugeldiyev Alikhan`

## Status (last updated 2026-12-04)

| # | Task | Status | Where |
|---|---|---|---|
| T1 | Requirements + Agile plan | ✅ — fill checkpoint log §10 after each teacher checkpoint | docs/01-requirements.md |
| T2 | Content, privacy, ethics | ✅ | docs/02-content-privacy.md |
| T3 | Design + UML | ✅ | docs/03-design.md, docs/diagrams/ |
| T4 | Vibe-coded implementation | ✅ Bolt.new (hit monthly free limit) → finished in Claude Code | site/, docs/04-bolt-initial-prompt.md |
| T5 | Three languages | ✅ kk/ru/en reviewed; name = «Алихан Туругельдиев» | site/src/content/ |
| T6 | Testing + traceability | ✅ 22/22 run (Lighthouse 94–98 perf, 100 a11y; Tab; Safari Mac + iPhone; 768 px fixed; user test A. A. 2026-12-04); only Firefox not checked (TC-16 ⚠️) | docs/06-testing.md |
| T7 | AI evidence + agentic review | ✅ 6 exchanges, 12 review findings (5 accepted, 2 corrected, 1 rejected) | docs/07-ai-evidence.md |
| T8 | Deploy + reflection | ✅ live, tag v1.0.0 | docs/08-launch.md |

## Live
- https://alikhan-turugeldiyev.freehosting.dev/ (InfinityFree account if0_43593196, htdocs = site/dist)
- Release tag **v1.0.0** = commit dd68cdd · bundle assets/index-BOfmi1XX.js (superseded)
- Redeployed 2026-12-04 from commit 41f4139: bundle assets/index-CTEN-LPs.js (header breakpoint md→lg, KK «студенті», robots.txt). Host serves index.html with 30-day Cache-Control → hard refresh / incognito to see changes
- Bolt project: https://bolt.new/~/sb1-liixp9dy (free monthly tokens used up)

## Submission package (submission/)
- 01_Report.pdf ✅ (regenerate after editing docs: `sh tools/make-pdfs.sh`)
- 02 repository link → https://github.com/crapxxi/tsis1-software — pushed (v1.0.0); latest commits 41f4139, ed3b17f — ⏳ push if not yet; check TAs can open it
- 03_AI_Evidence.pdf ✅
- 04_Demo.txt ✅

## Remaining — student only
Done 2026-12-04: live check (768 px, phone, contact form), messages.log deleted, TC-22 user test, checkpoint log (no formal checkpoints), reflection rewritten.
1. `git push origin main` after the final commit (optionally tag v1.0.1).
2. Optional: Firefox check (TC-16).
3. Open the final PDFs, skim them (01_Report.pdf, 03_AI_Evidence.pdf), then send the e-mail to kibo.kz.contact.01@gmail.com — subject `Software Engineering - TSIS #01 - Turugeldiyev Alikhan`, attach 01_Report.pdf, 03_AI_Evidence.pdf, 04_Demo.txt, include the repo link. Not to z.aldamuratov@kbtu.kz.

## Deferred improvements (from review)
R-09 persistent live region · R-10 aria-label strings/profile links in content · R-11 full language names on switcher · R-12 Education list semantics · pre-render static HTML per page.

## Environment notes
- iCloud + disk ~98% full: files in this project get offloaded/truncated (contact.php, .htaccess were cut once; builds hang). Build in a copy outside iCloud (rsync without node_modules/dist, `npm ci`, `npm run build`), never upload `site/dist/` from here (contains « 2» duplicates). Best: move the project out of ~/Documents.
- ~/Documents is iCloud-synced with "Optimize storage": files can be offloaded (dataless) → slow/short reads. Consider moving the project out of iCloud or right-click → "Keep Downloaded".
- Always use `git -C /Users/ajsanaolpan/Documents/tsis-soft …` — there is also a git repo at ~ (home).
