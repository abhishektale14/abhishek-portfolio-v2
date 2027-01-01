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
    chevron:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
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

  /* Header Scroll, Top Progress Bar & Growing Stem */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const growthStemFill = document.getElementById("growthStemFill");
  const stemSections = Array.from(document.querySelectorAll(".stem-node-section"));
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function updateScrollEffects() {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 12);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (growthStemFill) {
      growthStemFill.style.height = `${(ratio * 100).toFixed(2)}%`;
    }

    const triggerLine = y + window.innerHeight * 0.78;
    stemSections.forEach((sec) => {
      if (triggerLine >= sec.offsetTop) {
        sec.classList.add("is-sprouted");
      }
    });
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  window.addEventListener("resize", updateScrollEffects, { passive: true });
  updateScrollEffects();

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

  if ("IntersectionObserver" in window) {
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
      { rootMargin: "-38% 0px -52% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* Populate Hero & About */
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

  /* Interactive 4-Stage Pipeline (Meta lead > Qualify > Demo > Sales handover) */
  const pipelineFlow = document.getElementById("pipelineFlow");
  const pipelineTrackFill = document.getElementById("pipelineTrackFill");
  const pipelineDetail = document.getElementById("pipelineDetail");
  let activeStageId = data.pipelineStages[0]?.id;

  function renderPipelineDetail(stage) {
    if (!pipelineDetail || !stage) return;
    if (pipelineTrackFill) {
      pipelineTrackFill.style.width = `${stage.progress}%`;
    }

    pipelineDetail.innerHTML = `
      <div>
        <div class="pipeline-detail-head">
          <h3>${escapeHtml(stage.title)}</h3>
          <span class="pipeline-sla-badge">${escapeHtml(stage.sla)}</span>
        </div>
        <p class="stage-desc">${escapeHtml(stage.summary)}</p>
        <span class="pipeline-detail-list-label">What I do at this stage</span>
        <ul class="stage-highlights">
          ${stage.whatIDo.map((item) => `<li>${ICONS.check}<span>${escapeHtml(item)}</span></li>`).join("")}
        </ul>
      </div>

      <aside class="pipeline-metric-box" aria-label="Stage metric">
        <small>Stage ${escapeHtml(stage.step)} Benchmark</small>
        <strong class="pipeline-metric-value">${escapeHtml(stage.metric)}</strong>
        <span style="color: var(--deep-muted); font-size: 0.88rem;">${escapeHtml(stage.metricLabel)}</span>
        <div class="pipeline-tools">
          ${stage.tools.map((tool) => `<span class="pipeline-tool-chip">${escapeHtml(tool)}</span>`).join("")}
        </div>
      </aside>
    `;
  }

  function renderPipelineFlow() {
    if (!pipelineFlow || !Array.isArray(data.pipelineStages)) return;
    pipelineFlow.innerHTML = data.pipelineStages
      .map(
        (stage) => `
      <button
        class="pipeline-step ${stage.id === activeStageId ? "is-active" : ""}"
        type="button"
        role="tab"
        aria-selected="${stage.id === activeStageId}"
        data-stage-id="${escapeHtml(stage.id)}"
      >
        <span class="pipeline-step-num">
          <span>STEP ${escapeHtml(stage.step)}</span>
          <span class="pipeline-step-dot" aria-hidden="true"></span>
        </span>
        <strong>${escapeHtml(stage.shortLabel)}</strong>
        <small>${escapeHtml(stage.sla)}</small>
      </button>`
      )
      .join("");

    pipelineFlow.querySelectorAll(".pipeline-step").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStageId = btn.dataset.stageId;
        pipelineFlow.querySelectorAll(".pipeline-step").forEach((b) => {
          const active = b.dataset.stageId === activeStageId;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderPipelineDetail(data.pipelineStages.find((s) => s.id === activeStageId));
      });
    });

    renderPipelineDetail(data.pipelineStages.find((s) => s.id === activeStageId));
  }
  renderPipelineFlow();

  /* Render Projects (clicks open Problem / My role / Actions / Result modal) */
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
            <span>Problem · Role · Actions · Result</span>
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

  /* Case Study Modal — Problem / My role / Actions / Result */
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

        <div class="star-grid">
          <div class="star-box star-box-problem">
            <span class="star-label">Problem</span>
            <p>${escapeHtml(project.problem)}</p>
          </div>
          <div class="star-box star-box-role">
            <span class="star-label">My Role</span>
            <p>${escapeHtml(project.role)}</p>
          </div>
          <div class="star-box star-box-actions">
            <span class="star-label">Actions Taken</span>
            <ul class="modal-list">
              ${project.actions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
          <div class="star-box star-box-result">
            <span class="star-label">Result</span>
            <p><strong>${escapeHtml(project.result)}</strong></p>
          </div>
        </div>

        <div class="project-tags">
          ${project.tools.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="modal-actions" style="margin-top: 1.25rem;">
          <a class="btn btn-primary" href="#contact" id="modalContactBtn">Ask About This Project →</a>
          <button class="btn btn-secondary" type="button" id="modalDoneBtn">Close</button>
        </div>
        ${
          project.isIllustrativeVisual
            ? `<p class="modal-note">Note: Visual shown is a representative reference image — real site photos can be swapped inside <code>assets/</code> anytime.</p>`
            : ""
        }
      </div>
    `;

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalPanel?.focus();

    document.getElementById("modalDoneBtn")?.addEventListener("click", closeProjectModal);
    document.getElementById("modalContactBtn")?.addEventListener("click", closeProjectModal);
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

  /* Experience Accordion Timeline along the stem */
  const experienceTimeline = document.getElementById("experienceTimeline");
  if (experienceTimeline) {
    experienceTimeline.innerHTML = data.experience
      .map((exp, idx) => {
        const isOpen = Boolean(exp.defaultOpen);
        const bodyId = `exp-body-${exp.id || idx}`;

        const innerContent = exp.pillars
          ? `
            <p class="exp-intro">${escapeHtml(exp.intro)}</p>
            <div class="pillar-tabs" role="tablist" aria-label="${escapeHtml(exp.role)} responsibility areas">
              ${exp.pillars
                .map(
                  (p, pIdx) => `
                <button
                  class="pillar-tab ${pIdx === 0 ? "is-active" : ""}"
                  type="button"
                  role="tab"
                  aria-selected="${pIdx === 0}"
                  data-pillar-id="${escapeHtml(p.id)}"
                >${escapeHtml(p.label)}</button>`
                )
                .join("")}
            </div>
            <ul class="exp-bullets" data-pillar-list>
              ${exp.pillars[0].bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>`
          : `
            <p class="exp-intro">${escapeHtml(exp.intro)}</p>
            <ul class="exp-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>`;

        return `
          <article class="exp-accordion reveal ${isOpen ? "is-open" : ""}" data-exp-id="${escapeHtml(exp.id)}">
            <button
              class="exp-accordion-trigger"
              type="button"
              aria-expanded="${isOpen}"
              aria-controls="${escapeHtml(bodyId)}"
            >
              <div class="exp-role-wrap">
                <h3>${escapeHtml(exp.role)}</h3>
                <div class="exp-company">${escapeHtml(exp.company)} · ${escapeHtml(exp.location)}</div>
              </div>
              <div class="exp-trigger-right">
                <div class="exp-meta">
                  <span class="exp-badge">${escapeHtml(exp.badge)}</span>
                  <span class="exp-period">${escapeHtml(exp.period)}</span>
                </div>
                <span class="exp-chevron" aria-hidden="true">${ICONS.chevron}</span>
              </div>
            </button>
            <div class="exp-accordion-body" id="${escapeHtml(bodyId)}" ${isOpen ? "" : "hidden"}>
              ${innerContent}
            </div>
          </article>`;
      })
      .join("");

    experienceTimeline.querySelectorAll(".exp-accordion").forEach((card) => {
      const trigger = card.querySelector(".exp-accordion-trigger");
      const body = card.querySelector(".exp-accordion-body");
      trigger?.addEventListener("click", () => {
        const nextOpen = !card.classList.contains("is-open");
        card.classList.toggle("is-open", nextOpen);
        trigger.setAttribute("aria-expanded", String(nextOpen));
        if (body) body.hidden = !nextOpen;
      });

      const exp = data.experience.find((e) => e.id === card.dataset.expId);
      const list = card.querySelector("[data-pillar-list]");
      card.querySelectorAll(".pillar-tab").forEach((tab) => {
        tab.addEventListener("click", (e) => {
          e.stopPropagation();
          const pillar = exp?.pillars?.find((p) => p.id === tab.dataset.pillarId);
          if (!pillar || !list) return;
          card.querySelectorAll(".pillar-tab").forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          list.innerHTML = pillar.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
        });
      });
    });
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

  /* Render Capabilities (reframed from consulting services) */
  const capabilitiesGrid = document.getElementById("capabilitiesGrid");
  if (capabilitiesGrid && Array.isArray(data.capabilities)) {
    capabilitiesGrid.innerHTML = data.capabilities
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
  let selectedTopic = "BD / Sales Role";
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
      return { error: "Please add your name, email, and a short message." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    const subject = `Regarding ${selectedTopic} — ${name}`;
    const body = [
      `Hi Abhishek,`,
      ``,
      message,
      ``,
      `—`,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company / Role: ${company}` : null,
      `Topic: ${selectedTopic}`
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
    copyText(`To: ${data.profile.email}\nSubject: ${res.subject}\n\n${res.body}`, "Message");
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
