# T7 · AI Workflow, Evidence and Agentic Review

## Tools used

| Tool | Model (when visible) | Role |
|---|---|---|
| **Bolt.new** (free plan) — vibe-coding platform | not shown in UI | Generated the first version of the site from the initial prompt |
| **Claude Code** (CLI) with Claude in Chrome | Claude Opus 5.5 (`claude-opus-5-5`) | Planning, docs, finishing the code after Bolt's limit, testing in the browser, debugging, deployment |
| Claude Code review sub-agent | Claude Opus 5.5 (general-purpose agent) | Independent code review against requirements, security, accessibility, maintainability |

**Context engineering.** No vague prompts were used. Every generation prompt included the requirements (FR/NFR IDs), the content inventory (facts only from the student and the student's public GitHub), the architecture decisions (DD-01…DD-04), the repository map (`AGENTS.md`) and explicit constraints (free hosting, no invented facts, no personal data).

## AI-use record (summary)

| # | Date | Tool | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|---|
| E1 | 2026-12-02 | Claude Code | Planning | Read the TSIS PDF and do the whole assignment | Requirements baseline, backlog, risks, design, UML, test plan | Personal facts unknown → asked the student instead of inventing | Student supplied facts; subjects list confirmed by student | Student review; PDF checklist |
| E2 | 2026-12-02 | Bolt.new | Implementation | Exact prompt in `docs/04-bolt-initial-prompt.md` | Content files (kk/ru/en), components, 7 pages | Stopped by monthly free token limit; build broken; name misspelt; 2 invented claims | Exported zip, finished locally (E3–E5) | Build, manual translation review |
| E3 | 2026-12-02 | Claude Code | Debugging | Build fails after import | Fix for missing `contentByLang` + router/Contact/PHP | — | commit ac18cbf | `tsc`, `eslint`, `vite build` clean |
| E4 | 2026-12-02 | Claude Code | Refactoring | Remove 6 react-refresh lint warnings; separate concerns | `languages.ts` / `context.ts` / `hooks.ts` / `LangProvider.tsx` | — | commit ac18cbf | lint 0 problems |
| E5 | 2026-12-02 | Claude Code + Chrome | Testing | Run TC-02/05/09/11/12/13 in the browser on local + live site | Test scripts and results | D-01 (false success), D-02 (mobile switcher), D-03 (term) | commits d458cf4, d27dab7, a84770f | Re-ran tests ✅ |
| E6 | 2026-12-02 | Claude Code sub-agent | Review | Review code against FR/NFR, security, a11y, maintainability | Findings list (§E6) | see §E6 | see §E6 | Each finding verified by reading the code |

---

## E1 · Planning (Claude Code, Opus 5.5)

**Exact prompt (student):**
> in the downloads we have lesson#14 - Software engineering - TSIS #01.pdf read it and do everything that it needs deploy it in InfinityFree this site using claude in browser and vibe code with bolt.new if tokens are not enough just print it to me and save the state to continue after day.

**Response (condensed to the decisions; full transcript in the Claude Code session):**
- Read all 55 slides; listed the 8 assessed tasks, 4 submission files, deadline 2026-12-06.
- Wrote `docs/01-requirements.md` *before any code*: 11 FR, 9 NFR, 7 user stories, 13 Given/When/Then ACs, risks R-01…R-06, prioritized backlog, 2 iterations.
- Refused to invent personal content: "The site has to be truthful … so I won't invent anything" and asked for name, major, school, subjects, projects, hobbies, plans, contact links.
- Created `STATE.md` so work could resume if Bolt tokens ran out.

**Follow-up prompt (student):**
> logged in infinity free; name is Alikhan Turugeldiyev; KBTU faculty is School of infomration technology and engineering; information systems, 3 year student. Previous high school is #13 school gymnasium in Almaty, i don't get about completed subjects you can just mind it, https://github.com/crapxxi you can see from this my projects, hobby is a music literature math chess and so on, to get a good profession and work maybe in foreign countries, My plan is to understand physics and code programs that solves physics problems, no photo …

**Response (key points):** pulled projects only from public READMEs (DIUM, learning-backend, learning-ai, kodta.me, go); verified each link (`curl` → 200; LinkedIn 999 bot-block); classified every detail public/private/omitted (student ID private, personal email omitted); proposed a subjects list **marked for confirmation**; wrote T2/T3 docs and the Bolt prompt.

**Student evaluation:** Accepted. The decision not to publish email/ID and to ask for confirmation of the subjects list was correct (student confirmed "all is correct and my name exact as russia").

---

## E2 · Implementation (Bolt.new)

**Exact prompt:** see `docs/04-bolt-initial-prompt.md` (6.5 KB; requirements, routes, i18n contract, design, full English content, PHP and .htaccess spec).

**Complete Bolt response (chat transcript as shown in Bolt):**
> I'll build this trilingual static site. Let me first look at the existing project files. *(8 actions taken)*
> The project is a blank Vite starter. I'll build the full trilingual site now: content files for three languages, pages, components, the contact PHP handler, and hosting config files. First a quick check of the TypeScript path alias setup. *(read_file)*
> The project is a bare Vite starter. I'll build the full site now — starting with dependencies and the content layer (typed interface plus three language files), then components, pages, the PHP handler, and Apache config. *(5 actions taken)*
> Now the language plumbing — hook, context, and switcher. *(2 actions taken)*
> The context file has leftover clutter — rewriting it cleanly. *(3 actions taken)*
> Now the header, language switcher, footer, and shared UI components. *(2 actions taken)*
> Let me make the switcher self-contained with real navigation, and update the header accordingly. *(5 actions taken)*
> Now the seven pages plus the localized 404. *(7 actions taken)*
> **[✗ Streaming failed before any output: You've hit the free plan's token limit for this month.]**
> Version 1 at Dec 02 4:24 PM — "Build trilingual static site structure"

**First usable output:** exported unmodified as commit `16c7329` (also `evidence/bolt-first-output-v1.zip`).

**Evaluation:**
| Accepted | Corrected | Rejected |
|---|---|---|
| Typed `Content` interface + 3 content files; Header with accessible hamburger (aria-expanded, Escape); `Reveal` animation respecting `prefers-reduced-motion`; card/timeline pages | Kazakh name «Әлихан Тұрүгелдиев» → «Алихан Туругельдиев»; Russian «Тургельдиев» → «Туругельдиев»; Kazakh grammar (студентымін→студентімін, дамымқым→дамығым, ашқымын→дайынмын, бекенчмарк→бенчмарк, графиктер→графтар); Home had an empty `<h1>` plus a second `<h1>` | Invented claims "It was here that my interest in mathematics and programming began" and "Every project below started as a question I wanted to answer" — removed in all 3 languages (false claims, T2 risk) |

---

## E3 · Debugging (Claude Code)

**Prompt (agent context):** imported Bolt export, ran `npm ci && npm run typecheck && npm run lint && npm run build`.

**Output (error):**
```
src/lang/LangContext.tsx(11,10): error TS2305: Module '"@/content/languages"' has no exported member 'contentByLang'.
```
**Diagnosis & fix:** Bolt was cut off before writing the export; `languages.ts` only had `LANGS`/`isLang`. Added `contentByLang = { kk, ru, en }`, wired `App.tsx` (still Bolt's "Start prompting…" placeholder) to React Router, added the missing Contact page, `contact.php`, `.htaccess`.
**Verification:** `tsc` 0 errors, `eslint` 0 problems, `vite build` ✓ (235 KB JS / 75.8 KB gzip).

---

## E4 · Refactoring (Claude Code)

**Problem:** `eslint` reported 6 × `react-refresh/only-export-components` in `LangContext.tsx` (component, context, hooks and helpers in one file).
**Change:** split into `content/languages.ts` (data + `detectInitialLang`), `lang/context.ts`, `lang/hooks.ts` (`useLang`, `useContent`), `lang/LangProvider.tsx` (component only). `detectInitialLang` now wraps `localStorage` in try/catch (private mode). Removed unused `langToPath`/`pathToLang` and an unused `i` variable.
**Verification:** lint 0 problems; TC-02/TC-03 re-run ✅.

---

## E5 · Testing (Claude Code driving Chrome)

**Prompt (agent):** run the T6 test cases on `localhost:4173` and on the live HTTPS site.

**Representative script and complete output (TC-12, live site):**
```js
post(JSON.stringify({name:'Test',email:'bad@',…}))            // 400 {"ok":false,"error":"invalid_email"}
post(JSON.stringify({…website:'spam'}))                       // 400 {"ok":false,"error":"rejected"}
post(JSON.stringify({…message:'x'.repeat(11000)}))            // 413 {"ok":false,"error":"payload_too_large"}
post('name=x','application/x-www-form-urlencoded')            // 415 {"ok":false,"error":"unsupported_media_type"}
fetch('/contact.php')                                         // 405 {"ok":false,"error":"method_not_allowed"}
valid ×5 → 200 {"ok":true}; 6th → 429 {"ok":false,"error":"rate_limited"}
/private/messages.log → 403 Forbidden
```
**Defects found by AI-run tests:** D-01 (success shown for non-JSON 200), D-02 (mobile switcher hidden vs wireframe), D-03 (RU term). All fixed and re-tested — see `docs/06-testing.md §3`.
**Evaluation:** The AI test harness found a real bug (D-01) that a happy-path manual click-through would miss. One AI claim was **rejected after checking**: headless-Chrome 375 px screenshots looked clipped, but measuring in a real 375 px iframe showed no overflow — the clipping was a headless minimum-window artefact, so those screenshots were deleted rather than reported as a defect.

---

## E6 · Agentic code review

**Exact prompt to the review agent (Claude Code general-purpose sub-agent, Opus 5.5):**
> You are a senior reviewer. Review the code in site/ (Vite + React + TS SPA plus site/public/contact.php and site/public/.htaccess, deployed to InfinityFree Apache/PHP shared hosting) against the requirements in docs/01-requirements.md (FR-01..FR-11, NFR-01..NFR-09, AC-01..AC-13) and the design in docs/03-design.md. Read AGENTS.md first. Review four areas: (1) requirements conformance, (2) security (contact.php input handling, rate limiting, storage, .htaccess, XSS, headers), (3) accessibility (WCAG 2.1 AA …), (4) maintainability … Do NOT modify any files. … Output a numbered list of at most 12 findings, most important first. For each: ID, area, file:line, the problem, a concrete suggested fix, and severity. … Finish with one line stating overall verdict.

**Agent verdict (verbatim):** "The site largely meets the requirements and has no high-severity issues. Fix R-01 to R-07 (headers, localized server errors, the unguarded storage call, the 404 routing, focus management and PHP type checks) before the CP-04 quality checkpoint."

**Complete findings and my decisions** (each verified by reading the cited lines, then re-tested on the live site, commit `2830d9f`):

| ID | Area | Agent finding (summary) | Decision | Reason / evidence |
|---|---|---|---|---|
| R-01 | Security | No CSP, HSTS or Permissions-Policy in `.htaccess` | **Corrected** | Added all three, but the agent's `HSTS … env=HTTPS` would never fire: TLS is terminated by InfinityFree's proxy, so `HTTPS` is unset in Apache. Sent HSTS unconditionally (http is redirected anyway). Live check: `strict-transport-security: max-age=31536000`, CSP present, page still renders. |
| R-02 | FR-09 | Server error codes ignored; rate-limited user not told to wait | **Accepted** | `invalid_*` now mapped to field errors, 429 → new localized `rateLimited` message (kk/ru/en). |
| R-03 | FR-03 bug | `localStorage.setItem` without try/catch in LanguageSwitcher can throw and block navigation | **Accepted** | Verified line 15; removed (LangProvider already persists inside try/catch). |
| R-04 | FR-11 | `/projects` dropped to Home; `/foo` showed Home not 404; agent also wanted a real HTTP 404 | **Corrected** | Fixed path handling (`/projects` → `/kk/projects`, `/foo` → localized 404; verified live). The HTTP-404 part is not possible for an SPA on static hosting without server-side routing; documented as a limitation. |
| R-05 | WCAG 2.4.3 | No scroll/focus reset on route change; `#privacy` link didn't scroll; `<main>` not focusable | **Accepted** | Layout effect: scroll top + focus `<main tabIndex=-1>`, or scroll to hash. Verified: `scrollY=0 focus=main`, privacy section in view. |
| R-06 | WCAG 2.1.1 | Escape closes menu but focus lost; icons not aria-hidden | **Accepted** | Focus returns to the menu button; icons `aria-hidden`. |
| R-07 | Security | Non-string JSON fields cast to "Array" + PHP warning may leak path | **Accepted** | Type check + `display_errors=0`. Live: `{"name":["x","y"]}` → `400 invalid_name`. |
| R-08 | Privacy | Fixed salt makes IP hashes brute-forceable; no size cap / 90-day enforcement | **Rejected** | Hashes are kept only for the 1-hour rate-limit window and live in a web-denied folder; adding a server secret file adds secret-management risk on a free host for little gain. 90-day deletion is a manual task for the student (docs/06 §6). Recorded as residual risk. |
| R-09 | WCAG 4.1.3 | Live regions mounted with content; no required indication | Partly accepted | `aria-required` added; persistent live region deferred to the next iteration. |
| R-10 | Maintainability | Hard-coded "Main"/"Mobile" aria-labels, duplicated profile URLs, unused `langNames`/`NavLink` type | Deferred | Valid, low severity; listed as next refactoring. |
| R-11 | A11y | Language buttons read as "K K"; no `lang` attribute | Deferred | Low severity; next iteration. |
| R-12 | Semantics | `aria-label` on `<p>`; `role=list` structure in Education | Partly accepted | Removed the `aria-label` on `<p>`; list restructure deferred. |

**Summary required by the brief:** ≥ 3 accepted (R-02, R-03, R-05, R-06, R-07), ≥ 1 corrected (R-01, R-04), ≥ 1 rejected (R-08) — each with reason and live-site evidence.
