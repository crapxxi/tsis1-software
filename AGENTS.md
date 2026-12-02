# AGENTS.md — instructions for AI coding agents

## Scope
Trilingual (kk / ru / en) personal academic website of Alikhan Turugeldiyev (KBTU, Information Systems, 3rd year), deployed to InfinityFree. Requirements: `docs/01-requirements.md`. Content rules: `docs/02-content-privacy.md`. Architecture: `docs/03-design.md`.

**Never** invent facts, add grades, phone numbers, addresses, ID numbers, emails or photos. Only content listed in `docs/02-content-privacy.md` may be published.

## Repository map
```
site/                 Vite + React + TS app (generated in Bolt.new, edited here)
  src/content/        types.ts + en.ts / ru.ts / kk.ts  ← ALL user-visible text
  src/components/     Layout, Header, LanguageSwitcher, Footer, …
  src/pages/          One component per route
  src/hooks/          useLang etc.
  public/             .htaccess, contact.php, private/ (web-denied)
docs/                 T1–T8 engineering documents + diagrams/ (Mermaid, PlantUML)
evidence/             screenshots, Lighthouse reports
submission/           01_Report.pdf, 03_AI_Evidence.pdf, 04_Demo.txt
STATE.md              progress tracker — read first, update last
```

## Commands (run inside `site/`)
| Task | Command |
|---|---|
| Install | `npm ci` |
| Dev server | `npm run dev` |
| Type check | `npx tsc --noEmit -p tsconfig.app.json` |
| Lint | `npm run lint` |
| Production build | `npm run build` → `site/dist/` (upload contents to InfinityFree `htdocs/`) |
| PHP syntax check | `php -l public/contact.php` |

## Conventions
- Text goes **only** in `src/content/*.ts`; the `Content` type must stay identical across languages (TS will fail the build if a key is missing).
- Routes are `/:lang/:page`; never hard-code a language in a link — build links with the current `lang`.
- Tailwind utility classes; accent color teal; keep components < ~120 lines.
- Accessibility: semantic landmarks, one `h1` per page, labels for every input, `aria-*` on menu and form errors, focus rings visible.
- External links: `target="_blank" rel="noopener noreferrer"`.
- No new dependencies without recording the license in `docs/02-content-privacy.md`.
- Commit messages: `type(scope): summary` (feat, fix, docs, refactor, test, chore).

## Acceptance criteria
AC-01 … AC-13 in `docs/01-requirements.md §8`. A change is done when the build passes, the affected ACs are re-tested and `docs/06-testing.md` is updated.
