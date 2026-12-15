# Static Websites

A personal archive of the static HTML, CSS, and JavaScript websites I build over time. Everything here runs directly in the browser with no backend server and is hosted together through GitHub Pages.

**Live Archive:** https://baymaxdev.github.io/Static-Wesbites/

## Projects & Progress

| # | Project | Description | Stack | Status | Live |
| - | ------- | ----------- | ----- | ------ | ---- |
| 01 | [KIROKU](./KIROKU/) | Six-page anime, manga, manhwa, and manhua catalog with an interactive finder and AniList links. | HTML, CSS, JS | Live | [Open](https://baymaxdev.github.io/Static-Wesbites/KIROKU/) |
| 02 | [KAIRO](./KAIRO/) | Interactive Unix-style browser terminal and mini desktop OS with a virtual filesystem and draggable windows. | Vite, HTML, CSS, JS | Coming soon | [Concept](https://baymaxdev.github.io/Static-Wesbites/KAIRO/) |

## Repository Layout

```text
.
├── index.html      # Main archive page (links to every project)
├── styles.css      # Styling for the main index
├── projects.js     # Project registry, filters, search, and live preview drawer
├── assets/         # Exhibition cards and saved artwork
├── KIROKU/         # Standalone static catalog project
└── KAIRO/          # Next project concept & build workspace
```

## Adding a New Website

1. Create a new subfolder at the root with its own `index.html` and assets (or Vite static build).
2. Add an entry for it to the `PROJECTS` array in `projects.js`.
3. Commit and push to `main`. GitHub Pages publishes both the new subfolder and the updated index automatically.

---

<sub>**AI Transparency:** The main archive homepage was built with Google Antigravity, and AI assistance was also used in building KIROKU. Upcoming projects (starting with KAIRO) are being developed hands-on alongside AI pair programming.</sub>
