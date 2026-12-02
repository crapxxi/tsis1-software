# T8 · Deployment, Launch Evidence and Reflection

## Deployment record

| Item | Value |
|---|---|
| Host | InfinityFree free plan, account `if0_43593196` (no paid services) |
| Public URL | **https://alikhan-turugeldiyev.freehosting.dev/** (free subdomain; student ID deliberately not used in the name) |
| Upload method | InfinityFree File Manager → `htdocs/` → *Upload & Extract* of `site/dist` zip |
| HTTPS | Enabled; `.htaccess` 301-redirects http → https; certificate valid (TC-18) |
| Release | Git tag `v1.0.0`, bundle `assets/index-BOfmi1XX.js` |
| Launch date | 2026-12-02 |
| Deploy history | v1 (first upload) → v1.1 (D-02 mobile switcher) → v1.2 (D-03 RU term) → v1.0.0 final (agentic-review fixes R-01…R-07) |

### Steps
1. `cd site && npm ci && npm run build`
2. `cd dist && zip -r ../../evidence/release-v1.0.0.zip .`
3. InfinityFree dashboard → account → **File Manager** → open `htdocs` → **Upload & Unzip** → select the zip → *Upload & Extract*.
4. Open `http://alikhan-turugeldiyev.freehosting.dev/` → redirected to `https://…/{lang}`.
5. Run deployed-site tests (TC-01…TC-21) — results in `docs/06-testing.md`.

### Screenshots (`evidence/screenshots/`)
- `live-desktop-en-home.png` — English home page, desktop 1280 px
- `live-desktop-kk-education.jpg` — Kazakh education timeline on the live HTTPS site
- `mobile-375-kk-ru-en.jpg` — 375 px mobile layouts in KK / RU / EN with the language switcher in the header

### Hosting limitations
- Free InfinityFree accounts sit on shared IPs; the dashboard showed "Websites hosted on 24 IP addresses are unreachable" — outages are outside the student's control.
- InfinityFree serves a JavaScript anti-bot challenge, so `curl` and other non-browser link checkers get an empty reply; deployed tests were therefore run inside a real browser.
- 403 pages are redirected to `errors.infinityfree.net`.
- DNS for new subdomains can take up to 72 hours worldwide (it resolved within minutes here).

## Reflection (≈ 520 words)

My first prompt to Bolt.new was long on purpose. Earlier assignments taught me that a vague prompt such as "make me a portfolio" produces a generic page full of invented praise, so before generating anything I wrote the requirements, classified every personal detail as public, private or omitted, and put the exact English content, routes, translation contract and security rules into one prompt. That paid off: Bolt's first version already had a typed content interface for three languages, an accessible mobile menu and animations that respect reduced-motion settings.

The biggest change between the first prompt and the launch was not planned. Bolt's free plan hit its monthly token limit in the middle of the first generation. The export compiled to nothing: `App.tsx` was still the starter placeholder, an import pointed to a function that was never written, and the contact page, PHP endpoint and Apache configuration did not exist. I decided not to buy a subscription, as the brief requires, and finished the project locally with Claude Code, keeping Bolt's unmodified output as its own commit so the difference between generated and corrected code stays visible in the history.

I verified more than I expected to. The Kazakh text needed real correction: Bolt had "kazakhified" my name into a spelling I do not use and made several grammar mistakes, and the Russian version dropped a letter from my surname. Bolt also added two sentences that sounded nice but were not true, about where my interest in programming began and why I started each project. I removed them in all three languages because a personal site that contains small fabrications is worse than a plainer one. Testing in the browser found a subtle bug: the contact form reported success whenever the server answered with status 200, even when the answer was an HTML page because PHP was not running. The fix was to trust only the JSON contract `{ok: true}`. Comparing the mobile layout with my own wireframe showed that the language switcher was hidden inside the hamburger menu, which made switching language on a phone two taps away instead of one.

On the live HTTPS site I checked all eight pages in all three languages, the page language and titles, Kazakh letters, the HTTPS redirect, and the contact endpoint under abuse: wrong method, invalid email, honeypot, oversized body, wrong content type and rate limiting all return the right status codes, and the folder with stored messages answers 403.

Remaining limitations: the site needs JavaScript because it is a React single-page app; contact messages are stored on the host without e-mail notification; free hosting has outages I cannot control; Lighthouse scores, keyboard testing on other browsers and testing with another person are still to be completed and recorded.

The next improvement would be to pre-render each page to static HTML at build time. That would make the content readable without JavaScript, improve search indexing for all three languages and make the site faster on slow mobile connections, while keeping the same content files and language URLs.
