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
    pages: "6 pages",
    path: "./KIROKU/",
    folder: "KIROKU",
    image: "./KIROKU/images/homePage1.jpg",
    imageAlt: "Atmospheric night illustration from the Kiroku homepage",
    description:
      "A multi-page catalog bringing together Japanese anime and manga, Korean manhwa, and Chinese manhua. Includes an interactive finder, topic guide, and direct AniList links.",
    stack: ["HTML", "CSS", "JavaScript"]
  }
];

const listEl = document.getElementById("project-list");
const filterGroupEl = document.getElementById("filter-group");
const searchInputEl = document.getElementById("search-input");
const emptyStateEl = document.getElementById("empty-state");
const statCountEl = document.getElementById("stat-count");
const statUpdatedEl = document.getElementById("stat-updated");

let activeCategory = "All";
let searchQuery = "";

function formatIndex(num) {
  return String(num).padStart(2, "0");
}

function getCategories() {
  const unique = new Set(PROJECTS.map((p) => p.category));
  return ["All", ...unique];
}

function renderSummary() {
  statCountEl.textContent = formatIndex(PROJECTS.length);
  if (PROJECTS.length > 0) {
    statUpdatedEl.textContent = PROJECTS[0].date;
  }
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
      renderProjects();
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
    project.stack.join(" ")
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(searchQuery);
}

function createProjectEntry(project, index) {
  const article = document.createElement("article");
  article.className = "project-entry";

  const num = document.createElement("div");
  num.className = "entry-num";
  num.textContent = formatIndex(index + 1);

  const body = document.createElement("div");
  body.className = "entry-body";

  const thumbLink = document.createElement("a");
  thumbLink.href = project.path;
  thumbLink.className = "entry-thumb-link";
  thumbLink.setAttribute("aria-label", `Open ${project.title}`);

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.imageAlt;
  img.className = "entry-thumb";
  img.loading = "lazy";
  thumbLink.appendChild(img);

  const copy = document.createElement("div");
  copy.className = "entry-copy";

  const meta = document.createElement("div");
  meta.className = "entry-meta-line";
  meta.textContent = `${project.category} · ${project.pages} · ${project.date}`;

  const title = document.createElement("h2");
  title.className = "entry-title";
  const titleLink = document.createElement("a");
  titleLink.href = project.path;
  titleLink.textContent = project.title;
  title.appendChild(titleLink);

  const desc = document.createElement("p");
  desc.className = "entry-desc";
  desc.textContent = project.description;

  copy.append(meta, title, desc);
  body.append(thumbLink, copy);

  const stack = document.createElement("div");
  stack.className = "entry-stack";
  stack.textContent = project.stack.join(" / ");

  const actions = document.createElement("div");
  actions.className = "entry-actions";

  const visitLink = document.createElement("a");
  visitLink.href = project.path;
  visitLink.className = "action-primary";
  visitLink.textContent = "Visit site";

  const sourceLink = document.createElement("a");
  sourceLink.href = `${REPO_BASE}${encodeURIComponent(project.folder)}`;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.className = "action-secondary";
  sourceLink.textContent = "Source code";

  actions.append(visitLink, sourceLink);
  article.append(num, body, stack, actions);

  return article;
}

function renderProjects() {
  const filtered = PROJECTS.filter(matchesFilter);
  listEl.innerHTML = "";

  if (filtered.length === 0) {
    emptyStateEl.hidden = false;
    return;
  }

  emptyStateEl.hidden = true;
  filtered.forEach((project, i) => {
    listEl.appendChild(createProjectEntry(project, i));
  });
}

searchInputEl.addEventListener("input", (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  renderProjects();
});

renderSummary();
renderFilters();
renderProjects();
