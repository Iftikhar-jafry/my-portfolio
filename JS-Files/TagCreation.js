import Helper from "./Data.js";

const projects = Helper.ProjectData();
const projectsGrid = document.querySelector("#projects-grid");
const filters = document.querySelector("#project-filters");
const count = document.querySelector("#project-count");

const projectDetails = {
  "Daily Expense Calculator": {
    category: "software", label: "SOFTWARE", icon: "fa-wallet",
    description: "An offline-friendly expense tracking interface built with browser technologies."
  },
  "Mobile Data Scraping from Web": {
    category: "data", label: "DATA", icon: "fa-magnifying-glass-chart",
    description: "A Python web-scraping project using requests, Beautiful Soup and Pandas to collect structured information."
  },
  "Mobile Data Scraping through Selenium": {
    category: "data", label: "DATA", icon: "fa-spider",
    description: "Browser automation and Selenium-based extraction for collecting web data."
  },
  "Random Password Generator": {
    category: "software", label: "SOFTWARE", icon: "fa-key",
    description: "A browser-based utility for generating random passwords with a simple interface."
  },
  "Loan Management Web App": {
    category: "software", label: "SOFTWARE", icon: "fa-file-invoice-dollar",
    description: "A web application project using JavaScript and Firebase for loan-management workflows."
  },
  "My Portfolio Website": {
    category: "software", label: "SOFTWARE", icon: "fa-code",
    description: "My personal portfolio, built with HTML, CSS and JavaScript and hosted on GitHub Pages."
  },
  "Writing Essays Web App": {
    category: "software", label: "SOFTWARE", icon: "fa-pen-to-square",
    description: "A Flask-based writing application using Python, Jinja templates and SQLAlchemy."
  },
  "Daily_Essay_Writing_Web_App": {
    category: "software", label: "SOFTWARE", icon: "fa-book-open",
    description: "A lightweight daily writing application using browser storage."
  },
  "Tech Vault Web App": {
    category: "software", label: "SOFTWARE", icon: "fa-box-archive",
    description: "A web application built with Flask, SQLite, SQLAlchemy and Python."
  },
  "SMS Spam Classifier, Streamlit Dashboard": {
    category: "ai", label: "AI / MACHINE LEARNING", icon: "fa-brain",
    description: "A machine-learning classification project presented through an interactive Streamlit dashboard."
  },
  "UnitedState SuperStore Data Analysis, Streamlit Dashboard": {
    category: "data", label: "DATA ANALYTICS", icon: "fa-chart-line",
    description: "An interactive dashboard exploring SuperStore data with Python, Pandas and visualization libraries."
  }
};

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function createProjectCard(project) {
  const detail = projectDetails[project.title] || {
    category: "software", label: "PROJECT", icon: "fa-code",
    description: "A practical project exploring software development and problem solving."
  };
  const card = makeElement("article", "project-card reveal");
  card.dataset.category = detail.category;

  const media = makeElement("div", "project-media");
  const source = (project.Url || "").replace(/\\/g, "/");
  if (project.type === "IMAGE" && source) {
    const image = document.createElement("img");
    image.src = source;
    image.alt = project.title + " preview";
    image.loading = "lazy";
    image.onerror = () => {
      media.innerHTML = "";
      const icon = makeElement("i", "fa-solid " + detail.icon);
      icon.setAttribute("aria-hidden", "true");
      media.appendChild(icon);
    };
    media.appendChild(image);
  } else if (project.type === "VIDEO" && source) {
    const video = document.createElement("video");
    video.src = source;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.controls = true;
    video.setAttribute("aria-label", project.title + " preview");
    media.appendChild(video);
  } else {
    const icon = makeElement("i", "fa-solid " + detail.icon);
    icon.setAttribute("aria-hidden", "true");
    media.appendChild(icon);
  }

  const body = makeElement("div", "project-body");
  body.appendChild(makeElement("span", "project-category", detail.label));
  body.appendChild(makeElement("h3", "", project.title));
  body.appendChild(makeElement("p", "", detail.description));

  const technologies = makeElement("div", "technologies");
  (project.technologies || []).slice(0, 5).forEach((technology) => {
    technologies.appendChild(makeElement("span", "technology", technology));
  });
  body.appendChild(technologies);

  const link = makeElement("a", "project-link");
  link.href = project.link;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.appendChild(document.createTextNode("View project "));
  const arrow = makeElement("i", "fa-solid fa-arrow-up-right-from-square");
  arrow.setAttribute("aria-hidden", "true");
  link.appendChild(arrow);
  body.appendChild(link);

  card.append(media, body);
  return card;
}

function renderProjects(filter = "all") {
  if (!projectsGrid) return;
  projectsGrid.replaceChildren();
  const visibleProjects = projects.filter((project) => {
    const category = (projectDetails[project.title] || {}).category || "software";
    return filter === "all" || category === filter;
  });
  visibleProjects.forEach((project) => projectsGrid.appendChild(createProjectCard(project)));
  if (count) count.textContent = String(visibleProjects.length).padStart(2, "0") + " PROJECTS";
  if (!visibleProjects.length) {
    projectsGrid.appendChild(makeElement("p", "empty-state", "No projects in this category yet."));
  }
  requestAnimationFrame(() => {
    projectsGrid.querySelectorAll(".reveal").forEach((card) => card.classList.add("visible"));
  });
}

if (projectsGrid) renderProjects();
if (filters) {
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    filters.querySelectorAll(".filter-btn").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProjects(button.dataset.filter);
  });
}
