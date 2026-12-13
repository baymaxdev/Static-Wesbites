# Static Websites

A personal archive of the static HTML, CSS, and JavaScript websites I build over time. Everything here runs directly in the browser with no build step and is hosted together through GitHub Pages.

**Live Archive:** https://baymaxdev.github.io/Static-Wesbites/

## Projects & Progress

| # | Project | Description | Stack | Live |
| - | ------- | ----------- | ----- | ---- |
| 01 | [KIROKU](./KIROKU/) | Six-page anime, manga, manhwa, and manhua catalog with an interactive finder and AniList links. | HTML, CSS, JS | [Open](https://baymaxdev.github.io/Static-Wesbites/KIROKU/) |

## Repository Layout

```text
.
├── index.html      # Main archive page (links to every project)
├── styles.css      # Styling for the main index
├── projects.js     # Project registry, filters, search, and live preview drawer
└── KIROKU/         # Standalone project folder
```

## Adding a New Website

1. Create a new subfolder at the root with its own `index.html` and assets.
2. Add an entry for it to the `PROJECTS` array in `projects.js`.
3. Commit and push to `main`. GitHub Pages publishes both the new subfolder and the updated index automatically.
