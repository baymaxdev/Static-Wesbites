const REPO_BASE = "https://github.com/baymaxdev/Static-Wesbites/tree/main/";
const PAGES_BASE = "baymaxdev.github.io/Static-Wesbites/";

/**
 * Register new static websites here as you add folders to this repository.
 * The first entry is automatically highlighted in the Featured Build section.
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
      "A six-page catalog bringing together Japanese anime and manga, Korean manhwa, and Chinese manhua. Includes an interactive finder, topic guide, and direct AniList search links.",
    stack: ["HTML", "CSS", "JavaScript"]
  }
];

const featuredSlotEl = document.getElementById("featured-slot");
const projectContainerEl = document.getElementById("project-container");
const filterGroupEl = document.getElementById("filter-group");
const searchInputEl = document.getElementById("search-input");
const emptyStateEl = document.getElementById("empty-state");
const directoryCountEl = document.getElementById("directory-count");
const statCountEl = document.getElementById("stat-count");
const statPagesEl = document.getElementById("stat-pages");
const statUpdatedEl = document.getElementById("stat-updated");
const heroPreviewBtn = document.getElementById("hero-preview-btn");
const viewButtons = document.querySelectorAll(".view-btn");

// Modal elements
const modalEl = document.getElementById("preview-modal");
const modalTitleEl = document.getElementById("modal-title");
const modalExternalEl = document.getElementById("modal-external");
const modalCloseBtn = document.getElementById("modal-close");
const previewIframeEl = document.getElementById("preview-iframe");
const iframeWrapEl = document.getElementById("iframe-wrap");
const vpButtons = document.querySelectorAll(".vp-btn");

let activeCategory = "All";
let searchQuery = "";
let activeView = "cards";

function padNum(num) {
  return String(num).padStart(2, "0");
}

function getSourceUrl(project) {
  return `${REPO_BASE}${encodeURIComponent(project.folder)}`;
}

function renderLedger() {
  statCountEl.textContent = padNum(PROJECTS.length);
  const totalPages = PROJECTS.reduce((sum, p) => sum + (p.pageCount || 1), 0);
  statPagesEl.textContent = padNum(totalPages);
  if (PROJECTS.length > 0) {
    statUpdatedEl.textContent = PROJECTS[0].date;
  }
}

function openPreview(project) {
  modalTitleEl.textContent = project.title;
  modalExternalEl.href = project.path;
  previewIframeEl.src = project.path;
  modalEl.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closePreview() {
  modalEl.hidden = true;
  previewIframeEl.src = "about:blank";
  document.body.style.overflow = "";
}

function renderFeatured() {
  if (PROJECTS.length === 0) return;
  const project = PROJECTS[0];

  featuredSlotEl.innerHTML = "";

  const info = document.createElement("div");

  const meta = document.createElement("div");
  meta.className = "featured-meta";
  meta.textContent = `${project.category} · ${project.date} · /${project.folder}/`;

  const title = document.createElement("h3");
  title.className = "featured-title";
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.className = "featured-desc";
  desc.textContent = project.description;

  const specs = document.createElement("dl");
  specs.className = "featured-specs";
  specs.innerHTML = `
    <div>
      <dt>Pages</dt>
      <dd>${project.pageCount} HTML views</dd>
    </div>
    <div>
      <dt>Stack</dt>
      <dd>${project.stack.join(", ")}</dd>
    </div>
    <div>
      <dt>Directory</dt>
      <dd>/${project.folder}/</dd>
    </div>
  `;

  const actions = document.createElement("div");
  actions.className = "featured-actions";

  const launchLink = document.createElement("a");
  launchLink.href = project.path;
  launchLink.className = "btn btn-brass";
  launchLink.innerHTML = 'Open Live Site <span aria-hidden="true">&#8599;</span>';

  const previewBtn = document.createElement("button");
  previewBtn.type = "button";
  previewBtn.className = "btn btn-ghost";
  previewBtn.textContent = "Live Preview";
  previewBtn.addEventListener("click", () => openPreview(project));

  const sourceLink = document.createElement("a");
  sourceLink.href = getSourceUrl(project);
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.className = "text-action";
  sourceLink.textContent = "View Source";

  actions.append(launchLink, previewBtn, sourceLink);
  info.append(meta, title, desc, specs, actions);

  // Browser mockup frame showing real project image and real URL
  const browser = document.createElement("div");
  browser.className = "browser-frame";

  const chrome = document.createElement("div");
  chrome.className = "browser-chrome";
  chrome.innerHTML = `
    <div class="chrome-dots" aria-hidden="true"><span></span><span></span><span></span></div>
    <div class="chrome-url">${PAGES_BASE}${project.folder}/</div>
  `;

  const viewport = document.createElement("a");
  viewport.href = project.path;
  viewport.className = "browser-viewport";
  viewport.setAttribute("aria-label", `Open ${project.title}`);

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;

  const overlay = document.createElement("div");
  overlay.className = "viewport-overlay";
  overlay.innerHTML = `<span class="viewport-chip">Open /${project.folder}/ &#8599;</span>`;

  viewport.append(img, overlay);
  browser.append(chrome, viewport);

  featuredSlotEl.append(info, browser);
}

function getCategories() {
  const unique = new Set(PROJECTS.map((p) => p.category));
  return ["All", ...unique];
}

function renderFilters() {
  const categories = getCategories();
  filterGroupEl.innerHTML = "";

  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn";
    btn.textContent = category;
    btn.setAttribute("aria-pressed", String(category === activeCategory));

    btn.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderDirectory();
    });

    filterGroupEl.appendChild(btn);
  });
}

function matchesFilter(project) {
  const categoryOk =
    activeCategory === "All" || project.category === activeCategory;
  if (!categoryOk) return false;
  if (!searchQuery) return true;

  const haystack = [
    project.title,
    project.category,
    project.description,
    project.folder,
    project.stack.join(" ")
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(searchQuery);
}

function buildCard(project, index) {
  const card = document.createElement("article");
  card.className = "project-card";

  const media = document.createElement("a");
  media.href = project.path;
  media.className = "card-media";
  media.setAttribute("aria-label", `Open ${project.title}`);

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;
  img.loading = "lazy";

  const badge = document.createElement("span");
  badge.className = "card-index";
  badge.textContent = padNum(index + 1);

  media.append(img, badge);

  const body = document.createElement("div");
  body.className = "card-body";

  const meta = document.createElement("div");
  meta.className = "card-meta";
  meta.textContent = `${project.category} · ${project.pageCount} pages · ${project.date}`;

  const title = document.createElement("h3");
  title.className = "card-title";
  const titleLink = document.createElement("a");
  titleLink.href = project.path;
  titleLink.textContent = project.title;
  title.appendChild(titleLink);

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = project.description;

  const stack = document.createElement("div");
  stack.className = "card-stack";
  stack.textContent = project.stack.join(" / ");

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const links = document.createElement("div");
  links.className = "card-links";

  const visit = document.createElement("a");
  visit.href = project.path;
  visit.className = "link-brass";
  visit.innerHTML = 'Open Site <span aria-hidden="true">&#8599;</span>';

  const previewBtn = document.createElement("button");
  previewBtn.type = "button";
  previewBtn.className = "link-subtle";
  previewBtn.textContent = "Preview";
  previewBtn.addEventListener("click", () => openPreview(project));

  links.append(visit, previewBtn);

  const source = document.createElement("a");
  source.href = getSourceUrl(project);
  source.target = "_blank";
  source.rel = "noopener noreferrer";
  source.className = "link-subtle";
  source.textContent = "Source";

  footer.append(links, source);
  body.append(meta, title, desc, stack, footer);
  card.append(media, body);

  return card;
}

function buildListRow(project, index) {
  const row = document.createElement("article");
  row.className = "list-row";

  const num = document.createElement("div");
  num.className = "list-num";
  num.textContent = padNum(index + 1);

  const thumb = document.createElement("a");
  thumb.href = project.path;
  thumb.className = "list-thumb";
  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;
  img.loading = "lazy";
  thumb.appendChild(img);

  const copy = document.createElement("div");
  copy.className = "list-copy";
  const h3 = document.createElement("h3");
  const titleLink = document.createElement("a");
  titleLink.href = project.path;
  titleLink.textContent = project.title;
  h3.appendChild(titleLink);

  const p = document.createElement("p");
  p.textContent = project.description;
  copy.append(h3, p);

  const stack = document.createElement("div");
  stack.className = "list-stack";
  stack.textContent = project.stack.join(" / ");

  const actions = document.createElement("div");
  actions.className = "list-actions";

  const previewBtn = document.createElement("button");
  previewBtn.type = "button";
  previewBtn.className = "link-subtle";
  previewBtn.textContent = "Preview";
  previewBtn.addEventListener("click", () => openPreview(project));

  const visit = document.createElement("a");
  visit.href = project.path;
  visit.className = "link-brass";
  visit.innerHTML = 'Open <span aria-hidden="true">&#8599;</span>';

  actions.append(previewBtn, visit);
  row.append(num, thumb, copy, stack, actions);
  return row;
}

function renderDirectory() {
  const filtered = PROJECTS.filter(matchesFilter);
  projectContainerEl.innerHTML = "";
  projectContainerEl.className =
    activeView === "cards" ? "projects-cards" : "projects-list";
  projectContainerEl.dataset.view = activeView;

  directoryCountEl.textContent =
    filtered.length === 1 ? "1 ITEM" : `${filtered.length} ITEMS`;

  if (filtered.length === 0) {
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;
  filtered.forEach((project, i) => {
    const el =
      activeView === "cards" ? buildCard(project, i) : buildListRow(project, i);
    projectContainerEl.appendChild(el);
  });
}

// Event listeners
searchInputEl.addEventListener("input", (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  renderDirectory();
});

viewButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeView = btn.dataset.view;
    viewButtons.forEach((b) =>
      b.setAttribute("aria-pressed", String(b === btn))
    );
    renderDirectory();
  });
});

if (heroPreviewBtn && PROJECTS.length > 0) {
  heroPreviewBtn.addEventListener("click", () => openPreview(PROJECTS[0]));
}

modalCloseBtn.addEventListener("click", closePreview);
modalEl.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closePreview);
});

vpButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const vp = btn.dataset.vp;
    iframeWrapEl.dataset.vp = vp;
    vpButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalEl.hidden) {
    closePreview();
  } else if (
    event.key === "/" &&
    modalEl.hidden &&
    document.activeElement.tagName !== "INPUT" &&
    document.activeElement.tagName !== "TEXTAREA"
  ) {
    event.preventDefault();
    searchInputEl.focus();
  }
});

renderLedger();
renderFeatured();
renderFilters();
renderDirectory();
