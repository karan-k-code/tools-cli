# Contributing to Tools CLI

Thank you for considering contributing to **Tools CLI**! Every bug report, UI improvement, documentation fix, and new CLI tool proposal helps make this workspace better for everyone.

## Table of Contents

- [Local Setup](#local-setup)
- [Branch & Commit Conventions](#branch--commit-conventions)
- [Adding a New CLI Tool](#adding-a-new-cli-tool)
- [Pull Request Checklist](#pull-request-checklist)

---

## Local Setup

1. Fork the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/tools-cli.git
   cd tools-cli
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Before committing, verify lint and production build:
   ```bash
   npm run lint && npm run build
   ```

---

## Branch & Commit Conventions

Create a descriptive branch from `main`:

- `feat/<short-name>` — new features or pages
- `feat/add-<tool>` — adding a new CLI tool
- `fix/<short-name>` — bug fixes
- `docs/<short-name>` — documentation updates
- `chore/<short-name>` — tooling, CI, or maintenance

Use [Conventional Commits](https://www.conventionalcommits.org/):

```text
feat(tools): add jq CLI tool
fix(search): preserve focus when typing in header search
docs: update README tool list
ci: add ESLint and Vite build workflow
```

---

## Adding a New CLI Tool

1. **Create the tool module** in `src/data/tools/<toolId>.js`:
   ```javascript
   export const mytool = {
     id: "mytool",
     name: "My Tool",
     category: "Utilities", // VCS | AI | Media | Utilities | Information Gathering
     color: "#38bdf8",
     accentClass: "mytool-accent",
     github: "https://github.com/org/mytool",
     tagline: "One-line summary of the tool.",
     description: "Clear overview of what the tool does.",
     install: {
       windows: "winget install ...",
       mac: "brew install ...",
       linux: "sudo apt install ...",
     },
     visualConcept: {
       title: "Workflow Title",
       steps: [
         { name: "Step 1", desc: "...", status: "modified" },
         { name: "Step 2", desc: "...", status: "staged" },
         { name: "Step 3", desc: "...", status: "committed" },
         { name: "Step 4", desc: "...", status: "remote" },
       ],
     },
     interactiveBuilder: {
       title: "My Tool Builder",
       description: "Configure and generate commands.",
       options: [
         {
           id: "action",
           label: "Action",
           type: "select", // select | text | boolean
           defaultValue: "run",
           choices: [{ value: "run", label: "Run" }],
         },
       ],
       generator: (opts) => ({
         command: `mytool ${opts.action}`,
         explanation: [{ part: "mytool", desc: "Runs the CLI tool." }],
       }),
       simulatedOutput: () => "Done!",
     },
     cheatsheets: [
       {
         title: "Common Commands",
         icon: "⚡",
         commands: [{ cmd: "mytool --help", desc: "Show usage help." }],
       },
     ],
   };
   ```
   > **Note:** Supported option `type` values are `"select"`, `"text"`, and `"boolean"`. Use `choices` (not `options`) and `defaultValue` (not `default`).

2. **Register the tool** in `src/data/toolsData.js` (import and add to `toolsData`).
3. **Add accent color variables** in `src/index.css`:
   ```css
   --mytool-color: #38bdf8;
   .mytool-accent {
     --accent-color: var(--mytool-color);
     --accent-glow: rgba(56, 189, 248, 0.25);
   }
   ```
4. **Map the tool icon** inside `ToolIcon` in `src/components/icons.jsx`.
5. **Update SEO sitemap** by adding `<url>` to `public/sitemap.xml`.

---

## Pull Request Checklist

- Ensure `npm run lint` passes with **0 errors**.
- Ensure `npm run build` succeeds cleanly.
- Test responsive behavior on desktop, tablet (`768px–1024px`), and mobile (`<= 640px`) for UI changes.
- Reference any related issue (e.g., `Closes #123`).
