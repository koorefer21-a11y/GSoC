# GSoC Haven
 
> **Unofficial Community Resource:** GSoC Haven is an independent open-source preparation tool built for students and contributors. It has **no official affiliation, endorsement, or relation with Google or Google Summer of Code (GSoC)**.  

**GSoC Haven** helps aspiring contributors discover **2024–2026 & repeated GSoC organizations**, filter repositories by **tech stack**, **program year**, and **live activity**, explore **past GSoC projects**, and jump directly into **open issues**—all without needing a database.

---  

## Features

- **Old GSoC Project & Org Finder (2024–2026):** Browse long-running, repeated GSoC organizations and filter by tech stack (`Python`, `TypeScript`, `React`, `C++`, `Rust`, `Go`, `Kotlin`, `Docker`, `PyTorch`, etc.), program year, category, and 3+ year streaks.
- **GSoC 2027 Timeline & Live Countdown:** Track every major 2027 milestone with a live countdown to the February 18, 2027 accepted organizations announcement.
- **Live GitHub Sync & Open Issues:** Fetch real-time repository stars, open issue counts, and recent open issues directly from GitHub's public API (with 5-minute `sessionStorage` caching).
- **Beginner Launchpad — ECWoC (`winterofcode.xyz`):** Highlights [ECWoC (Winter of Code)](https://winterofcode.xyz) so first-time contributors can practice open source with dedicated mentors before GSoC begins.
- **Zero-DB Edge IP Rate Limiting:** Includes ready-to-deploy sliding-window IP rate-limiting middleware for both **Vercel Edge** (`middleware.js`) and **Cloudflare Pages** (`functions/_middleware.js`).

---

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS v4, Lucide Icons
- **Data:** Static curated archive (`src/data/gsocOrgs.js`) + GitHub REST API
- **Edge Security:** Vercel Edge Middleware (`middleware.js`) & Cloudflare Pages Functions (`functions/_middleware.js`)

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/NishantRana07/GSoC.git
cd GSoC

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev

# 4. Build for production
pnpm build
```

---

## Contributing — Welcome!

Contributions of all kinds are **warmly welcome**—whether this is your first open-source pull request or your fiftieth!

### Great Ways to Contribute
- **Add more GSoC organizations** (2024, 2025, 2026, or earlier repeated orgs) in [`src/data/gsocOrgs.js`](src/data/gsocOrgs.js).
- **Add past GSoC project ideas** or starter `good first issue` links for existing orgs.
- **Improve UI, accessibility, animations, or filters** in [`src/App.jsx`](src/App.jsx) and [`src/components/OrgModal.jsx`](src/components/OrgModal.jsx).
- **Fix bugs or improve documentation.**

### How to Submit a Pull Request

1. **Fork** this repository and clone your fork locally.
2. Create a new branch for your change:
   ```bash
   git checkout -b feat/add-my-org
   ```
3. Make your changes and test locally with `pnpm dev` and `pnpm build`.
4. Commit your changes with a clear message:
   ```bash
   git commit -m "feat: add <org-name> to GSoC archive"
   ```
5. Push your branch and open a **Pull Request** against `main`.

> **New to Open Source?** Check out **[ECWoC (winterofcode.xyz)](https://winterofcode.xyz)**—a beginner-friendly program where you can practice Git, issues, and pull requests with dedicated mentors!

---

## License

Open source and community-driven. Feel free to use, share, and improve!
