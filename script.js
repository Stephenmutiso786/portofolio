const PROFILE = {
  name: "OFX Steve",
  role: "Full Stack Developer",
  email: "supportstetech@gmail.com",
  whatsapp: {
    number: "+254105013804",
    url: "https://wa.me/254105013804",
  },
  socials: {
    tiktok: "https://www.tiktok.com/@ofx_steve",
    facebook: "https://www.facebook.com/search/top?q=ofx%20steve",
    instagram: "https://www.instagram.com/o.f.x_steve/",
  },
};

const focusAreas = ["Frontend", "Backend", "DevOps", "CI/CD", "UI/UX"];

const aboutTech = [
  { name: "React", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "TypeScript", level: 75 },
  { name: "MongoDB", level: 70 },
];

const stats = [
  { number: "20+", label: "Projects Completed" },
  { number: "5+", label: "Happy Clients" },
  { number: "3+", label: "Years Experience" },
  { number: "15+", label: "Technologies" },
];

const skillCategories = [
  {
    name: "Frontend Development",
    icon: "💻",
    skills: [
      { name: "React", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 85 },
      { name: "Redux", level: 80 },
    ],
  },
  {
    name: "Backend Development",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 90 },
      { name: "Express", level: 88 },
      { name: "Python", level: 80 },
      { name: "RESTful APIs", level: 85 },
      { name: "GraphQL", level: 75 },
    ],
  },
  {
    name: "Database & Cloud",
    icon: "🔄",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "Firebase", level: 80 },
      { name: "AWS", level: 75 },
      { name: "Docker", level: 70 },
    ],
  },
];

const tagCloud = [
  "HTML5", "CSS3", "JavaScript", "React", "Redux", "Node.js", "Express", "MongoDB",
  "PostgreSQL", "TypeScript", "Tailwind CSS", "Git", "RESTful API", "GraphQL", "Docker", "AWS",
];

const projects = [
  {
    id: 1,
    title: "Faith Feeds International",
    description:
      "Faith-led initiative dedicated to restoring dignity through uplifting vulnerable communities while empowering youth to lead change through service and leadership.",
    technologies: ["Next.js", "Tailwind CSS", "JavaScript"],
    category: "Web App",
    githubLink: "https://github.com/HarryKirigwi/faith-foundation",
    liveLink: "https://faith-foundation.vercel.app/",
    image: "assets/projects/faithfeedswebsite.png",
    comingSoon: false,
  },
  {
    id: 2,
    title: "House of Bonn Flowers",
    description: "Client project for a flower shop with real-time features",
    technologies: ["Nextjs", "Postgres", "Tailwind CSS"],
    category: "Web App",
    githubLink: "https://github.com/HarryKirigwi/bonn-flowers",
    liveLink: "https://bonnflowers.vercel.app",
    image: "assets/projects/bonnflowers.png",
    comingSoon: true,
  },
  {
    id: 3,
    title: "Synapsse Display",
    description: "A modern display and digital product concept with polished interface presentation.",
    technologies: ["React", "UI/UX", "Motion"],
    category: "Portfolio",
    githubLink: "#",
    liveLink: null,
    image: "assets/projects/synapsse-display.png",
    comingSoon: true,
  },
];

const contactMethods = [
  { title: "WhatsApp", value: PROFILE.whatsapp.number, href: PROFILE.whatsapp.url, icon: "💬", color: "#22c55e" },
  { title: "Call Me", value: PROFILE.whatsapp.number, href: "tel:+254105013804", icon: "📞", color: "#3b82f6" },
  { title: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: "✉️", color: "#ef4444" },
];

const typedEl = document.getElementById("typedText");
const loader = document.getElementById("loader");
const loaderGrid = document.getElementById("loaderGrid");
const yearEl = document.getElementById("year");
const whatsappFloat = document.getElementById("whatsappFloat");
const whatsappNumber = document.getElementById("whatsappNumber");
const socialWrap = document.getElementById("socialLinks");
const footerSocials = document.getElementById("footerSocials");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const formStatus = document.getElementById("formStatus");
const modal = document.getElementById("projectModal");
const modalText = document.getElementById("modalText");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeFilter = "All";

function escapeHtml(input) {
  return String(input)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderLoaderGrid() {
  if (!loaderGrid) return;
  loaderGrid.innerHTML = Array.from({ length: 100 }, (_, index) => {
    const delay = (index % 10) * 0.07 + Math.floor(index / 10) * 0.03;
    return `<div class="loader__cell" style="animation-delay:${delay}s"></div>`;
  }).join("");
}

function hideLoader() {
  window.setTimeout(() => loader?.classList.add("is-hidden"), reduceMotion ? 150 : 1800);
}

function renderSocials() {
  const icons = {
    tiktok: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25h-3.13v12.58a2.83 2.83 0 1 1-2.83-2.83c.24 0 .48.03.7.09V9.11a5.96 5.96 0 0 0-.7-.04A5.96 5.96 0 1 0 15.8 15V8.63a8.05 8.05 0 0 0 4.79 1.57V6.98c-.34 0-.67-.1-1-.29Z"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.6-1.56h1.7V4.14c-.29-.04-1.29-.12-2.45-.12c-2.43 0-4.1 1.48-4.1 4.21v2.37H7.5v3.2h2.75V22h3.25Z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.5A2.5 2.5 0 0 0 4.5 7v10A2.5 2.5 0 0 0 7 19.5h10a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 17 4.5H7Zm10.75 1.25a1 1 0 1 1 0 2a1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 2.5A2.5 2.5 0 1 0 12 14.5A2.5 2.5 0 0 0 12 9.5Z"/></svg>`,
  };

  Object.entries(PROFILE.socials).forEach(([key, url]) => {
    const link = socialWrap?.querySelector(`[data-social="${key}"]`);
    if (link) link.href = url;
  });

  if (footerSocials) {
    footerSocials.innerHTML = Object.entries(PROFILE.socials)
      .map(([key, url]) => `<a class="social__btn" href="${escapeHtml(url)}" target="_blank" rel="noreferrer" aria-label="${escapeHtml(key)}">${icons[key]}</a>`)
      .join("");
  }
}

function renderFocusAreas() {
  const wrap = document.getElementById("focusAreas");
  if (!wrap) return;
  wrap.innerHTML = focusAreas.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("");
}

function skillLineHtml(skill) {
  return `
    <div class="skill-line reveal">
      <div class="skill-line__head">
        <span>${escapeHtml(skill.name)}</span>
        <span>${escapeHtml(skill.level)}%</span>
      </div>
      <div class="skill-line__bar"><div class="skill-line__fill" data-level="${skill.level}"></div></div>
    </div>
  `;
}

function renderAboutTech() {
  const wrap = document.getElementById("aboutTechStack");
  if (!wrap) return;
  wrap.innerHTML = aboutTech.map(skillLineHtml).join("");
}

function renderStats() {
  const wrap = document.getElementById("statsGrid");
  if (!wrap) return;
  wrap.innerHTML = stats
    .map((item) => `<article class="stat-card reveal"><div class="stat-card__num">${escapeHtml(item.number)}</div><div class="stat-card__label">${escapeHtml(item.label)}</div></article>`)
    .join("");
}

function renderSkills() {
  const grid = document.getElementById("skillsGrid");
  const cloud = document.getElementById("tagCloud");
  if (grid) {
    grid.innerHTML = skillCategories
      .map(
        (category) => `
          <article class="skill-card reveal">
            <div class="skill-card__head">
              <div class="skill-card__icon">${category.icon}</div>
              <h3 class="skill-card__title">${escapeHtml(category.name)}</h3>
            </div>
            <div class="skill-lines">${category.skills.map(skillLineHtml).join("")}</div>
          </article>
        `,
      )
      .join("");
  }
  if (cloud) {
    cloud.innerHTML = tagCloud.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  }
}

function renderFilters() {
  const filterWrap = document.getElementById("projectFilters");
  if (!filterWrap) return;
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  filterWrap.innerHTML = categories
    .map(
      (category) =>
        `<button class="filter-btn${category === activeFilter ? " is-active" : ""}" data-filter="${escapeHtml(category)}">${escapeHtml(category)}</button>`,
    )
    .join("");

  filterWrap.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.getAttribute("data-filter") || "All";
      renderFilters();
      renderProjects();
    });
  });
}

function projectIcon(type) {
  if (type === "github") return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.61-3.37-1.18-3.37-1.18-.46-1.17-1.12-1.48-1.12-1.48-.91-.62.07-.6.07-.6 1 .07 1.52 1.03 1.52 1.03.9 1.52 2.35 1.08 2.92.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.76c0 .26.18.57.69.48A10 10 0 0 0 12 2z\"/></svg>";
  return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M14 3h7v7h-2V6.41l-9.29 9.3l-1.42-1.42l9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z\"/></svg>";
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;
  const filtered = activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);
  grid.innerHTML = filtered
    .map(
      (project) => `
        <article class="project-card reveal">
          <div class="project-card__media">
            <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview" />
            <div class="project-card__overlay">
              <a class="project-icon" href="${escapeHtml(project.githubLink)}" target="_blank" rel="noreferrer" aria-label="View source">${projectIcon("github")}</a>
              ${project.comingSoon || !project.liveLink ? `<button class="project-icon" type="button" data-coming-soon="${escapeHtml(project.title)}">${projectIcon("link")}</button>` : `<a class="project-icon" href="${escapeHtml(project.liveLink)}" target="_blank" rel="noreferrer" aria-label="View live project">${projectIcon("link")}</a>`}
            </div>
          </div>
          <div class="project-card__body">
            <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
            <p class="project-card__text">${escapeHtml(project.description)}</p>
            <div class="project-tech">${project.technologies.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
          </div>
        </article>
      `,
    )
    .join("");

  grid.querySelectorAll("[data-coming-soon]").forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.getAttribute("data-coming-soon") || "this project";
      modalText.textContent = `The live version of ${title} is currently unavailable. Please check back later.`;
      modal.hidden = false;
    });
  });
}

function renderContactMethods() {
  const wrap = document.getElementById("contactMethods");
  if (!wrap) return;
  wrap.innerHTML = `<h3>Contact Information</h3>${contactMethods
    .map(
      (method) => `
        <a class="contact-method" href="${escapeHtml(method.href)}" target="_blank" rel="noreferrer">
          <span class="contact-method__icon" style="color:${method.color}">${method.icon}</span>
          <span>
            <span class="contact-method__title">${escapeHtml(method.title)}</span>
            <span class="contact-method__value">${escapeHtml(method.value)}</span>
          </span>
        </a>
      `,
    )
    .join("")}
    <div class="contact-location"><span style="font-size:1.6rem;color:#8b5cf6">📍</span><span>Nairobi, Kenya</span></div>`;
}

function initForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const submitButton = form.querySelector(".submit-btn");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) {
      formStatus.textContent = "Please fill in all fields.";
      return;
    }

    formStatus.textContent = "Sending message...";
    if (submitButton) submitButton.disabled = true;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      form.reset();
      formStatus.textContent = "Message sent successfully!";
    } catch (error) {
      formStatus.textContent = error instanceof Error ? error.message : "Failed to send message.";
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

function initObserver() {
  const revealObserver = reduceMotion
    ? null
    : new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              entry.target.querySelectorAll("[data-level]").forEach((bar) => {
                bar.style.width = `${bar.getAttribute("data-level")}%`;
              });
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14 },
      );

  document.querySelectorAll(".reveal").forEach((element) => {
    if (reduceMotion) {
      element.classList.add("is-visible");
      element.querySelectorAll("[data-level]").forEach((bar) => {
        bar.style.width = `${bar.getAttribute("data-level")}%`;
      });
    } else {
      revealObserver?.observe(element);
    }
  });
}

function initNav() {
  const header = document.querySelector(".header");
  const links = Array.from(document.querySelectorAll(".nav__link"));
  const sections = Array.from(document.querySelectorAll("section[id]"));

  window.addEventListener("scroll", () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 50);
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
    },
    { rootMargin: "-45% 0px -40% 0px", threshold: [0.15, 0.3, 0.5] },
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

function initMenu() {
  menuBtn?.addEventListener("click", () => {
    const open = mobileMenu?.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });
  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });
}

function initTyping() {
  if (!typedEl) return;
  const word = PROFILE.role;
  if (reduceMotion) {
    typedEl.textContent = word;
    return;
  }
  let index = 0;
  const tick = () => {
    typedEl.textContent = word.slice(0, index);
    index += 1;
    if (index <= word.length) {
      window.setTimeout(tick, 80);
    }
  };
  tick();
}

function initModal() {
  document.querySelectorAll("[data-close-modal]").forEach((item) => {
    item.addEventListener("click", () => {
      modal.hidden = true;
    });
  });
}

function initProfileBits() {
  yearEl.textContent = String(new Date().getFullYear());
  whatsappFloat.href = PROFILE.whatsapp.url;
  whatsappNumber.textContent = PROFILE.whatsapp.number;
}

renderLoaderGrid();
renderSocials();
renderFocusAreas();
renderAboutTech();
renderStats();
renderSkills();
renderFilters();
renderProjects();
renderContactMethods();
initProfileBits();
initForm();
initObserver();
initNav();
initMenu();
initTyping();
initModal();
hideLoader();
