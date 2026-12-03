# T3 · Software Design and UML

## 1. Sitemap

```
/                      → redirects to /{saved or browser language, default kk}/
/{lang}/               Home            (FR-01)
/{lang}/education      Education       (FR-04)
/{lang}/subjects       Subjects        (FR-05)
/{lang}/projects       Projects        (FR-06)
/{lang}/activities     Activities      (FR-07)
/{lang}/plans          Plans           (FR-08)
/{lang}/contact        Contact + Privacy (FR-09, FR-10)
/{lang}/*              404             (FR-11)
/contact.php           POST endpoint (server)
{lang} ∈ {kk, ru, en}
```

## 2. Low-fidelity wireframes

### Desktop (≥ 1024 px)
```
┌──────────────────────────────────────────────────────────────┐
│ [AT] Alikhan Turugeldiyev   Home Education Subjects Projects │
│                             Activities Plans Contact [KK|RU|EN]│
├──────────────────────────────────────────────────────────────┤
│                                                              │
│   H1  Alikhan Turugeldiyev                                   │
│   Tagline: Information Systems student · backend developer   │
│   Intro paragraph (2–3 lines)                                │
│   [ View projects ]  [ Contact me ]                          │
│                                                              │
│   ┌──────────┐ ┌──────────┐ ┌──────────┐  quick facts cards  │
│   │ KBTU     │ │ Java/Go  │ │ Chess,   │                     │
│   │ IS, yr 3 │ │ C++      │ │ music…   │                     │
│   └──────────┘ └──────────┘ └──────────┘                     │
├──────────────────────────────────────────────────────────────┤
│ footer: © 2026 · GitHub · LinkedIn · Telegram · Privacy       │
└──────────────────────────────────────────────────────────────┘
```
Inner pages: page H1 → vertical timeline (Education) or responsive card grid (Subjects, Projects, Activities).

### Mobile (< 768 px)
```
┌───────────────────────┐
│ [AT]   [KK|RU|EN] [☰] │
├───────────────────────┤
│ H1 Alikhan            │
│ Turugeldiyev          │
│ tagline               │
│ intro…                │
│ [ View projects ]     │
│ [ Contact me ]        │
│ ┌───────────────────┐ │
│ │ card (1 column)   │ │
│ └───────────────────┘ │
├───────────────────────┤
│ footer links stacked  │
└───────────────────────┘
☰ opens a full-width drawer with the 7 nav links (aria-expanded).
```

## 3. Architecture

**Static SPA + one PHP endpoint**, both served by InfinityFree's Apache.

- **Build:** Vite + React 18 + TypeScript + Tailwind CSS, generated in Bolt.new, built locally with `npm run build` → `dist/` uploaded to `htdocs/`.
- **Routing:** React Router with path routes `/:lang/:page`. `.htaccess` rewrites unknown paths to `index.html` (so deep links and refresh work) and forces HTTPS.
- **Components:** `Layout` (Header, LanguageSwitcher, MobileMenu, Footer, SkipLink) → page components (`Home`, `Education`, `Subjects`, `Projects`, `Activities`, `Plans`, `Contact`, `NotFound`) → shared `Card`, `Section`, `Timeline`.
- **Content:** separated from presentation in `src/content/{kk,ru,en}.ts`, each exporting the same typed `Content` object (TypeScript enforces that no key is missing in any language).
- **Language switching:** the language is the first URL segment. `LanguageSwitcher` swaps only that segment, so `/en/projects` → `/ru/projects` (AC-02). A `useLang` hook sets `document.documentElement.lang`, `<title>` and meta description, and saves the choice to `localStorage` (AC-03). On `/`, the saved language is used first, then `navigator.language`, then `kk`.
- **Storage:** no database. Language preference lives in `localStorage`. Contact messages: `contact.php` validates input and appends a JSON line to `private/messages.log`, a folder with `.htaccess` `Require all denied`.

## 4. Design decisions and trade-offs

| # | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Language in URL path (`/ru/projects`) | JS toggle with no URL change; separate static HTML per language | **+** shareable, bookmarkable, correct `lang` per URL, back button works. **−** needs an `.htaccess` SPA fallback; content is rendered client-side (weaker SEO than static HTML). |
| DD-02 | React SPA built from Bolt output | Hand-written plain HTML/CSS/JS | **+** fits Bolt's default stack (fewer wasted tokens), typed content files, reusable components. **−** ~150 KB JS bundle and a build step; site needs JS to render. |
| DD-03 | Contact form → PHP → file in a denied folder | MySQL table; third-party form service; `mailto:` only | **+** no third-party data sharing, no DB credentials to protect, works on the free plan (where `mail()` is disabled). **−** student reads messages through File Manager; no notification; file must be rotated. |
| DD-04 | No authentication | Login-protected area | **+** no credentials to leak; matches "no private content published". **−** private photos are not possible (none planned). |

## 5. Reused components and licenses
See `docs/02-content-privacy.md §2` (React, React Router, Vite, Tailwind: MIT; lucide-react: ISC). Fonts: system font stack — no third-party font requests (privacy). The project's own code is MIT (`LICENSE`).

## 6. UML
- Sequence diagram, language switch + contact submit: [`diagrams/sequence.mmd`](diagrams/sequence.mmd)
- Component diagram: [`diagrams/component.mmd`](diagrams/component.mmd)
- Use-case diagram (PlantUML): [`diagrams/use-case.puml`](diagrams/use-case.puml) · rendered in the report from the Mermaid copy [`diagrams/use-case.mmd`](diagrams/use-case.mmd)
