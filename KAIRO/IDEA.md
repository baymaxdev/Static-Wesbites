# KAIRO (`回路`) — Interactive Terminal & Mini Desktop OS

> **Etymology:** Japanese *kairo* (`回路`), meaning *circuit* or *pathway*.
> **Naming rules applied:** 5 letters / 2 syllables (passes the Terminal Test: `guest@kairo:~$`), real technical/material etymology matching the restraint of `KIROKU` (`記録`), zero generic SaaS suffixes (`-ify`, `-ly`, `CyberOS`).
> *(Backup candidates if you ever want to rename: `SHIKI`, `LATHE`, `KADEN`.)*

---

## 1. Concept

**KAIRO** is a browser-based interactive Unix-style terminal that doubles as a lightweight mini desktop OS. Visitors land directly in a working command prompt where they can explore a virtual filesystem, run real commands, switch hardware-inspired color themes, launch draggable mini-windows (Notes, About, Project Launcher, a tiny terminal game), and jump straight to other sites in this archive (e.g., `open kiroku`).

Unlike a static portfolio page, KAIRO treats the browser like a small, tactile computer.

---

## 2. Stack & Architecture (Why Vite)

- **Framework / Build Tool:** **Vite** (Vanilla JavaScript or TypeScript — decide before Milestone 1).
- **Why Vite over Astro here:** Astro is built for content-heavy static pages and blogs with minimal client-side JS. KAIRO is the opposite: it is a stateful, interactive client-side application (command parser, virtual filesystem tree, keyboard history, tab-completion, window z-index & drag state). Vite gives instant HMR, clean ES module organization, zero framework bloat, and outputs a static `dist/` folder that works seamlessly on GitHub Pages.
- **GitHub Pages Subfolder Deployment:**
  - Set `base: './'` in `vite.config.js` so all asset paths resolve cleanly under `https://baymaxdev.github.io/Static-Wesbites/KAIRO/`.
  - Keep source code clean (`src/`, `index.html`, `package.json`) and deploy via a GitHub Actions workflow (or build into a clean subfolder output).

### Planned Module Structure

```text
KAIRO/
├── IDEA.md
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js              # Boot sequence & app initialization
    ├── styles/
    │   ├── base.css         # Tokens, themes, typography, reduced-motion
    │   ├── terminal.css     # Prompt, output stream, cursor
    │   └── windows.css      # Draggable mini-OS window frames
    ├── shell/
    │   ├── parser.js        # Tokenizes input (command, args, flags)
    │   ├── commands.js      # Registry of built-in commands
    │   ├── history.js       # Up/Down arrow history + localStorage
    │   └── autocomplete.js  # Tab completion for commands & file paths
    ├── fs/
    │   └── vfs.js           # Virtual filesystem tree (/home/guest, projects, notes)
    └── apps/
        ├── windowManager.js # Drag, focus/z-index, minimize, close
        └── miniApps.js      # About card, Scratchpad (localStorage), ASCII mini-game
```

---

## 3. Visual Direction

To stay completely distinct from both the main archive (`Warm Obsidian & Venetian Crimson`) and `KIROKU` (`Night-Sky Navy & Sakura Rose`):

- **Default Theme (`amber`):** Matte hardware charcoal (`#12110F`) with warm phosphor amber (`#F2A93B`) primary text and muted brass-brown (`#8E7652`) secondary output — inspired by vintage Braun/DEC amber CRT terminals.
- **Switchable Themes (`theme <name>`):**
  - `amber` — Warm phosphor amber on matte charcoal (default)
  - `phosphor` — Classic soft terminal green on deep black
  - `paper` — High-contrast monochrome light mode (e-ink / Swiss manual)
  - `ice` — Crisp steel-blue technical console
- **Typography:** A dedicated coding monospace (`JetBrains Mono` or `IBM Plex Mono`) with `tabular-nums`, proper line-height (`1.6`), and an optional subtle scanline effect (`crt on` / `crt off`) that automatically disables under `prefers-reduced-motion`.
- **Accessibility:** Full keyboard-first operation, focus management when opening/closing draggable windows, semantic `<main>`, high contrast (`≥4.5:1`) across all 4 themes.

---

## 4. Core Command Set & Features

### Phase 1 — Shell Essentials
- `help` — Lists available commands with short descriptions
- `ls [path]` / `cd <dir>` / `pwd` / `tree` — Navigate the virtual filesystem
- `cat <file>` — Print file contents (`about.txt`, `skills.md`, `contact.txt`, `projects/kiroku.txt`)
- `clear` — Clears terminal output
- `whoami` / `date` / `echo <text>` — Classic shell utilities
- `neofetch` — Displays a custom ASCII emblem for KAIRO + browser/viewport info
- `open <project>` — Opens another site in this archive (e.g., `open kiroku`, `open archive`)

### Phase 2 — Power-User Polish
- **Command History:** `ArrowUp` / `ArrowDown` cycling through previous commands
- **Tab Autocomplete:** Pressing `Tab` completes command names and virtual file/folder paths
- **Themes:** `theme list` and `theme <amber|phosphor|paper|ice>` (saved in `localStorage`)
- **Custom Prompts & Aliases:** e.g., `ll`, `cls`, `?`

### Phase 3 — Mini Desktop OS Layer
- `win <app>` (or top status-bar launchers) opens draggable, focusable windows on top of the terminal:
  - `win notes` — Persistent sticky-note scratchpad backed by `localStorage`
  - `win projects` — Visual project launcher window linked to your `All-Websites` builds
  - `win snake` (or `win life`) — Tiny playable terminal/canvas mini-game
- Keyboard-accessible close (`Esc`) and clean mobile fallback (windows stack fullscreen on narrow viewports).

---

## 5. Co-Building Roadmap (You + AI)

Because the main homepage and `KIROKU` were built primarily by AI, **KAIRO is meant to be built together** so you get hands-on experience with Vite, modular JS, and DOM/state design:

| Milestone | What You Build Hands-On | How AI Assists |
| :--- | :--- | :--- |
| **1. Vite Setup & Boot** | Run `npm create vite@latest`, configure `base: './'`, wire up the prompt input & output log | Explain Vite config, review structure, help debug any setup issues |
| **2. Virtual FS & Parser** | Write `vfs.js` (nested JS object for folders/files) and `parser.js` (`split`, flags, `cd`/`ls`/`cat`) | Pair-program edge cases (`..`, relative paths, unknown commands) |
| **3. UX Polish & Themes** | Add `ArrowUp`/`ArrowDown` history, `Tab` completion, and CSS custom-property themes | Audit contrast, keyboard accessibility, and responsive behavior |
| **4. Mini Window Manager** | Build pointer-drag window positioning and z-index focus stacking | Help structure clean state & mobile fallback |
| **5. Ship to Archive** | Build, test on mobile/desktop, register `KAIRO` in root `projects.js` and `README.md` | Design KAIRO's custom SVG exhibition card & verify GitHub Pages deploy |

---

## 6. Open Decisions Before Writing Code

1. **JavaScript or TypeScript?** (Vanilla JS is faster to start; TypeScript is great practice if you want typed commands/VFS.)
2. **Start straight in the terminal or show a 1-second boot sequence?** (Boot sequence can be skipped with any key.)
3. **Which mini-app sounds most fun for Milestone 4?** (`notes`, `projects`, `snake`, or `music/ambient`?)
