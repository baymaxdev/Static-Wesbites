const REPO_BASE = "https://github.com/baymaxdev/Static-Wesbites/tree/main/";
const PAGES_BASE = "baymaxdev.github.io/Static-Wesbites/";

/**
 * Add new static websites here as you create folders in this repo.
 */
const PROJECTS = [
  {
    id: "kiroku",
    title: "KIROKU",
    category: "Catalog",
    date: "Dec 2025",
    pageCount: 6,
    path: "./KIROKU/",
    folder: "KIROKU",
    image: "./KIROKU/images/homePage1.jpg",
    imageAlt: "Atmospheric night illustration from the Kiroku homepage",
    description:
      "A six-page catalog bringing together Japanese anime and manga, Korean manhwa, and Chinese manhua, with an interactive finder, topic guide, and direct AniList links.",
    stack: ["HTML", "CSS", "JS"]
  }
];

// DOM refs
const filterGroupEl = document.getElementById("filter-group");
const projectListEl = document.getElementById("project-list");
const searchInputEl = document.getElementById("search-input");
const emptyStateEl = document.getElementById("empty-state");
const directoryCountEl = document.getElementById("directory-count");
const statCountEl = document.getElementById("stat-count");
const statPagesEl = document.getElementById("stat-pages");
const railClockEl = document.getElementById("rail-clock");

// Stage refs
const stageCodeEl = document.getElementById("stage-code");
const stageUrlEl = document.getElementById("stage-url");
const stageImageLinkEl = document.getElementById("stage-image-link");
const stageImageEl = document.getElementById("stage-image");
const stageKickerEl = document.getElementById("stage-kicker");
const stageTitleEl = document.getElementById("stage-title");
const stageDescEl = document.getElementById("stage-desc");
const specDirEl = document.getElementById("spec-dir");
const specPagesEl = document.getElementById("spec-pages");
const specStackEl = document.getElementById("spec-stack");
const stageOpenEl = document.getElementById("stage-open");
const stageInspectBtn = document.getElementById("stage-inspect");
const stageSourceEl = document.getElementById("stage-source");

// Drawer refs
const drawerEl = document.getElementById("inspector");
const drawerTitleEl = document.getElementById("drawer-title");
const drawerExternalEl = document.getElementById("drawer-external");
const drawerCloseBtn = document.getElementById("drawer-close");
const previewIframeEl = document.getElementById("preview-iframe");
const iframeShellEl = document.getElementById("iframe-shell");
const vpButtons = document.querySelectorAll(".vp-btn");

// Command palette refs
const cmdTriggerBtn = document.getElementById("cmd-trigger");
const cmdModalEl = document.getElementById("cmd-palette");
const cmdInputEl = document.getElementById("cmd-input");
const cmdResultsEl = document.getElementById("cmd-results");

let activeCategory = "All";
let searchQuery = "";
let selectedId = PROJECTS[0] ? PROJECTS[0].id : null;

function pad2(n) {
  return String(n).padStart(2, "0");
}

function getSourceUrl(project) {
  return `${REPO_BASE}${encodeURIComponent(project.folder)}`;
}

function updateClock() {
  const now = new Date();
  railClockEl.textContent = [
    pad2(now.getHours()),
    pad2(now.getMinutes()),
    pad2(now.getSeconds())
  ].join(":");
}

function renderTelemetry() {
  statCountEl.textContent = pad2(PROJECTS.length);
  const totalPages = PROJECTS.reduce((acc, p) => acc + (p.pageCount || 1), 0);
  statPagesEl.textContent = pad2(totalPages);
}

function selectStage(project, index) {
  selectedId = project.id;
  stageCodeEl.textContent = `${pad2(index + 1)} / ${project.category.toUpperCase()}`;
  stageUrlEl.textContent = `${PAGES_BASE}${project.folder}/`;
  stageImageLinkEl.href = project.path;
  stageImageLinkEl.setAttribute("aria-label", `Open ${project.title}`);
  stageImageEl.src = project.image;
  stageImageEl.alt = project.imageAlt;
  stageKickerEl.textContent = `SELECTED ENTRY · ${project.date.toUpperCase()}`;
  stageTitleEl.textContent = project.title;
  stageDescEl.textContent = project.description;
  specDirEl.textContent = `/${project.folder}/`;
  specPagesEl.textContent = `${pad2(project.pageCount)} HTML`;
  specStackEl.textContent = project.stack.join(" / ");
  stageOpenEl.href = project.path;
  stageSourceEl.href = getSourceUrl(project);
}

function openInspector(project) {
  drawerTitleEl.textContent = project.title;
  drawerExternalEl.href = project.path;
  previewIframeEl.src = project.path;
  drawerEl.hidden = false;
  document.body.style.overflow = "hidden";
  drawerCloseBtn.focus();
}

function closeInspector() {
  drawerEl.hidden = true;
  previewIframeEl.src = "about:blank";
  document.body.style.overflow = "";
}

function openCmdPalette() {
  cmdModalEl.hidden = false;
  cmdInputEl.value = "";
  renderCmdResults("");
  cmdInputEl.focus();
}

function closeCmdPalette() {
  cmdModalEl.hidden = true;
}

function renderCmdResults(query) {
  const q = query.trim().toLowerCase();
  cmdResultsEl.innerHTML = "";

  const matches = PROJECTS.filter((p) => {
    if (!q) return true;
    return `${p.title} ${p.category} ${p.folder} ${p.stack.join(" ")}`
      .toLowerCase()
      .includes(q);
  });

  matches.forEach((project) => {
    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "cmd-item";
    openBtn.innerHTML = `
      <span class="cmd-item-title">${project.title} — Open Live</span>
      <span class="cmd-item-sub">/${project.folder}/ &#8599;</span>
    `;
    openBtn.addEventListener("click", () => {
      window.location.href = project.path;
    });

    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "cmd-item";
    inspectBtn.innerHTML = `
      <span class="cmd-item-title">${project.title} — Inspect in Drawer</span>
      <span class="cmd-item-sub">LIVE PREVIEW</span>
    `;
    inspectBtn.addEventListener("click", () => {
      closeCmdPalette();
      openInspector(project);
    });

    cmdResultsEl.append(openBtn, inspectBtn);
  });

  if (matches.length === 0) {
    const empty = document.createElement("div");
    empty.className = "cmd-item";
    empty.innerHTML = `<span class="cmd-item-sub">No matching projects</span>`;
    cmdResultsEl.appendChild(empty);
  }
}

function renderFilters() {
  const counts = { All: PROJECTS.length };
  PROJECTS.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });

  filterGroupEl.innerHTML = "";
  Object.keys(counts).forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.setAttribute("aria-pressed", String(cat === activeCategory));
    btn.innerHTML = `<span>${cat}</span><span>${pad2(counts[cat])}</span>`;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderFilters();
      renderIndex();
    });
    filterGroupEl.appendChild(btn);
  });
}

function matchesSearch(project) {
  const catOk = activeCategory === "All" || project.category === activeCategory;
  if (!catOk) return false;
  if (!searchQuery) return true;
  return [project.title, project.category, project.description, project.stack.join(" ")]
    .join(" ")
    .toLowerCase()
    .includes(searchQuery);
}

function renderIndex() {
  const filtered = PROJECTS.filter(matchesSearch);
  projectListEl.innerHTML = "";
  directoryCountEl.textContent =
    filtered.length === 1 ? "01 ENTRY" : `${pad2(filtered.length)} ENTRIES`;

  if (filtered.length === 0) {
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;

  filtered.forEach((project, idx) => {
    const row = document.createElement("div");
    row.className = `index-row${project.id === selectedId ? " is-active" : ""}`;
    row.setAttribute("role", "listitem");
    row.tabIndex = 0;

    row.innerHTML = `
      <span class="col-num">${pad2(idx + 1)}</span>
      <span class="col-title">${project.title}</span>
      <span class="col-cat">${project.category}</span>
      <span class="col-stack">${project.stack.join(" / ")}</span>
      <span class="col-date">${project.date}</span>
    `;

    const actions = document.createElement("div");
    actions.className = "col-actions";

    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "row-btn";
    inspectBtn.textContent = "INSPECT";
    inspectBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openInspector(project);
    });

    const openLink = document.createElement("a");
    openLink.href = project.path;
    openLink.className = "row-link";
    openLink.innerHTML = "OPEN &#8599;";
    openLink.addEventListener("click", (e) => e.stopPropagation());

    actions.append(inspectBtn, openLink);
    row.appendChild(actions);

    const activate = () => {
      selectStage(project, idx);
      projectListEl
        .querySelectorAll(".index-row")
        .forEach((r) => r.classList.remove("is-active"));
      row.classList.add("is-active");
    };

    row.addEventListener("click", activate);
    row.addEventListener("mouseenter", activate);
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activate();
      }
    });

    projectListEl.appendChild(row);
  });
}

// Event bindings
searchInputEl.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderIndex();
});

stageInspectBtn.addEventListener("click", () => {
  const current = PROJECTS.find((p) => p.id === selectedId) || PROJECTS[0];
  if (current) openInspector(current);
});

drawerCloseBtn.addEventListener("click", closeInspector);
drawerEl.querySelectorAll("[data-close-drawer]").forEach((el) => {
  el.addEventListener("click", closeInspector);
});

vpButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    iframeShellEl.dataset.vp = btn.dataset.vp;
    vpButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  });
});

cmdTriggerBtn.addEventListener("click", openCmdPalette);
cmdModalEl.querySelectorAll("[data-close-cmd]").forEach((el) => {
  el.addEventListener("click", closeCmdPalette);
});
cmdInputEl.addEventListener("input", (e) => renderCmdResults(e.target.value));

document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdModalEl.hidden) openCmdPalette();
    else closeCmdPalette();
  } else if (e.key === "Escape") {
    if (!cmdModalEl.hidden) closeCmdPalette();
    else if (!drawerEl.hidden) closeInspector();
    else if (searchQuery) {
      searchQuery = "";
      searchInputEl.value = "";
      renderIndex();
    }
  }
});

// Init
updateClock();
setInterval(updateClock, 1000);
renderTelemetry();
renderFilters();
if (PROJECTS.length > 0) {
  selectStage(PROJECTS[0], 0);
}
renderIndex();
