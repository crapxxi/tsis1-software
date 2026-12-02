# T6 · Testing, Security and Quality

Result legend: ✅ pass · ❌ fail (defect logged) · ⏳ not yet run. Env: **L** = local build (`npm run preview`), **D** = deployed HTTPS site.

## 1. Test cases

| Test | Area | Steps | Expected | Env | Result |
|---|---|---|---|---|---|
| TC-01 | Navigation | From Home click each of the 7 nav items | Correct page, active item has `aria-current="page"` | L, D | ⏳ |
| TC-02 | Language switch | On `/en/projects` click RU, then KK | URL becomes `/ru/projects`, `/kk/projects`; all text translated | L, D | ⏳ |
| TC-03 | Language persistence | Choose KK, close tab, open `/` | Redirects to `/kk/` | L, D | ⏳ |
| TC-04 | Default language | Clear storage, browser lang `ru-RU`, open `/` | Redirects to `/ru/` | L | ⏳ |
| TC-05 | `lang` + metadata | On each language check `<html lang>`, `<title>`, meta description | `kk`/`ru`/`en`; localized title & description | L, D | ⏳ |
| TC-06 | Responsive 375 px | DevTools iPhone SE/12, all pages | No horizontal scroll, hamburger menu works, Escape closes | L, D | ⏳ |
| TC-07 | Responsive 768/1280/1920 | Resize | Grid 2/3 columns, no overlap | L | ⏳ |
| TC-08 | Links | Run link checker on all routes ×3 langs | No 4xx/5xx; externals open in new tab with `noopener` | D | ⏳ |
| TC-09 | Form — empty/invalid | Submit empty form; invalid email; message of 5 chars | Localized inline errors, `aria-invalid`, nothing sent | L, D | ⏳ |
| TC-10 | Form — success | Submit valid data | Localized success banner; line appended to `private/messages.log` | D | ⏳ |
| TC-11 | Form — server failure | Rename/disable `contact.php` (or offline) and submit | Localized error banner, no crash (graceful failure) | L | ⏳ |
| TC-12 | Form — server validation & abuse | `curl` POST invalid email, honeypot filled, >10 KB body, GET request, 6 posts in an hour | 400/400/413/405/429 JSON responses, no data stored | D | ⏳ |
| TC-13 | Private folder | Open `https://<site>/private/messages.log` | 403 Forbidden | D | ⏳ |
| TC-14 | Accessibility — automated | Lighthouse (mobile) on Home, Contact | Accessibility ≥ 90 | D | ⏳ |
| TC-15 | Accessibility — keyboard | Tab from top on Home and Contact | Skip link first, visible focus on every control, menu operable | L | ⏳ |
| TC-16 | Browser compatibility | Chrome, Firefox, Safari macOS, Safari iOS / Android Chrome | Renders and works identically | D | ⏳ |
| TC-17 | 404 | Open `/en/does-not-exist` and `/xx/` | Localized 404 with link home | L, D | ⏳ |
| TC-18 | HTTPS | Open `http://<site>/` | 301 → `https://` ; valid certificate | D | ⏳ |
| TC-19 | Kazakh/Cyrillic encoding | View KK pages on deployed site | ә ғ қ ң ө ұ ү һ і render; `Content-Type: text/html; charset=UTF-8` | D | ⏳ |
| TC-20 | Performance | Lighthouse mobile Performance; transfer size | ≥ 85; ≤ 500 KB | D | ⏳ |
| TC-21 | Secrets | `git grep -iE "password|secret|api[_-]?key|token"` | No secrets in repo | repo | ⏳ |
| TC-22 | Manual user test | Another person completes 4 tasks (find school, switch to KK, open a project, send message) | Completed without help; feedback recorded | D | ⏳ |

## 2. Requirements traceability

| AC | Story | Requirement(s) | Test(s) | Result |
|---|---|---|---|---|
| AC-01 | US-01 | FR-01 | TC-01, TC-06 | ⏳ |
| AC-02 | US-02 | FR-02 | TC-02 | ⏳ |
| AC-03 | US-02 | FR-03 | TC-03, TC-04 | ⏳ |
| AC-04 | US-03 | FR-04 | TC-01 | ⏳ |
| AC-05 | US-03 | FR-05, NFR-04 | TC-01 | ⏳ |
| AC-06 | US-04 | FR-06 | TC-08 | ⏳ |
| AC-07 | US-05 | FR-07 | TC-01, TC-02 | ⏳ |
| AC-08 | US-05 | FR-08 | TC-01 | ⏳ |
| AC-09 | US-06 | FR-09 | TC-09 | ⏳ |
| AC-10 | US-06 | FR-09, NFR-05 | TC-10, TC-11, TC-12 | ⏳ |
| AC-11 | US-06 | FR-10, NFR-04 | TC-13, content review | ⏳ |
| AC-12 | US-07 | NFR-01 | TC-06, TC-07 | ⏳ |
| AC-13 | US-07 | NFR-03 | TC-14, TC-15 | ⏳ |
| — | — | NFR-05 | TC-12, TC-13, TC-18, TC-21 | ⏳ |
| — | — | NFR-06 | TC-20 | ⏳ |
| — | — | NFR-08 | TC-16 | ⏳ |
| — | — | NFR-09 | TC-19 | ⏳ |
| — | — | FR-11 | TC-17 | ⏳ |

## 3. Defect log

| ID | Found by (test) | Description | Fix (commit) | Retest |
|---|---|---|---|---|

## 4. Manual user test (TC-22)

| Tester (initials only) | Date | Device | Task results | Feedback | Changes made |
|---|---|---|---|---|---|
| _to fill by student_ | | | | | |

## 5. Security and dependability review

| Area | Status |
|---|---|
| HTTPS | ⏳ InfinityFree free SSL + `.htaccess` redirect (TC-18) |
| Input validation | Client-side + server-side in `contact.php` (TC-09, TC-12) |
| Secret handling | No secrets needed (no DB, no API keys); hosting/FTP passwords never in repo (TC-21) |
| Authentication | Not used (out of scope, DD-04) |
| Graceful failure | Form shows localized error on network/server failure (TC-11); 404 page (TC-17) |
| Backup | Git repo (GitHub) + Bolt project + local `dist/` archive tagged `v1.0.0` |
