# Changelog

All notable changes to **Tools CLI** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-27

### Added
- **25 interactive CLI tool workspaces**: Git, GitHub CLI (`gh`), Lazygit, Ollama, Gemini CLI, Python & Pip, FFmpeg, `yt-dlp`, theHarvester, Linux Commands, `locker`, Cloudflared, Nmap, ImageMagick, ADB, `scrcpy`, Node & npm, Vercel CLI, `fzf`, `zoxide`, `ripgrep`, `eza`, `bat`, Starship, and More CLI Utilities (`jq`, `curl`, `docker`, `tmux`).
- **Dedicated Search Page (`/search`)** with clean results layout, live query count, and instant routing from the header search input across all pages.
- **Category Bar Below Navbar** (`All`, `VCS`, `AI`, `Media`, `Utilities`, `Information Gathering`).
- **Tablet & Mobile Responsive Layout** with slide-out sidebar drawer (`<= 1024px`), backdrop, keyboard `Escape` close, and tuned `2x2` flowcharts and grids.
- **Redesigned Donate Page (`/donate`)** featuring a two-column builder, sticky live contribution summary, UPI/QR, Card (3D flip), PayPal checkout panel, simulator, Backer Certificate, and Sponsor Wall.
- **Repository Governance & CI**: GitHub Actions CI (`lint` + `build`), Dependabot config, structured YAML issue templates, PR template, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md`.
- **Shared `ToolIcon` Component** in `src/components/icons.jsx` eliminating duplicate icon switches.
- **Updated Sitemap** (`public/sitemap.xml`) covering all routes and CLI tools.

### Fixed
- Resolved ESLint errors in `src/components/LegalPopup.jsx` (unused `React` import and synchronous `setState` in `useEffect`).
- Updated JSON-LD `SearchAction` target URL in `index.html` to point to `/search?q={search_term_string}`.
- Updated `package.json` metadata (`name`, `version`, `description`, `repository`, `homepage`, `bugs`, `license`).
