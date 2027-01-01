(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    users:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    "layout-dashboard":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
    "shield-check":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    sprout:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  /* Toast */
  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`${label} copied to clipboard`);
      } catch {
        showToast(`Copy manually: ${text}`);
      }
      ta.remove();
    }
  }

  /* Theme Toggle */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("abhishek_portfolio_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("abhishek_portfolio_theme", next);
  });

  /* Header scroll, scroll progress bar & mobile drawer */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function updateHeaderState() {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
  }
  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  mobileMenuBtn?.addEventListener("click", () => {
    const expanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    mobileMenuBtn.setAttribute("aria-expanded", String(!expanded));
    if (mobileDrawer) mobileDrawer.hidden = expanded;
  });

  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenuBtn?.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    });
  });

  /* Active nav highlight */
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((a) => {
          a.classList.toggle("is-active", a.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  /* Populate Hero & About Copy */
  const heroSubtitle = document.getElementById("heroSubtitle");
  if (heroSubtitle) heroSubtitle.textContent = data.profile.subheadline;

  const aboutSummary = document.getElementById("aboutSummary");
  if (aboutSummary) aboutSummary.textContent = data.profile.summary;

  const howIWorkList = document.getElementById("howIWorkList");
  if (howIWorkList && Array.isArray(data.profile.howIWork)) {
    howIWorkList.innerHTML = data.profile.howIWork
      .map((step) => `<li><span>${escapeHtml(step)}</span></li>`)
      .join("");
  }

  /* Render Field Highlights */
  const fieldHighlightsGrid = document.getElementById("fieldHighlightsGrid");
  if (fieldHighlightsGrid && Array.isArray(data.fieldHighlights)) {
    fieldHighlightsGrid.innerHTML = data.fieldHighlights
      .map(
        (item) => `
      <article class="field-card">
        <div class="field-card-top">
          <span>${escapeHtml(item.period)}</span>
          <span class="field-tag">${escapeHtml(item.tag)}</span>
        </div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.summary)}</p>
      </article>`
      )
      .join("");
  }

  /* Render Metrics */
  const metricsGrid = document.getElementById("metricsGrid");
  if (metricsGrid) {
    metricsGrid.innerHTML = data.metrics
      .map(
        (m) => `
      <div class="metric-item reveal">
        <div class="metric-value">${escapeHtml(m.value)}</div>
        <div class="metric-label">${escapeHtml(m.label)}</div>
        <div class="metric-detail">${escapeHtml(m.detail)}</div>
      </div>`
      )
      .join("");
  }

  /* Render Services */
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = data.services
      .map(
        (s) => `
      <article class="service-card reveal">
        <div class="service-top">
          <div class="service-icon" aria-hidden="true">${ICONS[s.icon] || ICONS.sprout}</div>
          <span class="service-eyebrow">${escapeHtml(s.eyebrow)}</span>
        </div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.summary)}</p>
        <ul class="service-list">
          ${s.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  /* Interactive CRM & BD Workflow Explorer */
  const stageTabs = document.getElementById("stageTabs");
  const stageContent = document.getElementById("stageContent");
  let activeStageId = data.workflowStages[0]?.id;

  function renderStageContent(stage) {
    if (!stageContent || !stage) return;
    stageContent.innerHTML = `
      <div>
        <div class="stage-detail-top">
          <h3>${escapeHtml(stage.title)}</h3>
          <span class="stage-sla">${escapeHtml(stage.sla)}</span>
        </div>
        <p class="stage-desc">${escapeHtml(stage.description)}</p>
        <ul class="stage-highlights">
          ${stage.highlights
            .map(
              (h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`
            )
            .join("")}
        </ul>
      </div>

      <div class="crm-mock" aria-label="${escapeHtml(stage.crmPanel.viewName)}">
        <div class="crm-mock-bar">
          <span class="crm-mock-dots" aria-hidden="true"><span></span><span></span><span></span></span>
          <span>${escapeHtml(stage.crmPanel.viewName)}</span>
          <span class="crm-mock-status">${escapeHtml(stage.crmPanel.status)}</span>
        </div>
        <div class="crm-mock-body">
          <div class="crm-hero-metric">
            <strong>${escapeHtml(stage.metric)}</strong>
            <span>${escapeHtml(stage.metricLabel)}</span>
          </div>
          <div class="crm-progress-track" aria-hidden="true">
            <div class="crm-progress-fill" style="width: 0%" data-target-width="${stage.progress}%"></div>
          </div>
          <div class="crm-fields">
            ${stage.crmPanel.fields
              .map(
                (f) => `
              <div class="crm-field">
                <small>${escapeHtml(f.k)}</small>
                <strong>${escapeHtml(f.v)}</strong>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;

    requestAnimationFrame(() => {
      const fill = stageContent.querySelector(".crm-progress-fill");
      if (fill) fill.style.width = fill.dataset.targetWidth || "60%";
    });
  }

  function renderStageTabs() {
    if (!stageTabs) return;
    stageTabs.innerHTML = data.workflowStages
      .map(
        (s) => `
      <button
        class="stage-tab ${s.id === activeStageId ? "is-active" : ""}"
        type="button"
        role="tab"
        aria-selected="${s.id === activeStageId}"
        data-stage-id="${escapeHtml(s.id)}"
      >
        <span class="tab-num">STAGE ${escapeHtml(s.step)}</span>
        <span class="tab-label">${escapeHtml(s.shortLabel)}</span>
      </button>`
      )
      .join("");

    stageTabs.querySelectorAll(".stage-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStageId = btn.dataset.stageId;
        stageTabs.querySelectorAll(".stage-tab").forEach((b) => {
          const isActive = b.dataset.stageId === activeStageId;
          b.classList.toggle("is-active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });
        const stage = data.workflowStages.find((s) => s.id === activeStageId);
        renderStageContent(stage);
      });
    });

    renderStageContent(data.workflowStages.find((s) => s.id === activeStageId));
  }
  renderStageTabs();

  /* Render Projects + Side Projects */
  const allProjects = [...data.projects, ...(data.sideProjects || [])];
  const projectsGrid = document.getElementById("projectsGrid");
  const filterButtons = document.querySelectorAll("#projectFilters .filter-chip");
  let activeFilter = "all";

  function renderProjectMedia(p) {
    if (p.image) {
      return `
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.imageAlt || p.title)}" loading="lazy" decoding="async" />
        <span class="project-media-badge">${escapeHtml(p.categoryLabel)}</span>
      `;
    }
    return `
      <div class="crm-art" aria-hidden="true">
        <div class="crm-art-top">
          <span>ZOHO CRM · LIVE FUNNEL</span>
          <span>1,000+ / mo</span>
        </div>
        <div class="crm-art-bars">
          <div class="crm-art-bar" style="height: 100%"></div>
          <div class="crm-art-bar" style="height: 82%"></div>
          <div class="crm-art-bar" style="height: 60%"></div>
          <div class="crm-art-bar" style="height: 70%"></div>
          <div class="crm-art-bar" style="height: 92%"></div>
        </div>
        <div class="crm-art-foot">
          <span>SLA 3–4h</span>
          <span>~70% Handover</span>
          <span>≤2% Books</span>
        </div>
      </div>
      <span class="project-media-badge">${escapeHtml(p.categoryLabel)}</span>
    `;
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const filtered =
      activeFilter === "all"
        ? allProjects
        : allProjects.filter((p) => p.category === activeFilter);

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `
        <div class="projects-empty">
          <h3>Side projects are coming up next.</h3>
          <p>
            This filter is already wired up in <code>data.js</code>. Share your side projects next and they'll slot straight into this showcase with case-study modals.
          </p>
        </div>
      `;
      return;
    }

    projectsGrid.innerHTML = filtered
      .map(
        (p) => `
      <button class="project-card" type="button" data-project-id="${escapeHtml(p.id)}">
        <div class="project-media">${renderProjectMedia(p)}</div>
        <div class="project-body">
          <div class="project-meta-row">
            <span>${escapeHtml(p.tag)}</span>
            <span>${escapeHtml(p.timeline)}</span>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
          <div class="project-tags">
            ${p.tools.slice(0, 3).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer-link">
            <span>View case study</span>
            <span aria-hidden="true">→</span>
          </div>
        </div>
      </button>`
      )
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", () => openProjectModal(card.dataset.projectId));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterButtons.forEach((b) =>
        b.classList.toggle("is-active", b.dataset.filter === activeFilter)
      );
      renderProjects();
    });
  });
  renderProjects();

  /* Render Side Project Slots */
  const sideSlotsGrid = document.getElementById("sideSlotsGrid");
  if (sideSlotsGrid) {
    if (data.sideProjects && data.sideProjects.length > 0) {
      sideSlotsGrid.innerHTML = data.sideProjects
        .map(
          (sp, idx) => `
        <div class="side-slot-card">
          <span class="side-slot-num">Side Project 0${idx + 1}</span>
          <strong>${escapeHtml(sp.title)}</strong>
          <p>${escapeHtml(sp.summary)}</p>
        </div>`
        )
        .join("");
    } else {
      const placeholderSlots = [
        {
          num: "Slot 01 · Ready",
          title: "Next: CRM / Dashboard Build",
          desc: "Drop in screenshots, problem solved, tools used, and measurable result."
        },
        {
          num: "Slot 02 · Ready",
          title: "Next: Automation / Client Project",
          desc: "Highlight independent workflows, scripts, or advisory engagements."
        },
        {
          num: "Slot 03 · Ready",
          title: "Next: Agritech / Product Experiment",
          desc: "Showcase domain tools, live demos, or case studies to attract new clients."
        }
      ];
      sideSlotsGrid.innerHTML = placeholderSlots
        .map(
          (slot) => `
        <div class="side-slot-card">
          <span class="side-slot-num">${escapeHtml(slot.num)}</span>
          <strong>${escapeHtml(slot.title)}</strong>
          <p>${escapeHtml(slot.desc)}</p>
        </div>`
        )
        .join("");
    }
  }

  /* Case Study Modal */
  const modalBackdrop = document.getElementById("projectModal");
  const modalPanel = modalBackdrop?.querySelector(".modal-panel");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let lastFocused = null;

  function openProjectModal(projectId) {
    const project = allProjects.find((p) => p.id === projectId);
    if (!project || !modalBackdrop || !modalBody) return;

    lastFocused = document.activeElement;
    const heroHtml = project.image
      ? `<img class="modal-hero-img" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt || project.title)}" />`
      : `<div class="modal-hero-banner">
           <span class="eyebrow eyebrow-light">${escapeHtml(project.categoryLabel)}</span>
           <h3 id="modalTitle">${escapeHtml(project.title)}</h3>
           <p style="color: var(--deep-muted); margin-top: .5rem;">${escapeHtml(project.clientContext)} · ${escapeHtml(project.timeline)}</p>
         </div>`;

    modalBody.innerHTML = `
      ${heroHtml}
      <div class="modal-content">
        ${
          project.image
            ? `<div class="modal-meta">
                 <span>${escapeHtml(project.categoryLabel)}</span>
                 <span>·</span>
                 <span>${escapeHtml(project.clientContext)}</span>
                 <span>·</span>
                 <span>${escapeHtml(project.timeline)}</span>
               </div>
               <h3 id="modalTitle">${escapeHtml(project.title)}</h3>`
            : ""
        }
        <p style="color: var(--ink-secondary); font-size: 0.98rem;">${escapeHtml(project.summary)}</p>
        <div class="modal-outcome">
          <strong>Key Outcome</strong>
          <span>${escapeHtml(project.outcome)}</span>
        </div>
        <h4 style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.08em; font-family: var(--font-mono); color: var(--ink-muted);">Scope &amp; Deliverables</h4>
        <ul class="modal-list">
          ${project.scope.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
        <div class="project-tags">
          ${project.tools.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="modal-actions">
          <a class="btn btn-primary" href="#contact" id="modalInquireBtn">Discuss a Similar Project →</a>
          <button class="btn btn-secondary" type="button" id="modalDoneBtn">Close</button>
        </div>
        ${
          project.isIllustrativeVisual
            ? `<p class="modal-note">Note: Visual shown is a representative reference image — swap in your site photography inside <code>assets/</code> anytime.</p>`
            : ""
        }
      </div>
    `;

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalPanel?.focus();

    document.getElementById("modalDoneBtn")?.addEventListener("click", closeProjectModal);
    document.getElementById("modalInquireBtn")?.addEventListener("click", () => {
      closeProjectModal();
    });
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
      closeProjectModal();
    }
  });

  /* Render Experience Timeline */
  const experienceTimeline = document.getElementById("experienceTimeline");
  if (experienceTimeline) {
    experienceTimeline.innerHTML = data.experience
      .map((exp) => {
        if (exp.pillars) {
          const defaultPillar = exp.pillars[0];
          return `
            <article class="exp-card reveal" data-exp-id="${escapeHtml(exp.id)}">
              <div class="exp-card-head">
                <div class="exp-role-wrap">
                  <h3>${escapeHtml(exp.role)}</h3>
                  <div class="exp-company">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</div>
                </div>
                <div class="exp-meta">
                  <span class="exp-badge">${escapeHtml(exp.badge)}</span>
                  <span class="exp-period">${escapeHtml(exp.period)}</span>
                </div>
              </div>
              <p class="exp-intro">${escapeHtml(exp.intro)}</p>
              <div class="pillar-tabs" role="tablist" aria-label="${escapeHtml(exp.role)} responsibility areas">
                ${exp.pillars
                  .map(
                    (p, idx) => `
                  <button
                    class="pillar-tab ${idx === 0 ? "is-active" : ""}"
                    type="button"
                    role="tab"
                    aria-selected="${idx === 0}"
                    data-pillar-id="${escapeHtml(p.id)}"
                  >${escapeHtml(p.label)}</button>`
                  )
                  .join("")}
              </div>
              <ul class="exp-bullets" data-pillar-list>
                ${defaultPillar.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
              </ul>
            </article>`;
        }

        return `
          <article class="exp-card reveal">
            <div class="exp-card-head">
              <div class="exp-role-wrap">
                <h3>${escapeHtml(exp.role)}</h3>
                <div class="exp-company">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</div>
              </div>
              <div class="exp-meta">
                <span class="exp-badge">${escapeHtml(exp.badge)}</span>
                <span class="exp-period">${escapeHtml(exp.period)}</span>
              </div>
            </div>
            <p class="exp-intro">${escapeHtml(exp.intro)}</p>
            <ul class="exp-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </article>`;
      })
      .join("");

    experienceTimeline.querySelectorAll("[data-exp-id]").forEach((card) => {
      const exp = data.experience.find((e) => e.id === card.dataset.expId);
      const list = card.querySelector("[data-pillar-list]");
      card.querySelectorAll(".pillar-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const pillar = exp?.pillars?.find((p) => p.id === tab.dataset.pillarId);
          if (!pillar || !list) return;
          card.querySelectorAll(".pillar-tab").forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          list.innerHTML = pillar.bullets
            .map((b) => `<li>${escapeHtml(b)}</li>`)
            .join("");
        });
      });
    });
  }

  /* Render Education & Competencies */
  const educationList = document.getElementById("educationList");
  if (educationList) {
    educationList.innerHTML = data.education
      .map(
        (ed) => `
      <div class="edu-item ${ed.isCert ? "is-cert" : ""}">
        <strong>${escapeHtml(ed.degree)}</strong>
        <span class="edu-inst">${escapeHtml(ed.institution)}</span>
        <div class="edu-meta">
          <span>${escapeHtml(ed.period)}</span>
          <span>${escapeHtml(ed.meta)}</span>
        </div>
      </div>`
      )
      .join("");
  }

  const competencyGroups = document.getElementById("competencyGroups");
  if (competencyGroups) {
    competencyGroups.innerHTML = data.competencies
      .map(
        (g) => `
      <div class="comp-group">
        <h4>${escapeHtml(g.group)}</h4>
        <div class="comp-tags">
          ${g.items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  /* Copy Buttons */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      copyText(btn.dataset.copy, btn.dataset.copyLabel || "Value");
    });
  });

  /* Contact Form */
  let selectedTopic = "Zoho CRM & Dashboards";
  document.querySelectorAll("#servicePills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      selectedTopic = pill.dataset.topic;
      document.querySelectorAll("#servicePills .pill").forEach((p) => {
        p.classList.toggle("is-selected", p === pill);
      });
    });
  });

  const inquiryForm = document.getElementById("inquiryForm");
  const formError = document.getElementById("formError");
  const copyBriefBtn = document.getElementById("copyBriefBtn");

  function collectBrief() {
    const name = document.getElementById("clientName")?.value.trim() || "";
    const email = document.getElementById("clientEmail")?.value.trim() || "";
    const company = document.getElementById("clientCompany")?.value.trim() || "";
    const message = document.getElementById("clientMessage")?.value.trim() || "";

    if (!name || !email || !message) {
      return { error: "Please add your name, email, and a short note about your project." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    const subject = `Project Inquiry: ${selectedTopic} — ${name}`;
    const body = [
      `Hi Abhishek,`,
      ``,
      message,
      ``,
      `—`,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company / Project: ${company}` : null,
      `Focus Area: ${selectedTopic}`
    ]
      .filter((line) => line !== null)
      .join("\n");

    return { subject, body };
  }

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = collectBrief();
    if (res.error) {
      if (formError) {
        formError.textContent = res.error;
        formError.hidden = false;
      }
      return;
    }
    if (formError) formError.hidden = true;
    const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.body)}`;
    window.location.href = mailto;
    showToast("Opening your email draft...");
  });

  copyBriefBtn?.addEventListener("click", () => {
    const res = collectBrief();
    if (res.error) {
      if (formError) {
        formError.textContent = res.error;
        formError.hidden = false;
      }
      return;
    }
    if (formError) formError.hidden = true;
    copyText(`To: ${data.profile.email}\nSubject: ${res.subject}\n\n${res.body}`, "Project brief");
  });

  /* Current year */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Scroll Reveal Observer */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
    revealItems.forEach((el) => revealObs.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }
})();
