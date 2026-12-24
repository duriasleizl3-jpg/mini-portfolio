const PROFILE = {
  name: "Leizl Durias",
  handle: "leizl_durias.dev",
  section: "BSIT - 2B Day",
  avatarUrl: "profile.jpg",
  bio: "BSIT - 2B Day student at Cebu Technological University – Danao Campus. Focused on minimal front-end engineering, responsive layouts, and practical web tools.",
  githubUrl: "https://github.com/your-username/mini-portfolio",
  vercelUrl: "https://mini-portfolio-xxxx.vercel.app"
};

const PROJECTS = [
  {
    title: "Cyber Minimal Landing",
    code: "PRJ-01",
    category: "ui",
    description: "Grid-aligned personal landing page with low-glare rose tints and crisp monospace metadata.",
    stack: ["HTML", "CSS", "Grid"]
  },
  {
    title: "Task & Study Tracker",
    code: "PRJ-02",
    category: "web",
    description: "Client-side checklist app using localStorage for deadlines, labs, and capstone milestones.",
    stack: ["JavaScript", "localStorage"]
  },
  {
    title: "GitHub + Vercel Pipeline",
    code: "PRJ-03",
    category: "web",
    description: "Automated deployment setup linking repository pushes directly to a live Vercel domain.",
    stack: ["Git", "Vercel", "CI/CD"]
  }
];

// Hydrate profile details
document.getElementById("brand-handle").textContent = PROFILE.handle;
document.getElementById("hero-name").textContent = PROFILE.name;
document.getElementById("hero-bio").textContent = PROFILE.bio;
document.getElementById("student-meta").textContent = PROFILE.section;
document.getElementById("github-link").href = PROFILE.githubUrl;
document.getElementById("vercel-display").textContent = PROFILE.vercelUrl;
document.getElementById("footer-text").textContent = `© 2026 ${PROFILE.name} — Mini Portfolio`;

// Load local image file from the mini-portfolio folder
const photoEl = document.getElementById("profile-photo");
if (photoEl && PROFILE.avatarUrl) {
  photoEl.src = PROFILE.avatarUrl;
}

// Render filterable projects
const grid = document.getElementById("project-grid");
const buttons = document.querySelectorAll(".filter-btn");

function renderProjects(filter = "all") {
  const items = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = items.map((p) => `
    <article class="card">
      <div class="card-top mono">
        <span>${p.code}</span>
        <span>${p.category.toUpperCase()}</span>
      </div>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="chips mono">
        ${p.stack.map((s) => `<span class="chip">${s}</span>`).join("")}
      </div>
    </article>
  `).join("");
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Copy Vercel URL helper
const copyBtn = document.getElementById("copy-url-btn");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PROFILE.vercelUrl);
    const prev = copyBtn.textContent;
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = prev), 1500);
  } catch {
    copyBtn.textContent = "Copy manually";
  }
});

renderProjects();
