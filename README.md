<div align="center">

# 💻 Tools CLI — Interactive CLI Companion

**Configure, understand, and simulate 25+ developer command-line tools in a fast, dark-themed web workspace.**

[![CI](https://github.com/karan-k-code/tools-cli/actions/workflows/ci.yml/badge.svg)](https://github.com/karan-k-code/tools-cli/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/Live-tools--cli.konshu.in-a855f7?style=flat-square&logo=vercel&logoColor=white)](https://tools-cli.konshu.in)
[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-38bdf8?style=flat-square)](./CONTRIBUTING.md)

[Live App](https://tools-cli.konshu.in) · [Report a Bug](https://github.com/karan-k-code/tools-cli/issues/new?template=bug_report.yml) · [Propose a Tool](https://github.com/karan-k-code/tools-cli/issues/new?template=new_tool.yml) · [Contributing](./CONTRIBUTING.md)

</div>

---

## ✨ Overview

**Tools CLI** helps developers learn and configure everyday CLI utilities without memorizing dozens of flags. Pick a tool, adjust options interactively, inspect flag-by-flag explanations, run simulated terminal output, copy commands with one click, and bookmark your favorites locally.

---

## 🚀 Supported CLI Tools (25)

| Category | Tools |
| --- | --- |
| **VCS** | Git, GitHub CLI (`gh`), Lazygit |
| **AI** | Ollama, Gemini CLI, Python & Pip |
| **Media** | FFmpeg, `yt-dlp` |
| **Information Gathering** | theHarvester |
| **Utilities** | Linux Commands, `locker`, Cloudflared, Nmap, ImageMagick, ADB, `scrcpy`, Node & npm, Vercel CLI, `fzf`, `zoxide`, `ripgrep`, `eza`, `bat`, Starship, More CLI Utilities (`jq`, `curl`, `docker`, `tmux`) |

---

## 🎨 Core Features

- **Interactive Command Builder** — Dynamically generate real-time commands using dropdowns, text fields, and toggles.
- **Flag-by-Flag Explanations** — Clear breakdowns explaining every subcommand, option, and argument.
- **Simulated Terminal Console** — Preview realistic ANSI-styled terminal output right inside the browser.
- **Dedicated Search Page (`/search`)** — Header search bar routes cleanly from any page to a focused results view.
- **Category Filtering Bar** — Quickly filter tools by category (`All`, `VCS`, `AI`, `Media`, `Utilities`, `Information Gathering`) right below the navbar.
- **Responsive Desktop, Tablet & Mobile Layout** — Sticky sidebar on desktop, slide-out drawer on tablet/mobile (`<= 1024px`).
- **Favorites & Bookmarks** — Save custom generated commands locally via `localStorage`.
- **CLI Knowledge Quiz (`/quiz`)** — Test your command-line skills interactively.
- **Dynamic SEO & Clean Routing** — `BrowserRouter` clean paths, sitemap, and per-page metadata via the `useSEO` hook.
- **Support / Donate Page (`/donate`)** — Two-column sponsorship builder with UPI/QR, Card, PayPal, and Backer Certificate.
- **Clipboard Fallback** — Works cleanly even on insecure HTTP LAN URLs where `navigator.clipboard` is restricted.

---

## 📂 Project Structure

```text
.
├── .github/
│   ├── workflows/ci.yml           # Automated ESLint + Vite build CI
│   ├── ISSUE_TEMPLATE/            # Structured bug, feature & new-tool forms
│   ├── PULL_REQUEST_TEMPLATE.md   # Standardized PR checklist
│   └── dependabot.yml             # Weekly npm & Actions dependency updates
├── public/
│   ├── robots.txt
│   └── sitemap.xml                # Updated URL index for all routes & tools
├── src/
│   ├── App.jsx                    # Main layout, routing, header search & category bar
│   ├── index.css                  # Theme tokens, tool accent classes & responsive layout
│   ├── main.jsx                   # React root wrapped in BrowserRouter
│   ├── hooks/
│   │   └── useSEO.js              # Modular SEO meta & JSON-LD hook
│   ├── components/
│   │   ├── Sidebar.jsx            # Desktop sidebar / tablet & mobile drawer
│   │   ├── DashboardHome.jsx      # Overview hero, stats, tool grid & bookmarks
│   │   ├── SearchPage.jsx         # Clean dedicated /search results page
│   │   ├── ToolDetail.jsx         # Builder, visual flowchart, cheatsheets & console
│   │   ├── Console.jsx            # Terminal output simulator
│   │   ├── Quiz.jsx               # CLI knowledge quiz
│   │   ├── Donate.jsx             # Two-column sponsorship page
│   │   ├── donate/                # UPI, Card, Simulator, Certificate & Sponsor Wall
│   │   ├── icons.jsx              # Shared ToolIcon & GithubIcon components
│   │   ├── LegalPopup.jsx         # First-visit legal acknowledgement dialog
│   │   ├── About.jsx / Footer.jsx / Terms.jsx / Privacy.jsx / Disclaimer.jsx
│   │   └── css/                   # Component-scoped stylesheets
│   └── data/
│       ├── tools/                 # One modular file per CLI tool (25 tools)
│       └── toolsData.js           # Aggregated tool exports & quiz questions
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

---

## 💻 Local Development

### Prerequisites

- **Node.js** v20+ (CI runs on Node 22)
- **npm** v10+

### Quick Start

```bash
git clone https://github.com/karan-k-code/tools-cli.git
cd tools-cli
npm install
npm run dev
```

Open the local URL displayed in your terminal (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run lint` | Run ESLint across the repository |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🛠️ Adding a New CLI Tool

See the full step-by-step instructions in [CONTRIBUTING.md](./CONTRIBUTING.md#adding-a-new-cli-tool):

1. Create `src/data/tools/<tool-id>.js` exporting the tool config object.
2. Import and append it to `toolsData` in `src/data/toolsData.js`.
3. Add `--<tool-id>-color` and `.<tool-id>-accent` in `src/index.css`.
4. Add an icon case to `ToolIcon` in `src/components/icons.jsx`.
5. Add the route entry to `public/sitemap.xml`.
6. Run `npm run lint && npm run build`.

---

## 🌐 Deployment

Configured for **Vercel** SPA routing via `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Push to `main` or run `vercel` to deploy.

---

## 🤝 Contributing & Governance

- Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.
- Follow our [Code of Conduct](./CODE_OF_CONDUCT.md).
- Report security issues privately per [SECURITY.md](./SECURITY.md).
- Review release history in [CHANGELOG.md](./CHANGELOG.md).

---

## 📝 License

Distributed under the **MIT License**. See [LICENSE](./LICENSE) for details.
