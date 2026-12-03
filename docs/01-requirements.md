# T1 · Requirements Baseline and Agile Plan

> Baseline written **before** any code was generated (2026-12-02). IDs are stable — never renumber; deprecate instead.

## 1. Context

| Item | Value |
|---|---|
| Product | Personal academic website of a KBTU student |
| Languages | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting | InfinityFree free plan + free subdomain (`*.freedev.app` or similar), HTTPS |
| Vibe-coding platform | Bolt.new (free tokens only) |
| Deadline | 2026-12-06 23:59:59 |

## 2. Target audience and user goals

| Audience | Goal |
|---|---|
| A1 — Teachers / TAs (KBTU) | Verify the student's education, completed subjects and project evidence quickly |
| A2 — Recruiters / internship coordinators | See skills, projects and a safe way to make contact |
| A3 — Classmates, club members | Find extracurricular activities and links |
| A4 — Kazakh- or Russian-speaking family/community | Read the site in their own language |

## 3. Scope

**In scope:** Home, About/Education, Subjects (learning portfolio), Projects, Activities & Achievements, Future plans, Contact (with form) and Privacy statement — each available in kk / ru / en, responsive from 320 px to desktop.

**Exclusions (out of scope):**
- Authentication / private areas (optional in brief; excluded to reduce attack surface — see risk R-04)
- Blog / CMS / comments
- Grades, transcripts, ID numbers, home address, phone number, documents
- Paid domain, paid hosting, paid Bolt subscription
- Analytics or third-party trackers

## 4. Constraints

- C-01 InfinityFree free plan: Apache + PHP + MySQL, no Node.js runtime, `mail()` disabled, daily hit limits, occasional IP outages.
- C-02 Bolt.new free token budget — prompts must be compact and context-rich.
- C-03 Only truthful information about the student; nothing about other people without permission.
- C-04 Static assets must be uploaded via File Manager or FTP into `htdocs/`.
- C-05 Five-day timeline.

## 5. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Bolt free tokens run out mid-build | High | Med | Single detailed initial prompt; finish edits locally in the repo |
| R-02 | Machine translation produces wrong Kazakh | Med | High | Student reviews every string; glossary in `docs/02` |
| R-03 | InfinityFree outage / SSL delay on deploy day | Med | High | Deploy ≥1 day before deadline; keep local build + git backup |
| R-04 | Oversharing personal data | Med | High | Public/private/omitted classification before writing content |
| R-05 | AI-generated fabricated claims | Med | High | Content comes only from student-provided facts; review pass |
| R-06 | Contact form spam / injection | Med | Med | Server-side validation, prepared statements, honeypot, rate limit |

## 6. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The site shall provide a Home page with name, one-paragraph introduction and a visible language selector. | Must |
| FR-02 | The site shall provide a language selector (KK / RU / EN) in the header of every page that keeps the visitor on the same page when switching. | Must |
| FR-03 | The site shall remember the chosen language for later visits and default to the browser language on first visit (fallback: Kazakh). | Should |
| FR-04 | The site shall present education: KBTU, faculty/major, year of study and previous high school. | Must |
| FR-05 | The site shall list completed subjects (learning portfolio) with a short accurate description of each. | Must |
| FR-06 | The site shall present projects / evidence of skills, linking only to publicly safe resources. | Must |
| FR-07 | The site shall present hobbies, achievements and extracurricular activities. | Must |
| FR-08 | The site shall present future study and career plans. | Must |
| FR-09 | The site shall provide a contact form (name, email, message) with client- and server-side validation messages in the active language. | Must |
| FR-10 | The site shall provide professional links (GitHub / LinkedIn / university email) and a short privacy statement. | Must |
| FR-11 | The site shall show a localized 404 page with a link back to Home. | Should |

## 7. Non-functional requirements

| ID | Category | Requirement | Measure |
|---|---|---|---|
| NFR-01 | Responsiveness | Layout works without horizontal scroll from 320 px to 1920 px. | Manual check at 320/375/768/1280/1920 |
| NFR-02 | Usability | Any section reachable in ≤ 2 clicks from Home; current page highlighted in nav. | Navigation test |
| NFR-03 | Accessibility | WCAG 2.1 AA: semantic landmarks, alt text, keyboard navigation, visible focus, contrast ≥ 4.5:1, correct `lang`. | Lighthouse Accessibility ≥ 90 + manual keyboard test |
| NFR-04 | Privacy | No phone, address, ID, grades or documents published; no trackers; privacy statement in 3 languages. | Content review checklist |
| NFR-05 | Security | HTTPS only (HTTP → HTTPS redirect); form input validated server-side; SQL via prepared statements; no secrets in repo. | Security review + `git grep` for secrets |
| NFR-06 | Performance | First load ≤ 500 KB transferred; Lighthouse Performance ≥ 85 on mobile. | Lighthouse report |
| NFR-07 | Maintainability | All text in per-language content files separated from components; README + AGENTS.md describe commands and conventions. | Code review |
| NFR-08 | Compatibility | Works on latest Chrome, Firefox, Safari (desktop + iOS) and Android Chrome. | Browser test matrix |
| NFR-09 | Encoding | UTF-8 everywhere; Kazakh letters (ә і ң ғ ү ұ қ ө һ) render correctly on the deployed site. | Deployed-site check |

## 8. User stories and acceptance criteria

**US-01** — As a teacher, I want to open the site and immediately understand who the student is, so that I can evaluate the work quickly. *(FR-01)*
- **AC-01** Given I open the public HTTPS URL, When the Home page loads, Then I see the student's name, a short introduction and the KK/RU/EN selector without scrolling on a 1280×720 screen.

**US-02** — As a Russian-speaking visitor, I want to switch the language on any page, so that I can read content I understand without getting lost. *(FR-02, FR-03)*
- **AC-02** Given I am on the Projects page in English, When I choose "RU", Then the Projects page is shown in Russian and the URL/nav still point to Projects.
- **AC-03** Given I selected Kazakh earlier, When I return to the site later, Then the site opens in Kazakh.

**US-03** — As a recruiter, I want to see education and completed subjects, so that I can judge the student's background. *(FR-04, FR-05)*
- **AC-04** Given I open Education, When the page loads, Then I see KBTU, the major, and the previous high school.
- **AC-05** Given I open Subjects, When the page loads, Then each subject has a name and a 1–2 sentence description, and no grades are shown.

**US-04** — As a recruiter, I want to see projects with links, so that I can verify skills. *(FR-06)*
- **AC-06** Given I open Projects, When I click a project link, Then it opens a public resource in a new tab and no link is broken.

**US-05** — As a classmate, I want to see activities, achievements and plans, so that I know what the student is involved in. *(FR-07, FR-08)*
- **AC-07** Given I open Activities, When the page loads, Then hobbies, achievements and extracurricular activities are listed in the selected language.
- **AC-08** Given I open Plans, When the page loads, Then future study/career plans are shown.

**US-06** — As any visitor, I want to send a message without seeing the student's private data, so that I can make contact safely. *(FR-09, FR-10, NFR-04)*
- **AC-09** Given I submit the contact form with an empty email, When I press Send, Then a validation message appears in the active language and nothing is sent.
- **AC-10** Given I submit valid data, When the server accepts it, Then I see a localized success message; Given the server fails, Then I see a localized error message (graceful failure).
- **AC-11** Given I read the Contact page, When I look for contact details, Then no phone number or home address is present and a privacy statement is shown.

**US-07** — As a mobile / keyboard user, I want the site to be usable on my device, so that I can navigate easily. *(NFR-01, NFR-03)*
- **AC-12** Given a 375 px wide screen, When I open any page, Then there is no horizontal scroll and the nav collapses into an accessible menu button.
- **AC-13** Given I use only the keyboard, When I press Tab from page top, Then a "Skip to content" link appears first and every interactive element has a visible focus ring.

## 9. Prioritized backlog

| Rank | Item | Stories | Iteration |
|---|---|---|---|
| 1 | Content inventory + privacy classification (3 langs) | US-01…07 | It-1 |
| 2 | Layout shell, header, nav, language switcher, footer | US-01, US-02, US-07 | It-1 |
| 3 | Home + Education + Subjects pages | US-01, US-03 | It-1 |
| 4 | Projects + Activities + Plans pages | US-04, US-05 | It-1 |
| 5 | Contact page, client validation, privacy statement | US-06 | It-2 |
| 6 | PHP contact endpoint + MySQL storage + security hardening | US-06 | It-2 |
| 7 | Accessibility + performance pass, 404 page | US-07 | It-2 |
| 8 | Deploy to InfinityFree, HTTPS, deployed-site tests | all | It-2 |
| 9 | (Stretch) animations, dark mode | — | It-2 |

## 10. Iterations and teacher checkpoint log

No formal teacher checkpoints (CP-01 … CP-05) were held: the student was told that the work could proceed without them. Feedback came from self-review, an agentic review (docs/07-ai-evidence.md), Lighthouse and manual testing instead; changes made after each round are recorded in the defect log (docs/06-testing.md §3).

| Iteration | Dates | Goal | Checkpoint | What changed |
|---|---|---|---|---|
| It-1 | 2026-12-02 → 12-03 | Requirements, design, first vibe-coded version, deploy | none held | Agentic review findings R-01–R-07, R-12 applied; Lighthouse/keyboard/browser checks run |
| It-2 | 2026-12-04 → 12-06 | Quality fixes, final test round, submission | none held | D-05 header overflow at 768 px, D-06 Kazakh typo, robots.txt; redeployed 2026-12-04 |

