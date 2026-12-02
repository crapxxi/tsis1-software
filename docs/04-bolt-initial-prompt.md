# T4 · Exact initial prompt sent to Bolt.new

Tool: Bolt.new (free plan) · Date: 2026-12-02 · Context provided: requirements (docs/01), content + privacy rules (docs/02), architecture (docs/03).

---PROMPT START---
Build a trilingual personal academic website (Kazakh, Russian, English). Follow these requirements exactly; do not invent facts.

STACK: Vite + React 18 + TypeScript + Tailwind CSS + react-router-dom + lucide-react. No other dependencies. No backend except one PHP file (below). Static build must work on Apache shared hosting (InfinityFree).

ROUTES: /:lang/ (Home), /:lang/education, /:lang/subjects, /:lang/projects, /:lang/activities, /:lang/plans, /:lang/contact, and a localized 404 for anything else. lang ∈ kk|ru|en. "/" redirects to localStorage "lang", else navigator.language (kk/ru/en), else kk.

LANGUAGE: all text lives in src/content/en.ts, ru.ts, kk.ts, each exporting the same typed `Content` interface from src/content/types.ts (nav labels, buttons, page titles, meta descriptions, form labels, validation/success/error messages, 404 text, privacy statement, all page content). Components contain NO hard-coded text. A LanguageSwitcher (KK | RU | EN, aria-current on active) in the header of every page replaces only the lang segment so the visitor stays on the same page, and saves to localStorage. A useLang hook sets <html lang>, document.title ("<Page> · Alikhan Turugeldiyev") and meta description on every route change. Write natural Kazakh and Russian translations of the English content below (Kazakh uses Cyrillic with ә ғ қ ң ө ұ ү һ і).

DESIGN: restrained, professional, text-first (inspired by karpathy.ai / mihaileric.com, but original). Light background, one accent color (deep teal), Inter font, max-width 960px. Sticky header with initials logo "AT", nav, switcher; on <768px nav collapses into a hamburger button (aria-expanded, aria-controls, Escape closes). Skip-to-content link. Visible focus rings, contrast ≥ 4.5:1, semantic landmarks (header/nav/main/footer), one h1 per page. Subtle fade-in-on-scroll animations that respect prefers-reduced-motion. Education as a vertical timeline; subjects, projects, activities as responsive card grids (1/2/3 columns). Footer: © 2026, GitHub, LinkedIn, Telegram links, link to privacy section.

CONTENT (English source):
- Name: Alikhan Turugeldiyev. Tagline: "Information Systems student at KBTU · backend developer". Location: Almaty, Kazakhstan.
- Home intro: "I am a third-year Information Systems student at KBTU. I build backend systems in Java, Go and C++, and I like understanding how things work from the ground up — from memory allocators to neural networks." Buttons: "View projects", "Contact me". Three quick-fact cards: Study (KBTU · Information Systems · 3rd year), Stack (Java, Spring Boot, Go, C++, PostgreSQL, Docker), Interests (music, literature, mathematics, chess).
- Education: Kazakh-British Technical University (KBTU), School of Information Technology and Engineering, Bachelor's in Information Systems, 3rd year, expected graduation 2028. Previous: Gymnasium School No. 13, Almaty.
- Subjects (name + one sentence each): Calculus; Linear Algebra; Discrete Mathematics; Physics; Programming Principles (Python); Object-Oriented Programming (Java); Algorithms and Data Structures; Database Systems; Web Development; Software Engineering. No grades anywhere.
- Projects (title, one-paragraph description, tech tags, link opens in new tab with rel="noopener noreferrer"):
  1. DIUM — food pre-ordering platform for university cafes: students order ahead and skip queues; owners get WhatsApp notifications. Java 17, Spring Boot, PostgreSQL, JWT, Angular, Docker. Links: https://dium.kz and https://github.com/crapxxi/dium-documentation
  2. learning-backend — backend systems from scratch in C++: custom pool allocator (benchmarked 37× faster than malloc for fixed-size blocks), HTTP parser, thread pool, sharded in-memory key-value store, rate limiter (~81k requests/s in a stress test). https://github.com/crapxxi/learning-backend
  3. learning-ai — neural-network framework in pure C++ with no ML libraries; MNIST classifier reaches 98.2% test accuracy. https://github.com/crapxxi/learning-ai
  4. kodta.me — personal blog and portfolio about software engineering. https://kodta.me
  5. Go practice — learning Go through small programs. https://github.com/crapxxi/go
- Activities: Hobbies: music, literature, mathematics, chess. Achievements: launched DIUM as a working product at dium.kz; built a neural network from scratch reaching 98.2% on MNIST; open-source contribution practice (first-contributions). Extracurricular: writing technical articles on kodta.me; self-directed backend and AI study roadmaps published on GitHub.
- Plans: "My plan is to understand physics deeply and write programs that solve physics problems — computational physics and simulations. I want to grow into a strong software engineer and I am open to working abroad."
- Contact: form with Name (2–80 chars), Email (valid format), Message (10–2000 chars), hidden honeypot field "website", Send button with loading state. Client validation shows localized messages under each field (aria-describedby, aria-invalid) and a localized success / error banner (role="status"/"alert"). POST JSON to /contact.php. Links: GitHub https://github.com/crapxxi, LinkedIn https://www.linkedin.com/in/alikhanturugeldiyev/, Telegram https://t.me/tarratorich. Do NOT show any phone, address or email address.
- Privacy statement (on Contact page, id="privacy"): "This site does not use tracking cookies or analytics. Your language choice is stored only in your browser. Messages sent through the form (name, email, message) are stored on this site's hosting only so I can reply, are never shared, and are deleted within 90 days."

PHP: public/contact.php — accept only POST JSON ≤ 10 KB; reject if honeypot filled; validate same rules server-side (mb_strlen, filter_var FILTER_VALIDATE_EMAIL); simple rate limit (max 5 per IP per hour using a file in public/private/); append a JSON line with ISO timestamp to public/private/messages.log with LOCK_EX; respond JSON {ok:true} or {ok:false,error:"code"} with proper status codes; never echo input back. public/private/.htaccess: "Require all denied".
public/.htaccess: force HTTPS, SPA fallback to index.html for non-files, AddDefaultCharset UTF-8, headers X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin, X-Frame-Options DENY.

QUALITY: index.html has <meta charset="utf-8">, viewport meta, favicon (inline SVG "AT"). No placeholder/lorem text, no unused files, no console logs. Keep components small in src/components and src/pages.
---PROMPT END---
