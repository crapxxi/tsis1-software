# T2 · Content, Privacy and Ethical Review

Sources of truth: facts supplied by the student in chat (2026-12-02) and the student's own public GitHub profile `github.com/crapxxi`. Nothing else is published.

## 1. Personal detail classification

| Detail | Class | Reason |
|---|---|---|
| Full name (Alikhan Turugeldiyev / Алихан Туругельдиев; same Cyrillic spelling in KK*) | **Public** | Needed for identity; already public on GitHub |
| City (Almaty) | **Public** | City-level only; already public on GitHub |
| KBTU, School of Information Technology and Engineering, Information Systems, 3rd year | **Public** | Required content |
| Previous school: Gymnasium School No. 13, Almaty | **Public** | Required content; school name only, no years/class |
| Completed subjects (names + description) | **Public** | Required; **no grades** |
| Projects on GitHub, dium.kz, kodta.me | **Public** | Student's own public work |
| Hobbies: music, literature, mathematics, chess | **Public** | Student-provided |
| Plans: physics + programs that solve physics problems; good profession, possibly abroad | **Public** | Student-provided |
| GitHub, LinkedIn, Telegram (@tarratorich) | **Public** | Already published by student on GitHub profile |
| Personal email | **Omitted** | Contact form replaces it (less spam / scraping) |
| Student ID 24B032075 | **Private** | Used only in submission email, never on the site or subdomain |
| Phone, home address, date of birth, grades, transcripts, documents, photos | **Omitted** | Forbidden by brief / no photo by choice |
| Contact-form submissions from visitors | **Private** | Stored server-side in a directory denied to the web |
| Information about other people (DIUM co-workers, classmates) | **Omitted** | No permission obtained → no names |

* The Kazakh-language page uses the Russian Cyrillic spelling until the student confirms a Kazakh spelling (see STATE.md).

## 2. Content inventory (all three languages)

| Page | Content item | EN | RU | KK | Source / owner |
|---|---|---|---|---|---|
| All | Site title, nav labels, language names, skip link, footer | ✔ | ✔ | ✔ | Student |
| Home | Name, tagline, intro paragraph, CTA buttons | ✔ | ✔ | ✔ | Student (GitHub bio) |
| Education | KBTU / SITE / Information Systems / 3rd year; Gymnasium No. 13 | ✔ | ✔ | ✔ | Student |
| Subjects | 10 subject cards with 1–2 sentence description | ✔ | ✔ | ✔ | Student (to be confirmed) |
| Projects | DIUM, learning-backend (FixedMiniDB), learning-ai, kodta.me, Go learning, task-manager | ✔ | ✔ | ✔ | Student's GitHub READMEs |
| Activities | Hobbies, achievements (project results), extracurricular (open source, blog, self-study) | ✔ | ✔ | ✔ | Student |
| Plans | Physics + computational physics, career goal | ✔ | ✔ | ✔ | Student |
| Contact | Form labels, placeholders, **validation messages**, success/error messages, links, privacy statement | ✔ | ✔ | ✔ | Student |
| Meta | `<title>` and `<meta name="description">` per page per language | ✔ | ✔ | ✔ | Student |
| 404 | Message + link home | ✔ | ✔ | ✔ | Student |

### External items and licenses

| Item | Source | Owner | License |
|---|---|---|---|
| Icons (GitHub, LinkedIn, Telegram, UI icons) | lucide-react | Lucide contributors | ISC |
| Font Inter | Google Fonts / rsms | Rasmus Andersson | SIL OFL 1.1 |
| Tailwind CSS | npm | Tailwind Labs | MIT |
| React, React Router, Vite | npm | Meta / Remix / Vite contributors | MIT |
| Photos | — | none used | — |
| Certificates | — | none published | — |

## 3. Terminology glossary (consistency across translations)

| EN | RU | KK |
|---|---|---|
| Home | Главная | Басты бет |
| Education | Образование | Білім |
| Subjects | Предметы | Пәндер |
| Projects | Проекты | Жобалар |
| Activities | Деятельность | Қызмет |
| Plans | Планы | Жоспарлар |
| Contact | Контакты | Байланыс |
| Information Systems | Информационные системы | Ақпараттық жүйелер |
| School of Information Technology and Engineering | Школа информационных технологий и инженерии | Ақпараттық технологиялар және инженерия мектебі |
| Kazakh-British Technical University | Казахстанско-Британский технический университет | Қазақстан-Британ техникалық университеті |

## 4. Privacy and ethical risk assessment

| Risk | Assessment | Controls |
|---|---|---|
| **Oversharing** | A public personal site is scraped and archived; data cannot be withdrawn later. | Classification table above; only city-level location; no email, phone, ID, photos; student reviews every page before launch. |
| **Copyright** | AI tools and templates can copy third-party text or assets. | No stock photos; only MIT/ISC/OFL libraries listed above; all text written from the student's facts; reference sites (karpathy.ai etc.) used for layout ideas only, no copied code or text. |
| **False claims** | LLMs embellish ("award-winning", "expert", invented numbers). | Every claim traces to student input or a public README; numbers (98.2 % MNIST, ~81k req/s) are quoted from the student's own READMEs; review pass removes adjectives that cannot be verified. |
| **Bias in generated text** | Generated text may be stereotyped, overly Western/English-centric, or lose meaning in Kazakh. | Kazakh treated as first-class (default language); student reviews translations; neutral tone. |
| **Account security** | Compromise of GitHub, Bolt, InfinityFree or Google accounts could deface the site. | Strong unique passwords + 2FA on GitHub/Google; no hosting/FTP credentials in repo or submission; `.gitignore` covers secrets; InfinityFree password never shared. |
| **Visitor data** | Contact form collects visitor name/email. | Only 3 fields; stored in a web-denied folder; not shared; privacy statement explains retention (deleted after reply, at most 90 days). |

## 5. Contact method

A contact form (name, email, message) posting to `contact.php` on the same HTTPS origin, plus public professional links (GitHub, LinkedIn, Telegram). The student's personal email and phone are not shown.

### Privacy statement (EN, translated on site)
> This site does not use cookies for tracking or analytics. The language you choose is saved only in your browser. If you send a message through the contact form, your name, email and message are stored on this site's hosting only so I can reply, are never shared, and are deleted within 90 days.
