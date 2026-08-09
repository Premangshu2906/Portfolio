/* ==========================================================================
   PORTFOLIO INTERACTIVE LOGIC - PREMANGSHU CHATTERJEE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initTypedText();
  renderSkills();
  renderCPProfiles();
  renderProjects("all");
  renderEducation();
  renderAchievements();
  initQrModal();
  initProjectModal();
  initScrollTop();
});

/* Navbar Toggle & Smooth Scroll */
function initNavbar() {
  const menuBtn = document.getElementById("menu-btn");
  const navbar = document.querySelector("header .navbar");

  if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
      menuBtn.classList.toggle("fa-times");
      navbar.classList.toggle("active");
    });
  }

  // Close nav menu on click
  document.querySelectorAll("header .navbar a").forEach(link => {
    link.addEventListener("click", () => {
      if (menuBtn) menuBtn.classList.remove("fa-times");
      if (navbar) navbar.classList.remove("active");
    });
  });

  // Active section scroll tracking
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("header .navbar a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

/* Typing Effect for Hero Roles */
function initTypedText() {
  const target = document.querySelector(".typing-text");
  if (!target || !portfolioData.personal.roles) return;

  const roles = portfolioData.personal.roles;
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 1800; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* Render Competitive Programming Cards */
function renderCPProfiles() {
  const container = document.getElementById("cpContainer");
  if (!container || !portfolioData.cpProfiles) return;

  container.innerHTML = "";

  portfolioData.cpProfiles.forEach(cp => {
    const card = document.createElement("div");
    card.className = "cp-card";
    card.style.setProperty("--card-color", cp.color);
    card.innerHTML = `
      <div class="cp-logo-wrapper">
        <img src="${cp.logo}" alt="${cp.platform}" class="cp-logo-img" />
      </div>
      <h3>${cp.platform}</h3>
      <div class="cp-username">${cp.username}</div>
      <a href="${cp.url}" target="_blank" class="btn btn-outline" style="border-color: ${cp.color}; margin-top: 1rem;">
        Visit Profile <i class="fas fa-external-link-alt" style="font-size: 0.8rem;"></i>
      </a>
    `;
    container.appendChild(card);
  });
}

/* Render Skills Matrix */
function renderSkills() {
  const container = document.getElementById("skillsContainer");
  if (!container || !portfolioData.skills) return;

  container.innerHTML = "";

  portfolioData.skills.forEach(skillGroup => {
    const groupEl = document.createElement("div");
    groupEl.className = "skill-group";
    groupEl.innerHTML = `
      <h3 class="skill-group-title"><i class="fas fa-layer-group"></i> ${skillGroup.category}</h3>
      <div class="skill-items-grid">
        ${skillGroup.items.map(item => `
          <div class="skill-card">
            <i class="${item.icon}"></i>
            <h4>${item.name}</h4>
          </div>
        `).join("")}
      </div>
    `;
    container.appendChild(groupEl);
  });
}

/* Render Projects Gallery (Uniform Heights with Truncation) */
function renderProjects(filterCategory = "all") {
  const container = document.getElementById("projectsContainer");
  if (!container || !portfolioData.projects) return;

  container.innerHTML = "";

  const filtered = filterCategory === "all"
    ? portfolioData.projects
    : portfolioData.projects.filter(p => p.category === filterCategory);

  filtered.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card";
    
    // Preview truncated first 2 highlights with ellipsis
    const previewHighlights = project.details.slice(0, 2).map(d => {
      const truncated = d.length > 90 ? d.substring(0, 90) + "..." : d;
      return `<li><i class="fas fa-check-circle"></i> ${truncated}</li>`;
    }).join("");

    card.innerHTML = `
      <div class="project-info">
        <div>
          <div class="project-tag">${project.tech.join(" • ")}</div>
          <h3>${project.title}</h3>
          <p class="project-desc-short">${project.description}</p>
          <ul class="project-highlights-preview">
            ${previewHighlights}
          </ul>
          <button type="button" class="read-more-trigger" onclick="openProjectModal('${project.id}')">
            Read Full Overview... <i class="fas fa-arrow-right"></i>
          </button>
        </div>
        <div class="project-btns">
          ${project.github && project.github !== "" ? `
            <a href="${project.github}" target="_blank" class="btn btn-outline">
              <i class="fab fa-github"></i> Code
            </a>
          ` : ''}
          ${project.demo && project.demo !== "#" ? `
            <a href="${project.demo}" target="_blank" class="btn btn-primary">
              <i class="fas fa-external-link-alt"></i> Live Demo
            </a>
          ` : ''}
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  // Filter Buttons Click Handling
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      renderProjects(e.target.getAttribute("data-filter"));
    });
  });
}

/* Project Modal Popup Logic */
function openProjectModal(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  const modal = document.getElementById("projectModal");
  if (!project || !modal) return;

  const content = modal.querySelector(".project-modal-box");
  content.innerHTML = `
    <span class="qr-close" onclick="closeProjectModal()">&times;</span>
    <div class="project-tag">${project.tech.join(" • ")}</div>
    <h3>${project.title}</h3>
    <p class="full-desc">${project.description}</p>
    
    <h4 style="font-size: 1.1rem; color: var(--text-main); margin-bottom: 0.8rem;">Key Highlights & Architecture:</h4>
    <ul class="full-highlights">
      ${project.details.map(d => `<li><i class="fas fa-check-circle"></i> ${d}</li>`).join("")}
    </ul>

    <div class="project-btns" style="margin-top: 1.5rem;">
      ${project.github && project.github !== "" ? `
        <a href="${project.github}" target="_blank" class="btn btn-outline" style="flex:1;">
          <i class="fab fa-github"></i> Source Code
        </a>
      ` : ''}
      ${project.demo && project.demo !== "#" ? `
        <a href="${project.demo}" target="_blank" class="btn btn-primary" style="flex:1;">
          <i class="fas fa-external-link-alt"></i> Open Live Demo
        </a>
      ` : ''}
    </div>
  `;

  modal.classList.add("active");
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (modal) modal.classList.remove("active");
}

function initProjectModal() {
  const modal = document.getElementById("projectModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }
}

/* Render Education Timeline */
function renderEducation() {
  const container = document.getElementById("educationContainer");
  if (!container || !portfolioData.education) return;

  container.innerHTML = "";

  portfolioData.education.forEach(edu => {
    const card = document.createElement("div");
    card.className = "edu-card";
    card.innerHTML = `
      <h3>${edu.title}</h3>
      <p><strong>${edu.institution}</strong></p>
      <span class="year">${edu.period}</span>
    `;
    container.appendChild(card);
  });
}

/* Render Achievements Timeline */
function renderAchievements() {
  const container = document.getElementById("achievementsTimeline");
  if (!container || !portfolioData.achievements) return;

  container.innerHTML = "";

  portfolioData.achievements.forEach((ach, index) => {
    const side = index % 2 === 0 ? "left" : "right";
    const item = document.createElement("div");
    item.className = `timeline-item ${side}`;
    item.innerHTML = `
      <div class="timeline-content">
        <span class="role-tag">${ach.badge}</span>
        <h3>${ach.title}</h3>
        <p>${ach.description}</p>
      </div>
    `;
    container.appendChild(item);
  });
}

/* Telegram QR Modal Handler */
function initQrModal() {
  const modal = document.getElementById("qrModal");
  const openBtn = document.getElementById("openTelegramQrBtn");
  const closeBtn = document.querySelector(".qr-close");

  if (openBtn && modal) {
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.add("active");
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  }
}

/* Scroll To Top Button */
function initScrollTop() {
  const btn = document.getElementById("scroll-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
