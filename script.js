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

/* ==========================================================================
   Dynamic Layer: Staggered PPT Reveals, Hero Parallax, KPI Count-Up,
   Visual Story Slider & Full-Screen Career Pitch Deck
   ========================================================================== */
(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  /* 1. Staggered PPT-style entrance animations on grids */
  const staggerGroups = [
    { selector: "#metricsGrid .metric-item", cls: "reveal-up", step: 80 },
    { selector: "#projectsGrid .project-card", cls: "reveal-scale", step: 110 },
    { selector: "#capabilitiesGrid .service-card", cls: "reveal-up", step: 95 },
    { selector: "#fieldHighlightsGrid .field-card", cls: "reveal-left", step: 100 }
  ];

  staggerGroups.forEach(({ selector, cls, step }) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      el.classList.add("reveal", cls);
      el.style.setProperty("--reveal-delay", `${idx * step}ms`);
    });
  });

  if ("IntersectionObserver" in window && !prefersReduced) {
    const dynamicObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            dynamicObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -12px 0px" }
    );
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => dynamicObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /* 2. Animated KPI Count-Up when Impact Band enters view */
  function animateValue(el, raw) {
    const match = /^([~≤≥]?)(\d[\d,]*)(.*)$/.exec(raw.trim());
    if (!match || prefersReduced) return;
    const prefix = match[1];
    const target = Number(match[2].replaceAll(",", ""));
    const suffix = match[3];
    if (!Number.isFinite(target) || target === 0) return;

    const duration = 950;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const current = Math.round(target * eased);
      el.textContent = `${prefix}${current.toLocaleString("en-US")}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    }
    requestAnimationFrame(tick);
  }

  const impactBand = document.getElementById("impact");
  if (impactBand && "IntersectionObserver" in window && !prefersReduced) {
    let counted = false;
    const kpiObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !counted) {
            counted = true;
            impactBand.querySelectorAll(".metric-value").forEach((el) => {
              animateValue(el, el.textContent || "");
            });
            kpiObs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    kpiObs.observe(impactBand);
  }

  /* 3. Subtle 60fps scroll-linked parallax on Hero portrait & snapshot card */
  const heroFrame = document.querySelector(".hero-frame");
  const heroCard = document.querySelector(".hero-floating-card");
  let ticking = false;

  function applyParallax() {
    if (prefersReduced || window.innerWidth <= 900) {
      if (heroFrame) heroFrame.style.transform = "";
      if (heroCard) heroCard.style.transform = "";
      ticking = false;
      return;
    }
    const y = Math.min(window.scrollY, 700);
    if (heroFrame) heroFrame.style.transform = `translate3d(0, ${(y * 0.06).toFixed(1)}px, 0)`;
    if (heroCard) heroCard.style.transform = `translate3d(0, ${(y * -0.045).toFixed(1)}px, 0)`;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(applyParallax);
      }
    },
    { passive: true }
  );

  /* 4. Interactive Visual Story Slider (5 slides) */
  const storySlides = [
    {
      pill: "From Lead to Harvest",
      tone: "mint",
      title: "Agritech BD grounded in plant science.",
      text: "Leading a 6-member BD team at Growloc Pvt. Ltd., pairing daily Zoho CRM discipline with an M.Sc. in Botany, B.Sc. in Agriculture, and Hydroponic CEA certification.",
      stat: "Pune, Maharashtra · Open to BD, RevOps & CRM roles",
      image: "assets/hero-cea.jpg",
      alt: "Modern hydroponic glasshouse urban farm"
    },
    {
      pill: "Urban Farming Project",
      tone: "aqua",
      title: "Dual Net-House Setup — Aruna Kapoor",
      text: "Executed two 10×10 net houses running NFT and Dutch bucket systems in parallel with automated irrigation, multi-crop scheduling, and full vendor coordination.",
      stat: "Delivered end-to-end in 3 months",
      image: "assets/project-nft-dutch.jpg",
      alt: "NFT hydroponic channels and Dutch bucket net house"
    },
    {
      pill: "CEA Installation",
      tone: "cream",
      title: "Coco Slab & Dutch Bucket — Ravi Nigam",
      text: "Built two net houses combining multi-planter coco slabs and grow-light-assisted Dutch buckets with automated irrigation and year-round agronomy support.",
      stat: "3 months · Year-round agronomy support",
      image: "assets/project-coco-slab.jpg",
      alt: "Coco slab hydroponic net house with LED grow lights"
    },
    {
      pill: "Zoho CRM & RevOps",
      tone: "sky",
      title: "Operating System for 1,000+ Monthly Leads",
      text: "Designed the BD funnel from scratch inside Zoho CRM — tracking response SLAs, weekly farmer demos, same-day handovers, and monthly Zoho Books reconciliation.",
      stat: "~70% qualified handover · ≤2% Books variance",
      graphic: true
    },
    {
      pill: "Career & Field Track",
      tone: "pink",
      title: "From Field Exhibitions to BDM Leadership",
      text: "Direct sales at Kisan Exhibition (Dec 2025), RAWE multi-site leadership, B2B/HoReCa trading ownership, and promotion to Business Development Manager.",
      stat: "M.Sc. Botany (CGPA 8.27) · B.Sc. Agri (CGPA 7.47)",
      image: "assets/profile-photo.jpg",
      alt: "Portrait of Abhishek Tale",
      portrait: true
    }
  ];

  const track = document.getElementById("storySliderTrack");
  const dotsWrap = document.getElementById("storyDots");
  const counterEl = document.getElementById("storyCounter");
  const progressBar = document.getElementById("storyProgressBar");
  const pauseBtn = document.getElementById("sliderPauseBtn");
  const prevBtn = document.getElementById("sliderPrevBtn");
  const nextBtn = document.getElementById("sliderNextBtn");
  const sliderRoot = document.getElementById("storySlider");

  let slideIdx = 0;
  let paused = prefersReduced;
  let autoTimer = null;
  const SLIDE_MS = 5200;

  function renderStorySlider() {
    if (!track || !dotsWrap) return;

    track.innerHTML = storySlides
      .map((s, i) => {
        const mediaHtml = s.graphic
          ? `<div class="story-slide-graphic">
               <div>
                 <span class="eyebrow eyebrow-light" style="margin-bottom:0.35rem;">Live Operating Benchmarks</span>
                 <h4 style="font-size:1.35rem; margin:0;">Growloc BD &amp; Zoho CRM</h4>
               </div>
               <div class="story-kpi-grid">
                 <div class="story-kpi-card"><strong>1,000+</strong><span>Monthly Meta leads</span></div>
                 <div class="story-kpi-card"><strong>~70%</strong><span>Handover to sales</span></div>
                 <div class="story-kpi-card"><strong>3–4 hrs</strong><span>First-response SLA</span></div>
                 <div class="story-kpi-card"><strong>≤2%</strong><span>Zoho Books variance</span></div>
               </div>
             </div>`
          : `<div class="story-slide-media ${s.portrait ? "is-portrait" : ""}">
               <img src="${esc(s.image)}" alt="${esc(s.alt)}" loading="lazy" decoding="async" />
             </div>`;

        return `
          <article class="story-slide ${i === slideIdx ? "is-active" : ""}" data-slide-index="${i}">
            ${mediaHtml}
            <div class="story-slide-copy">
              <span class="story-pill" data-tone="${esc(s.tone)}">${esc(s.pill)}</span>
              <h3>${esc(s.title)}</h3>
              <p>${esc(s.text)}</p>
              <div class="story-slide-stat">${esc(s.stat)}</div>
            </div>
          </article>`;
      })
      .join("");

    dotsWrap.innerHTML = storySlides
      .map(
        (_, i) => `
      <button
        class="story-dot ${i === slideIdx ? "is-active" : ""}"
        type="button"
        role="tab"
        aria-selected="${i === slideIdx}"
        aria-label="Go to slide ${i + 1}"
        data-dot="${i}"
      ></button>`
      )
      .join("");

    dotsWrap.querySelectorAll(".story-dot").forEach((dot) => {
      dot.addEventListener("click", () => goToSlide(Number(dot.dataset.dot)));
    });
    updateSliderChrome();
  }

  function restartProgress() {
    if (!progressBar) return;
    progressBar.style.transition = "none";
    progressBar.style.width = "0%";
    if (!paused) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          progressBar.style.transition = `width ${SLIDE_MS}ms linear`;
          progressBar.style.width = "100%";
        });
      });
    }
  }

  function updateSliderChrome() {
    if (counterEl) {
      counterEl.textContent = `${String(slideIdx + 1).padStart(2, "0")} / ${String(storySlides.length).padStart(2, "0")}`;
    }
    track?.querySelectorAll(".story-slide").forEach((el, i) => {
      el.classList.toggle("is-active", i === slideIdx);
      el.classList.toggle("is-prev", i < slideIdx);
    });
    dotsWrap?.querySelectorAll(".story-dot").forEach((dot, i) => {
      const active = i === slideIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
    restartProgress();
  }

  function goToSlide(next) {
    slideIdx = (next + storySlides.length) % storySlides.length;
    updateSliderChrome();
    resetAutoTimer();
  }

  function resetAutoTimer() {
    clearInterval(autoTimer);
    if (!paused) {
      autoTimer = setInterval(() => {
        slideIdx = (slideIdx + 1) % storySlides.length;
        updateSliderChrome();
      }, SLIDE_MS);
    }
  }

  function setPaused(val) {
    paused = val;
    if (pauseBtn) {
      pauseBtn.querySelector(".icon-pause")?.toggleAttribute("hidden", paused);
      pauseBtn.querySelector(".icon-play")?.toggleAttribute("hidden", !paused);
      pauseBtn.setAttribute("aria-label", paused ? "Play auto-slide" : "Pause auto-slide");
    }
    resetAutoTimer();
    restartProgress();
  }

  prevBtn?.addEventListener("click", () => goToSlide(slideIdx - 1));
  nextBtn?.addEventListener("click", () => goToSlide(slideIdx + 1));
  pauseBtn?.addEventListener("click", () => setPaused(!paused));

  sliderRoot?.addEventListener("mouseenter", () => {
    clearInterval(autoTimer);
    if (progressBar) progressBar.style.transition = "none";
  });
  sliderRoot?.addEventListener("mouseleave", () => {
    if (!paused) {
      resetAutoTimer();
      restartProgress();
    }
  });

  renderStorySlider();
  resetAutoTimer();

  /* 5. Full-Screen PPT Career Pitch Deck */
  const deckOverlay = document.getElementById("deckOverlay");
  const deckStage = document.getElementById("deckStage");
  const deckCounter = document.getElementById("deckCounter");
  const deckDots = document.getElementById("deckDots");
  const deckProgress = document.getElementById("deckProgressFill");
  const openDeckBtn = document.getElementById("openDeckBtn");
  const mobileDeckBtn = document.getElementById("mobileDeckBtn");
  const closeDeckBtn = document.getElementById("closeDeckBtn");
  const deckPrevBtn = document.getElementById("deckPrevBtn");
  const deckNextBtn = document.getElementById("deckNextBtn");

  const deckSlides = [
    () => `
      <div class="deck-slide-card deck-grid-2">
        <div>
          <span class="eyebrow eyebrow-light">Slide 01 · Career Overview</span>
          <h2>Abhishek Tale</h2>
          <p class="deck-lead">Business Development Manager specializing in <strong style="color:var(--pastel-mint);">Agritech BD</strong>, <strong style="color:var(--pastel-sky);">Zoho CRM &amp; Books</strong>, and <strong style="color:var(--pastel-pink);">Urban Farming Delivery</strong> — based in Pune, India.</p>
          <div class="hero-role-chips" style="margin-top:1.5rem;">
            <span class="role-chip chip-mint">6-Member BD Team</span>
            <span class="role-chip chip-sky">1,000+ Monthly Leads</span>
            <span class="role-chip chip-pink">M.Sc. Botany · 8.27</span>
          </div>
        </div>
        <div class="deck-portrait">
          <img src="assets/profile-photo.jpg" alt="Abhishek Tale" />
        </div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="eyebrow eyebrow-light">Slide 02 · Measured Impact</span>
        <h2>Numbers built on real pipelines.</h2>
        <div class="deck-grid-3">
          ${data.metrics
            .map(
              (m, i) => `
            <div class="deck-mini-card">
              <strong style="font-size:1.95rem; color:${["#baf2bb","#baf2d8","#bad7f2","#f2bac9","#f2e2ba","#bad7f2"][i]};">${esc(m.value)}</strong>
              <strong style="font-size:0.95rem;">${esc(m.label)}</strong>
              <span>${esc(m.detail)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="eyebrow eyebrow-light">Slide 03 · Pipeline Ownership</span>
        <h2>Meta lead → Qualify → Demo → Sales handover.</h2>
        <div class="deck-grid-3" style="grid-template-columns: repeat(2, 1fr);">
          ${data.pipelineStages
            .map(
              (s) => `
            <div class="deck-mini-card">
              <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--pastel-mint);">STEP ${esc(s.step)} · ${esc(s.sla)}</span>
              <strong style="margin-top:0.35rem;">${esc(s.title)}</strong>
              <span>${esc(s.metric)} — ${esc(s.summary)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="eyebrow eyebrow-light">Slide 04 · Projects Delivered</span>
        <h2>Urban farming &amp; CRM systems in production.</h2>
        <div class="deck-grid-3">
          ${data.projects
            .map(
              (p) => `
            <div class="deck-mini-card">
              <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--pastel-aqua);">${esc(p.categoryLabel)}</span>
              <strong style="margin-top:0.35rem;">${esc(p.title)}</strong>
              <span><b style="color:#f3f6f4;">Result:</b> ${esc(p.result)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="eyebrow eyebrow-light">Slide 05 · Track &amp; Credentials</span>
        <h2>Commercial discipline + botany training.</h2>
        <div class="deck-grid-3">
          <div class="deck-mini-card">
            <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--pastel-mint);">Aug 2026 – Present</span>
            <strong style="margin-top:0.35rem;">BD Manager · Growloc</strong>
            <span>6-member BD team, Zoho CRM dashboards, pricing guardrails &amp; monthly MIS.</span>
          </div>
          <div class="deck-mini-card">
            <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--pastel-sky);">Sept 2025 – Aug 2026</span>
            <strong style="margin-top:0.35rem;">Sales Executive · Growloc</strong>
            <span>Owned B2B/HoReCa trading vertical + led 2 turnkey urban farming projects.</span>
          </div>
          <div class="deck-mini-card">
            <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--pastel-pink);">Education &amp; Cert</span>
            <strong style="margin-top:0.35rem;">M.Sc. Botany · 8.27 CGPA</strong>
            <span>B.Sc. Agriculture (7.47 CGPA) · Hydroponic Farming CEA Certification (2026).</span>
          </div>
        </div>
      </div>`,
    () => `
      <div class="deck-slide-card" style="text-align:center;">
        <span class="eyebrow eyebrow-light">Slide 06 · Let's Connect</span>
        <h2>Open to Agritech BD, Revenue Ops &amp; CRM roles.</h2>
        <p class="deck-lead" style="margin:0 auto 1.75rem;">Based in Pune, Maharashtra. Happy to walk through my CRM dashboards, sales playbooks, or field projects on a quick call.</p>
        <div class="deck-grid-3">
          <div class="deck-mini-card">
            <strong style="color:var(--pastel-mint);">Email</strong>
            <span>abhishektale45@gmail.com</span>
          </div>
          <div class="deck-mini-card">
            <strong style="color:var(--pastel-sky);">Phone / WhatsApp</strong>
            <span>+91 86684 46482</span>
          </div>
          <div class="deck-mini-card">
            <strong style="color:var(--pastel-pink);">LinkedIn</strong>
            <span>linkedin.com/in/abhishektale1</span>
          </div>
        </div>
        <div style="margin-top:1.75rem;">
          <a class="btn deck-next-btn btn-lg" href="#contact" id="deckContactJump">Go to Contact Form →</a>
        </div>
      </div>`
  ];

  let deckIdx = 0;

  function renderDeckSlide() {
    if (!deckStage || !deckDots) return;
    deckStage.innerHTML = deckSlides[deckIdx]();
    if (deckCounter) {
      deckCounter.textContent = `${String(deckIdx + 1).padStart(2, "0")} / ${String(deckSlides.length).padStart(2, "0")}`;
    }
    if (deckProgress) {
      deckProgress.style.width = `${((deckIdx + 1) / deckSlides.length) * 100}%`;
    }
    if (deckPrevBtn) deckPrevBtn.disabled = deckIdx === 0;
    if (deckNextBtn) {
      deckNextBtn.textContent = deckIdx === deckSlides.length - 1 ? "Restart Deck ↻" : "Next Slide →";
    }
    deckDots.innerHTML = deckSlides
      .map(
        (_, i) =>
          `<button class="deck-dot ${i === deckIdx ? "is-active" : ""}" type="button" aria-label="Slide ${i + 1}" data-deck-dot="${i}"></button>`
      )
      .join("");
    deckDots.querySelectorAll(".deck-dot").forEach((d) => {
      d.addEventListener("click", () => {
        deckIdx = Number(d.dataset.deckDot);
        renderDeckSlide();
      });
    });
    document.getElementById("deckContactJump")?.addEventListener("click", closeDeck);
  }

  function openDeck() {
    if (!deckOverlay) return;
    deckIdx = 0;
    renderDeckSlide();
    deckOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    const drawer = document.getElementById("mobileDrawer");
    if (drawer) drawer.hidden = true;
    document.getElementById("mobileMenuBtn")?.setAttribute("aria-expanded", "false");
  }

  function closeDeck() {
    if (!deckOverlay) return;
    deckOverlay.hidden = true;
    document.body.style.overflow = "";
  }

  openDeckBtn?.addEventListener("click", openDeck);
  mobileDeckBtn?.addEventListener("click", openDeck);
  closeDeckBtn?.addEventListener("click", closeDeck);
  deckPrevBtn?.addEventListener("click", () => {
    if (deckIdx > 0) {
      deckIdx -= 1;
      renderDeckSlide();
    }
  });
  deckNextBtn?.addEventListener("click", () => {
    deckIdx = deckIdx < deckSlides.length - 1 ? deckIdx + 1 : 0;
    renderDeckSlide();
  });

  document.addEventListener("keydown", (e) => {
    if (!deckOverlay || deckOverlay.hidden) return;
    if (e.key === "Escape") closeDeck();
    if (e.key === "ArrowRight" && deckIdx < deckSlides.length - 1) {
      deckIdx += 1;
      renderDeckSlide();
    }
    if (e.key === "ArrowLeft" && deckIdx > 0) {
      deckIdx -= 1;
      renderDeckSlide();
    }
  });
})();

/* ==========================================================================
   Hyperfarm-Inspired Interactive Layer:
   1. Hero pulsing hotspots  2. Infinite marquee  3. Word-by-word scroll reveal
   ========================================================================== */
(function () {
  "use strict";

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Hero Pulsing Hotspots */
  const hotspotData = {
    crm: {
      title: "Zoho CRM & Books Daily",
      desc: "Customized lead pipeline, live caller dashboards & ≤2% monthly Books reconciliation."
    },
    team: {
      title: "6-Member BD Team Lead",
      desc: "Handling ~1,000 Meta leads/month with 3–4 hr first-response SLA & ~70% handover."
    },
    botany: {
      title: "M.Sc. Botany · CGPA 8.27",
      desc: "B.Sc. Agriculture (7.47 CGPA) + Hydroponic Farming CEA Certification (2026)."
    }
  };

  const hotspotsWrap = document.getElementById("heroHotspots");
  const tooltip = document.getElementById("hotspotTooltip");
  const tipTitle = document.getElementById("hotspotTitle");
  const tipDesc = document.getElementById("hotspotDesc");
  let activePin = null;

  function closeHotspot() {
    if (tooltip) tooltip.hidden = true;
    hotspotsWrap?.querySelectorAll(".hotspot-pin").forEach((p) => {
      p.setAttribute("aria-expanded", "false");
    });
    activePin = null;
  }

  hotspotsWrap?.querySelectorAll(".hotspot-pin").forEach((pin) => {
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      const key = pin.dataset.hotspot;
      if (activePin === key) {
        closeHotspot();
        return;
      }
      const info = hotspotData[key];
      if (!info || !tooltip || !tipTitle || !tipDesc) return;
      tipTitle.textContent = info.title;
      tipDesc.textContent = info.desc;
      tooltip.hidden = false;
      hotspotsWrap.querySelectorAll(".hotspot-pin").forEach((p) => {
        p.setAttribute("aria-expanded", String(p === pin));
      });
      activePin = key;
    });
  });

  document.addEventListener("click", (e) => {
    if (activePin && hotspotsWrap && !hotspotsWrap.contains(e.target)) {
      closeHotspot();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activePin) closeHotspot();
  });

  /* 2. Infinite Marquee Ticker */
  const marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack) {
    const items = [
      "Zoho CRM",
      "Zoho Books",
      "Zoho Inventory",
      "1,000+ Meta Leads / mo",
      "NFT Hydroponics",
      "Dutch Bucket",
      "Coco Slab Systems",
      "B2B & HoReCa Sales",
      "CEA Certified",
      "MIS Reporting (≤2%)",
      "Pune, Maharashtra"
    ];
    const html = items
      .map((item) => `<span class="marquee-item"><span class="marquee-dot" aria-hidden="true"></span>${item}</span>`)
      .join("");
    marqueeTrack.innerHTML = html + html;
  }

  /* 3. Scroll-Progress Word-by-Word Reveal on About Summary */
  const aboutSummary = document.getElementById("aboutSummary");
  if (aboutSummary && !prefersReduced) {
    const text = aboutSummary.textContent.trim();
    const words = text.split(/\s+/);
    aboutSummary.innerHTML = words
      .map((w) => `<span class="scroll-word">${w}</span>`)
      .join(" ");

    const wordEls = Array.from(aboutSummary.querySelectorAll(".scroll-word"));

    function lightWordsOnScroll() {
      const rect = aboutSummary.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.9;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.max(0, Math.min(1, raw));
      const litCount = Math.round(progress * wordEls.length);

      wordEls.forEach((el, idx) => {
        el.classList.toggle("is-lit", idx < litCount);
      });
    }

    window.addEventListener("scroll", lightWordsOnScroll, { passive: true });
    lightWordsOnScroll();
  }
})();
