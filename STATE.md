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
| T6 | Testing + traceability | ✅ 21/22 run (Lighthouse 94–98 perf, 100 a11y; Tab; Safari; 768 px fixed); ⏳ TC-22 user test, Firefox/phone re-check | docs/06-testing.md |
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
1. `git push origin main` (latest fix/docs commits); optionally tag v1.0.1 on 41f4139.
2. Live check after deploy: /kk at 768 px, phone, contact form (send one test message, then delete it from htdocs/private/messages.log).
3. Firefox check (TC-16); phone re-check if text alignment/fonts still look off (send a screenshot).
4. Manual user test with one other person → docs/06 §4 (TC-22).
5. Teacher checkpoint notes → docs/01 §10.
6. Read and personalize the reflection in docs/08 (it must be your own words for the demo).
7. Delete test messages in htdocs/private/messages.log via File Manager.
8. `sh tools/make-pdfs.sh` (01_Report.pdf still has the old docs/06), then send the e-mail with 01_Report.pdf, repo link, 03_AI_Evidence.pdf, 04_Demo.txt.

## Deferred improvements (from review)
R-09 persistent live region · R-10 aria-label strings/profile links in content · R-11 full language names on switcher · R-12 Education list semantics · pre-render static HTML per page.

## Environment notes
- iCloud + disk ~98% full: files in this project get offloaded/truncated (contact.php, .htaccess were cut once; builds hang). Build in a copy outside iCloud (rsync without node_modules/dist, `npm ci`, `npm run build`), never upload `site/dist/` from here (contains « 2» duplicates). Best: move the project out of ~/Documents.
- ~/Documents is iCloud-synced with "Optimize storage": files can be offloaded (dataless) → slow/short reads. Consider moving the project out of iCloud or right-click → "Keep Downloaded".
- Always use `git -C /Users/ajsanaolpan/Documents/tsis-soft …` — there is also a git repo at ~ (home).
