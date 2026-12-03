# T6 · Testing, Security and Quality

Result legend: ✅ pass · ⚠️ partly run · ❌ fail (defect logged) · ⏳ not yet run. Executed 2026-12-02 on release v1.0.0 and re-tested 2026-12-03/04 (Lighthouse, keyboard, browsers, 768 px, user test); fixes shipped as v1.0.1. Env: **L** = local build (`npm run preview`), **D** = deployed HTTPS site.

## 1. Test cases

| Test | Area | Steps | Expected | Env | Result |
|---|---|---|---|---|---|
| TC-01 | Navigation | From Home click each of the 7 nav items | Correct page, active item has `aria-current="page"` | L, D | ✅ 2026-12-02 D: all 8 routes × 3 langs render, 1×h1, active nav item |
| TC-02 | Language switch | On `/en/projects` click RU, then KK | URL becomes `/ru/projects`, `/kk/projects`; all text translated | L, D | ✅ L+D: /en/projects → /ru/projects → /kk/projects, all text translated |
| TC-03 | Language persistence | Choose KK, close tab, open `/` | Redirects to `/kk/` | L, D | ✅ L+D: choice saved in localStorage("lang"); `/` redirects to it |
| TC-04 | Default language | Clear storage, browser lang `ru-RU`, open `/` | Redirects to `/ru/` | L | ✅ D: first visit to http://…/ with a ru browser → /ru |
| TC-05 | `lang` + metadata | On each language check `<html lang>`, `<title>`, meta description | `kk`/`ru`/`en`; localized title & description | L, D | ✅ L+D: lang kk/ru/en, localized title + meta description on all 24 routes |
| TC-06 | Responsive 375 px | DevTools iPhone SE/12, all pages | No horizontal scroll, hamburger menu works, Escape closes | L, D | ✅ L: 320 px and 375 px iframes, 8 routes: scrollWidth = viewport, hamburger visible, Escape closes; after D-02 the KK/RU/EN switcher is in the mobile header |
| TC-07 | Responsive 768/1280/1920 | Resize | Grid 2/3 columns, no overlap | L | ⚠️ 1280 and 1440 px ✅ (screenshots); 768 px: ❌ first run (student, 2026-12-03) — horizontal scroll, see D-05; ✅ after fix in local build: 11 pages × kk/ru/en, no overflow at 768 and 1024 px (scrollWidth = clientWidth); needs redeploy to confirm live |
| TC-08 | Links | Run link checker on all routes ×3 langs | No 4xx/5xx; externals open in new tab with `noopener` | D | ✅ curl: dium.kz, kodta.me, t.me, 4 GitHub links = 200; LinkedIn = 999 (bot block, opens in a browser); all external links have target=_blank rel=noopener noreferrer |
| TC-09 | Form — empty/invalid | Submit empty form; invalid email; message of 5 chars | Localized inline errors, `aria-invalid`, nothing sent | L, D | ✅ L: empty → 3 localized "required" messages + focus on first field; invalid → 3 localized length/format messages, aria-invalid set |
| TC-10 | Form — success | Submit valid data | Localized success banner; line appended to `private/messages.log` | D | ✅ D: 200 {"ok":true}, localized success banner |
| TC-11 | Form — server failure | Rename/disable `contact.php` (or offline) and submit | Localized error banner, no crash (graceful failure) | L | ✅ L (after D-01): with no PHP, the localized error banner is shown |
| TC-12 | Form — server validation & abuse | `curl` POST invalid email, honeypot filled, >10 KB body, GET request, 6 posts in an hour | 400/400/413/405/429 JSON responses, no data stored | D | ✅ D: GET 405, bad email 400, honeypot 400, 11 KB 413, form-encoded 415, 6th message/hour 429 |
| TC-13 | Private folder | Open `https://<site>/private/messages.log` | 403 Forbidden | D | ✅ D: /private/messages.log → 403 Forbidden (InfinityFree error page) |
| TC-14 | Accessibility — automated | Lighthouse (mobile) on Home, Contact | Accessibility ≥ 90 | D | ✅ Lighthouse 13.5.0 mobile, 2026-12-03: Accessibility 100 on `/en` and `/kk/contact` (evidence/lighthouse-en-mobile.html, evidence/lighthouse-kk-contact-mobile.html) |
| TC-15 | Accessibility — keyboard | Tab from top on Home and Contact | Skip link first, visible focus on every control, menu operable | L | ✅ skip link is the first focusable element and focus rings exist in code; manual Tab walk-through on `/kk` and `/kk/contact` by student, 2026-12-03: focus moves through all interactive elements |
| TC-16 | Browser compatibility | Chrome, Firefox, Safari macOS, Safari iOS / Android Chrome | Renders and works identically | D | ⚠️ Chrome macOS ✅; Safari macOS ✅; Safari iOS ✅ (iPhone 16 Pro, other tester, 2026-12-04) (no encoding issues; Tab reaches links with Option+Tab, Safari's default); Firefox not checked; phone: student reported text alignment/typography concerns — not reproduced at 393 px, no overflow, system font stack by design |
| TC-17 | 404 | Open `/en/does-not-exist` and `/xx/` | Localized 404 with link home | L, D | ✅ L+D: /en/zzz, /ru/zzz, /kk/zzz → localized 404 + home link. Note: an unknown language (/xx/) redirects to the detected language instead of 404 (by design, DD-01) |
| TC-18 | HTTPS | Open `http://<site>/` | 301 → `https://` ; valid certificate | D | ✅ D: http:// → https:// (301), valid certificate, no browser warning |
| TC-19 | Kazakh/Cyrillic encoding | View KK pages on deployed site | ә ғ қ ң ө ұ ү һ і render; `Content-Type: text/html; charset=UTF-8` | D | ✅ D: ә ғ қ ң ө ұ ү һ і render on the KK pages; <meta charset="UTF-8"> + AddDefaultCharset UTF-8 |
| TC-20 | Performance | Lighthouse mobile Performance; transfer size | ≥ 85; ≤ 500 KB | D | ⚠️ transfer ≈ 81 KB gzip (JS 75.8 + CSS 3.7 + HTML 0.7) ✅ ≤ 500 KB; ✅ Lighthouse mobile Performance 98 (`/en`) and 94 (`/kk/contact`) (LCP 1.8–2.5 s, TBT 0–10 ms, CLS 0, 83 KiB); Best Practices 100, SEO 91 (robots.txt was missing; added after the test, not yet re-measured) |
| TC-21 | Secrets | `git grep -iE "password|secret|api[_-]?key|token"` | No secrets in repo | repo | ✅ `git grep` finds no secrets in code |
| TC-22 | Manual user test | Another person completes 4 tasks (find school, switch to KK, open a project, send message) | Completed without help; feedback recorded | D | ✅ A. A., 2026-12-04, iPhone 16 Pro, Safari: no difficulties, everything worked as expected (see §4) |

## 2. Requirements traceability

| AC | Story | Requirement(s) | Test(s) | Result |
|---|---|---|---|---|
| AC-01 | US-01 | FR-01 | TC-01, TC-06 | ✅ |
| AC-02 | US-02 | FR-02 | TC-02 | ✅ |
| AC-03 | US-02 | FR-03 | TC-03, TC-04 | ✅ |
| AC-04 | US-03 | FR-04 | TC-01 | ✅ |
| AC-05 | US-03 | FR-05, NFR-04 | TC-01 | ✅ |
| AC-06 | US-04 | FR-06 | TC-08 | ✅ |
| AC-07 | US-05 | FR-07 | TC-01, TC-02 | ✅ |
| AC-08 | US-05 | FR-08 | TC-01 | ✅ |
| AC-09 | US-06 | FR-09 | TC-09 | ✅ |
| AC-10 | US-06 | FR-09, NFR-05 | TC-10, TC-11, TC-12 | ✅ |
| AC-11 | US-06 | FR-10, NFR-04 | TC-13, content review | ✅ |
| AC-12 | US-07 | NFR-01 | TC-06, TC-07 | ✅ |
| AC-13 | US-07 | NFR-03 | TC-14, TC-15 | ✅ |
| — | — | NFR-05 | TC-12, TC-13, TC-18, TC-21 | ✅ |
| — | — | NFR-06 | TC-20 | ✅ |
| — | — | NFR-08 | TC-16 | ⚠️ |
| — | — | NFR-09 | TC-19 | ✅ |
| — | — | FR-11 | TC-17 | ✅ |

## 3. Defect log

| ID | Found by (test) | Description | Fix (commit) | Retest |
|---|---|---|---|---|
| D-00 | build | Bolt output did not compile: `contentByLang` imported but never defined; App.tsx still the Bolt placeholder; Contact page, PHP and .htaccess missing (token limit) | ac18cbf | ✅ typecheck + lint + build clean |
| D-01 | TC-11 | Form showed "sent" when the server answered 200 with HTML (no PHP) — client trusted the status code only | d458cf4 — require JSON `{ok:true}` | ✅ TC-10, TC-11 |
| D-02 | TC-06 vs wireframe | On mobile the language switcher was hidden inside the hamburger menu (wireframe shows it in the header) | d27dab7 | ✅ TC-06 |
| D-03 | translation review | Russian used «Активность» instead of glossary term «Деятельность» | a84770f | ✅ TC-01 |
| D-04 | translation review | KK/RU name misspelt by Bolt (Әлихан Тұрүгелдиев / Тургельдиев), Kazakh grammar errors, 2 invented claims | ac18cbf | ✅ manual review |
| D-05 | TC-07 (student) | At 768 px the KK header overflowed by 56 px: desktop nav (`md` breakpoint) plus longer Kazakh labels pushed the language switcher off-screen → horizontal scroll | 41f4139 — breakpoint `md` → `lg` in Header.tsx | ✅ no overflow at 768/1024 on all pages; redeployed 2026-12-04, student re-checked live |
| D-06 | TC-16 (student, phone) | Kazakh typo «студенты» → «студенті» (hero tagline, home intro); long uppercase tracked tagline hard to read on phone | 41f4139 — kk.ts, Home.tsx | ✅ redeployed 2026-12-04 |

## 4. Manual user test (TC-22)

| Tester (initials only) | Date | Device | Task results | Feedback | Changes made |
|---|---|---|---|---|---|
| A. A. | 2026-12-04 | iPhone 16 Pro, Safari (iOS), live site | Completed the tasks without help; no difficulties | Everything worked as expected | None needed |

## 5. Security and dependability review

| Area | Status |
|---|---|
| HTTPS | ✅ InfinityFree SSL + `.htaccess` 301 redirect (TC-18) |
| Input validation | Client-side + server-side in `contact.php` (TC-09, TC-12) |
| Secret handling | No secrets needed (no DB, no API keys); hosting/FTP passwords never in repo (TC-21) |
| Authentication | Not used (out of scope, DD-04) |
| Graceful failure | Form shows localized error on network/server failure (TC-11); 404 page (TC-17) |
| Backup | Git repo (GitHub) + Bolt project + local `dist/` archive tagged `v1.0.0` |

## 6. Remaining checks (status 2026-12-04)

Done: Lighthouse (TC-14, TC-20), keyboard (TC-15), Safari macOS/iOS, 768 px (TC-07), manual user test (TC-22). Still open: Firefox (TC-16). Original instructions kept below for reference.
1. Chrome → open the live site → DevTools → **Lighthouse** → Mobile → run on `/en` and `/kk/contact`; save the reports into `evidence/` and fill TC-14, TC-20.
2. Press **Tab** from the top of `/kk` and `/kk/contact`; confirm the skip link appears first and every control shows a focus ring (TC-15).
3. Open the site in Safari/Firefox and on a phone (TC-16, TC-07 at 768 px on a tablet or DevTools).
4. Ask one person to: find the high school, switch to Kazakh, open a project, send a message. Write the results in §4 (TC-22).
5. Delete the test messages from `htdocs/private/messages.log` in File Manager after testing.
