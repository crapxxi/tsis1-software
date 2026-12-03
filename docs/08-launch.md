# T8 · Deployment, Launch Evidence and Reflection

## Deployment record

| Item | Value |
|---|---|
| Host | InfinityFree free plan, account `if0_43593196` (no paid services) |
| Public URL | **https://alikhan-turugeldiyev.freehosting.dev/** (free subdomain; student ID deliberately not used in the name) |
| Upload method | InfinityFree File Manager → `htdocs/` → *Upload & Extract* of `site/dist` zip |
| HTTPS | Enabled; `.htaccess` 301-redirects http → https; certificate valid (TC-18) |
| Release | Git tag `v1.0.1` (commit 41f4139), bundle `assets/index-CTEN-LPs.js`; first launch was `v1.0.0` |
| Launch date | 2026-12-02 |
| Deploy history | v1 (first upload) → v1.1 (D-02 mobile switcher) → v1.2 (D-03 RU term) → v1.0.0 final (agentic-review fixes R-01…R-07) → v1.0.1 on 2026-12-04 (D-05 header overflow at 768 px, D-06 Kazakh typo, robots.txt) |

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

My first prompt for Bolt.new was very long because I planned it like that. In old tasks, I saw that a short prompt like "make me a portfolio" gives a boring page with fake compliments. So before I started, I wrote all my rules. I divided my personal info into public, private, and hidden. I put the exact English text, links, translation rules, and security rules in one prompt. This worked well: the first version from Bolt already had three languages, a good mobile menu, and safe animations.

The biggest problem before the launch was a surprise. Bolt's free plan ran out of tokens in the middle of the first step. The downloaded code did not work at all: `App.tsx` was still empty, one file tried to use a function that was not there, and the contact page, PHP file, and Apache settings were missing. I did not buy a paid plan because the task rules said not to. Instead, I finished the website on my computer using Claude Code. I saved Bolt's original code in a separate Git commit so people can see the difference between the AI code and my fixed code.

I had to check a lot of things. The Kazakh text had many mistakes: Bolt changed the spelling of my name to a version I do not use and made grammar errors. In the Russian text, one letter in my last name was missing. Bolt also added two fake sentences about how I started coding and why I made my projects. They sounded good, but they were not true. I deleted them in all three languages because an honest simple site is better than a site with lies. When I tested the site in a browser, I found a bug: the contact form showed a "success" message every time the server gave a 200 status, even when PHP was off and the server sent a normal HTML page. I fixed this so the form only trusts a `{ok: true}` JSON answer. When I compared the phone version with my drawing, I saw that the language button was hidden inside the menu. Users had to tap twice instead of once to change the language.

On the live HTTPS website, I checked all eight pages in all three languages. I tested the page titles, Kazakh letters, HTTPS redirect, and tried to break the contact form. Wrong requests, bad emails, spam bots, big files, wrong file types, and too many requests all got the right error codes. Also, the folder with saved messages gives a 403 error, so nobody can open it.

There are still some limits: the site needs JavaScript because it is a React app; new messages are saved on the server without sending me an email; free hosting sometimes goes down and I cannot fix that. I also ran Lighthouse on the live site: performance 98 on /en and 94 on /kk/contact, and accessibility 100 on both. I tested the keyboard (Tab) and checked the site in Safari on Mac, and another person tested it on an iPhone with no problems. I did not test Firefox.

The next good step is to turn each page into static HTML when building the site. This will let people read the text without JavaScript, help search engines find all three languages, and make the site load faster on slow mobile internet, using the same text files and links.