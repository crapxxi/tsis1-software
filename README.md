# Alikhan Turugeldiyev — trilingual personal website (TSIS #01)

Personal academic website in **Kazakh, Russian and English**, vibe-coded with **Bolt.new** and finished with **Claude Code**, hosted on **InfinityFree**.

- Live site: _see `submission/04_Demo.txt`_
- Course: Software Engineering, KBTU — Teacher-Supervised Individual Study #01

## Stack
Vite · React 18 · TypeScript · Tailwind CSS · React Router · lucide-react · one PHP endpoint (`contact.php`) · Apache `.htaccess`.

## Run locally
```bash
cd site
npm ci
npm run dev        # http://localhost:5173
npm run build      # outputs site/dist
```

## Deploy (InfinityFree)
1. `npm run build` in `site/`.
2. InfinityFree → Hosting account → **File Manager** → `htdocs/`.
3. Upload everything inside `site/dist/` (including `.htaccess`, `contact.php`, `private/`).
4. Enable the free SSL certificate for the subdomain and open the `https://` URL.

## Documentation
| Task | File |
|---|---|
| T1 Requirements & Agile plan | [docs/01-requirements.md](docs/01-requirements.md) |
| T2 Content, privacy, ethics | [docs/02-content-privacy.md](docs/02-content-privacy.md) |
| T3 Design & UML | [docs/03-design.md](docs/03-design.md), [docs/diagrams/](docs/diagrams) |
| T4 Initial Bolt prompt | [docs/04-bolt-initial-prompt.md](docs/04-bolt-initial-prompt.md) |
| T6 Testing & traceability | docs/06-testing.md |
| T7 AI workflow & review | docs/07-ai-evidence.md |
| T8 Launch & reflection | docs/08-launch.md |

Agent instructions: [AGENTS.md](AGENTS.md).

## License
Code: MIT (see [LICENSE](LICENSE)). Personal text content © 2026 Alikhan Turugeldiyev, all rights reserved. Third-party licenses: React, Vite, Tailwind, React Router (MIT), lucide (ISC), Inter (OFL-1.1).
