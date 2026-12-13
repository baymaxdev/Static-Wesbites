const REPO_BASE = "https://github.com/baymaxdev/Static-Wesbites/tree/main/";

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
    image: "./assets/kiroku-card.svg",
    imageAlt: "KIROKU brand cover featuring its four-medium shelf emblem for Anime, Manga, Manhwa, and Manhua",
    description:
      "A six-page catalog bringing together Japanese anime and manga, Korean manhwa, and Chinese manhua, with an interactive finder, topic guide, and direct AniList search links.",
    stack: ["HTML", "CSS", "JavaScript"]
  }
];

const filterGroupEl = document.getElementById("filter-group");
const projectListEl = document.getElementById("project-list");
const searchInputEl = document.getElementById("search-input");
const emptyStateEl = document.getElementById("empty-state");
const directoryCountEl = document.getElementById("directory-count");

// Stage elements
const stageImageLinkEl = document.getElementById("stage-image-link");
const stageImageEl = document.getElementById("stage-image");
const stageMetaEl = document.getElementById("stage-meta");
const stageTitleEl = document.getElementById("stage-title");
const stageDescEl = document.getElementById("stage-desc");
const stageStackEl = document.getElementById("stage-stack");
const stageOpenEl = document.getElementById("stage-open");
const stageInspectBtn = document.getElementById("stage-inspect");
const stageSourceEl = document.getElementById("stage-source");

// Drawer elements
const drawerEl = document.getElementById("inspector");
const drawerTitleEl = document.getElementById("drawer-title");
const drawerUrlEl = document.getElementById("drawer-url");
const drawerExternalEl = document.getElementById("drawer-external");
const drawerCloseBtn = document.getElementById("drawer-close");
const previewIframeEl = document.getElementById("preview-iframe");
const iframeShellEl = document.getElementById("iframe-shell");
const vpButtons = document.querySelectorAll(".vp-btn");

// Command palette elements
const cmdTriggerBtn = document.getElementById("cmd-trigger");
const cmdModalEl = document.getElementById("cmd-palette");
const cmdInputEl = document.getElementById("cmd-input");
const cmdResultsEl = document.getElementById("cmd-results");

const params = new URLSearchParams(window.location.search);
let activeCategory = params.get("category") || "All";
let searchQuery = (params.get("q") || "").trim().toLowerCase();
let selectedId = PROJECTS[0] ? PROJECTS[0].id : null;
let lastFocusedEl = null;

if (searchQuery) {
  searchInputEl.value = params.get("q");
}

function getSourceUrl(project) {
  return `${REPO_BASE}${encodeURIComponent(project.folder)}`;
}

function syncUrlState() {
  const next = new URLSearchParams();
  if (activeCategory !== "All") next.set("category", activeCategory);
  if (searchQuery) next.set("q", searchQuery);
  const query = next.toString();
  const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState(null, "", nextUrl);
}

function selectStage(project) {
  selectedId = project.id;
  stageImageLinkEl.href = project.path;
  stageImageLinkEl.setAttribute("aria-label", `Open ${project.title}`);
  stageImageEl.src = project.image;
  stageImageEl.alt = project.imageAlt;
  const pageLabel = project.pageCount === 1 ? "1 page" : `${project.pageCount} pages`;
  stageMetaEl.textContent = `${project.category}, ${pageLabel}, ${project.date}`;
  stageTitleEl.textContent = project.title;
  stageDescEl.textContent = project.description;
  stageStackEl.textContent = project.stack.join(", ");
  stageOpenEl.href = project.path;
  stageSourceEl.href = getSourceUrl(project);
}

function openInspector(project) {
  lastFocusedEl = document.activeElement;
  drawerTitleEl.textContent = project.title;
  drawerUrlEl.textContent = `/${project.folder}/`;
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
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
}

function openCmdPalette() {
  lastFocusedEl = document.activeElement;
  cmdModalEl.hidden = false;
  cmdInputEl.value = "";
  renderCmdResults("");
  cmdInputEl.focus();
}

function closeCmdPalette() {
  cmdModalEl.hidden = true;
  if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
    lastFocusedEl.focus();
  }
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
    openBtn.setAttribute("role", "option");
    openBtn.innerHTML = `
      <span class="cmd-item-title">Open ${project.title}</span>
      <span class="cmd-item-sub">/${project.folder}/</span>
    `;
    openBtn.addEventListener("click", () => {
      window.location.href = project.path;
    });

    const inspectBtn = document.createElement("button");
    inspectBtn.type = "button";
    inspectBtn.className = "cmd-item";
    inspectBtn.setAttribute("role", "option");
    inspectBtn.innerHTML = `
      <span class="cmd-item-title">Preview ${project.title}</span>
      <span class="cmd-item-sub">Live inspector</span>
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
    empty.innerHTML = `<span class="cmd-item-sub">No matching websites</span>`;
    cmdResultsEl.appendChild(empty);
  }
}

function renderFilters() {
  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  if (!categories.includes(activeCategory)) {
    activeCategory = "All";
  }

  filterGroupEl.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", String(cat === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = cat;
      syncUrlState();
      renderFilters();
      renderDirectory();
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

function renderDirectory() {
  const filtered = PROJECTS.filter(matchesSearch);
  projectListEl.innerHTML = "";
  directoryCountEl.textContent =
    filtered.length === 1 ? "1 site" : `${filtered.length} sites`;

  if (filtered.length === 0) {
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;

  filtered.forEach((project) => {
    const li = document.createElement("li");
    li.className = `project-item${project.id === selectedId ? " is-active" : ""}`;

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = "item-select";
    selectBtn.innerHTML = `
      <span class="item-title">${project.title}</span>
      <span class="item-category">${project.category}</span>
    `;
    selectBtn.addEventListener("click", () => {
      selectStage(project);
      projectListEl
        .querySelectorAll(".project-item")
        .forEach((el) => el.classList.remove("is-active"));
      li.classList.add("is-active");
    });

    const stack = document.createElement("span");
    stack.className = "item-stack";
    stack.textContent = project.stack.join(", ");

    const date = document.createElement("span");
    date.className = "item-date";
    date.textContent = project.date;

    const actions = document.createElement("div");
    actions.className = "item-actions";

    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "item-action-subtle";
    previewBtn.textContent = "Preview";
    previewBtn.addEventListener("click", () => openInspector(project));

    const openLink = document.createElement("a");
    openLink.href = project.path;
    openLink.className = "item-action-primary";
    openLink.textContent = "Open";

    actions.append(previewBtn, openLink);
    li.append(selectBtn, stack, date, actions);
    projectListEl.appendChild(li);
  });
}

// Event bindings
searchInputEl.addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  syncUrlState();
  renderDirectory();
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
    else if (searchQuery || activeCategory !== "All") {
      searchQuery = "";
      activeCategory = "All";
      searchInputEl.value = "";
      syncUrlState();
      renderFilters();
      renderDirectory();
    }
  }
});

// Init
renderFilters();
if (PROJECTS.length > 0) {
  selectStage(PROJECTS[0]);
}
renderDirectory();
