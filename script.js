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

  /* Toast & Copy */
  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied`);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(`${label} copied`);
      } catch {
        showToast(text);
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

  /* Minimal Header Scroll State & Full-Screen Mobile Menu */
  const header = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.hidden = !open;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileMenuBtn?.addEventListener("click", () => {
    setDrawerOpen(mobileMenuBtn.getAttribute("aria-expanded") !== "true");
  });

  mobileDrawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setDrawerOpen(false));
  });

  /* Hero & About Copy */
  const heroSubtitle = document.getElementById("heroSubtitle");
  if (heroSubtitle) heroSubtitle.textContent = data.profile.subheadline;

  const aboutSummary = document.getElementById("aboutSummary");
  if (aboutSummary) aboutSummary.textContent = data.profile.summary;

  const howIWorkList = document.getElementById("howIWorkList");
  if (howIWorkList && Array.isArray(data.profile.howIWork)) {
    howIWorkList.innerHTML = data.profile.howIWork
      .map((s) => `<li><span>${esc(s)}</span></li>`)
      .join("");
  }

  /* Full-Viewport Featured Project Cover Bands */
  const featuredBands = document.getElementById("featuredBands");
  const allProjects = [...data.projects, ...(data.sideProjects || [])];

  if (featuredBands) {
    featuredBands.innerHTML = allProjects
      .map((p, idx) => {
        const mediaInner = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" decoding="async" />`
          : `<div class="featured-band-art" aria-hidden="true">
               <div class="featured-crm-kpis">
                 <div class="featured-crm-kpi"><strong>1,000+</strong><span>Monthly Leads</span></div>
                 <div class="featured-crm-kpi"><strong>~70%</strong><span>Handover Rate</span></div>
                 <div class="featured-crm-kpi"><strong>3–4 hrs</strong><span>Response SLA</span></div>
                 <div class="featured-crm-kpi"><strong>≤2%</strong><span>Books Variance</span></div>
               </div>
             </div>`;

        return `
          <article class="featured-band ed-reveal" data-project-id="${esc(p.id)}" tabindex="0" role="button" aria-label="Open case study: ${esc(p.title)}">
            <div class="featured-band-media parallax-media" data-parallax="0.12">
              ${mediaInner}
            </div>
            <div class="featured-band-scrim" aria-hidden="true"></div>
            <div class="featured-band-content">
              <span class="featured-band-label ed-stagger" style="--stagger:0ms">
                0${idx + 1} · ${esc(p.categoryLabel)} · ${esc(p.timeline)}
              </span>
              <h2 class="featured-band-title ed-stagger" style="--stagger:110ms">${esc(p.title)}</h2>
              <p class="featured-band-desc ed-stagger" style="--stagger:220ms">${esc(p.summary)}</p>
              <span class="featured-band-cta ed-stagger" style="--stagger:300ms">View Case Study →</span>
            </div>
          </article>`;
      })
      .join("");

    featuredBands.querySelectorAll(".featured-band").forEach((band) => {
      const open = () => openProjectModal(band.dataset.projectId);
      band.addEventListener("click", open);
      band.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* Secondary 2-Column Editorial Grid (Field Highlights) */
  const fieldHighlightsGrid = document.getElementById("fieldHighlightsGrid");
  if (fieldHighlightsGrid && Array.isArray(data.fieldHighlights)) {
    fieldHighlightsGrid.innerHTML = data.fieldHighlights
      .map(
        (item, idx) => `
      <article class="ed-grid-item ed-reveal">
        <span class="ed-label ed-stagger" style="--stagger:${idx * 60}ms">${esc(item.tag)} · ${esc(item.period)}</span>
        <h3 class="ed-stagger" style="--stagger:${idx * 60 + 80}ms">${esc(item.title)}</h3>
        <p class="ed-stagger" style="--stagger:${idx * 60 + 160}ms">${esc(item.summary)}</p>
      </article>`
      )
      .join("");
  }

  /* Metrics Band */
  const metricsGrid = document.getElementById("metricsGrid");
  if (metricsGrid && Array.isArray(data.metrics)) {
    metricsGrid.innerHTML = data.metrics
      .map(
        (m, idx) => `
      <div class="metric-item ed-reveal">
        <div class="metric-value ed-stagger" style="--stagger:${idx * 60}ms">${esc(m.value)}</div>
        <div class="metric-label ed-stagger" style="--stagger:${idx * 60 + 60}ms">${esc(m.label)}</div>
        <div class="metric-detail ed-stagger" style="--stagger:${idx * 60 + 120}ms">${esc(m.detail)}</div>
      </div>`
      )
      .join("");
  }

  /* Education & Competencies */
  const educationList = document.getElementById("educationList");
  if (educationList) {
    educationList.innerHTML = data.education
      .map(
        (ed) => `
      <div class="edu-item">
        <strong>${esc(ed.degree)}</strong>
        <span class="edu-inst">${esc(ed.institution)}</span>
        <div class="edu-meta"><span>${esc(ed.period)}</span><span>${esc(ed.meta)}</span></div>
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
        <h4>${esc(g.group)}</h4>
        <div class="comp-tags">${g.items.map((item) => `<span>${esc(item)}</span>`).join(" · ")}</div>
      </div>`
      )
      .join("");
  }

  /* Capabilities (2-Column Editorial Grid) */
  const capabilitiesGrid = document.getElementById("capabilitiesGrid");
  if (capabilitiesGrid && Array.isArray(data.capabilities)) {
    capabilitiesGrid.innerHTML = data.capabilities
      .map(
        (c, idx) => `
      <article class="ed-grid-item ed-reveal">
        <span class="ed-label ed-stagger" style="--stagger:${idx * 50}ms">${esc(c.eyebrow)}</span>
        <h3 class="ed-stagger" style="--stagger:${idx * 50 + 80}ms">${esc(c.title)}</h3>
        <p class="ed-stagger" style="--stagger:${idx * 50 + 150}ms">${esc(c.summary)}</p>
        <ul class="ed-grid-list ed-stagger" style="--stagger:${idx * 50 + 210}ms">
          ${c.deliverables.map((d) => `<li>${esc(d)}</li>`).join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  /* Interactive 4-Stage Pipeline */
  const pipelineFlow = document.getElementById("pipelineFlow");
  const pipelineTrackFill = document.getElementById("pipelineTrackFill");
  const pipelineDetail = document.getElementById("pipelineDetail");
  let activeStageId = data.pipelineStages[0]?.id;

  function renderPipelineDetail(stage) {
    if (!pipelineDetail || !stage) return;
    if (pipelineTrackFill) {
      pipelineTrackFill.style.width = "100%";
      pipelineTrackFill.style.transform = `scaleX(${stage.progress / 100})`;
    }
    pipelineDetail.innerHTML = `
      <div>
        <h3>${esc(stage.title)}</h3>
        <span class="pipeline-sla-badge">${esc(stage.sla)}</span>
        <p class="stage-desc">${esc(stage.summary)}</p>
        <ul class="stage-highlights">
          ${stage.whatIDo.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>
      <aside class="pipeline-metric-box">
        <small>Stage ${esc(stage.step)} Benchmark</small>
        <strong class="pipeline-metric-value">${esc(stage.metric)}</strong>
        <span style="color: var(--ink-secondary); font-size: 0.88rem;">${esc(stage.metricLabel)}</span>
        <div class="pipeline-tools">
          ${stage.tools.map((t) => `<span class="pipeline-tool-chip">${esc(t)}</span>`).join("")}
        </div>
      </aside>
    `;
  }

  if (pipelineFlow) {
    pipelineFlow.innerHTML = data.pipelineStages
      .map(
        (s) => `
      <button
        class="pipeline-step ${s.id === activeStageId ? "is-active" : ""}"
        type="button"
        role="tab"
        aria-selected="${s.id === activeStageId}"
        data-stage-id="${esc(s.id)}"
      >
        <span class="pipeline-step-num">STEP ${esc(s.step)}</span>
        <strong>${esc(s.shortLabel)}</strong>
        <small>${esc(s.sla)}</small>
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

  /* Visual Walkthrough Slider */
  const storySlides = [
    {
      pill: "From Lead to Harvest",
      title: "Agritech BD grounded in plant science.",
      text: "Leading a 6-member BD team at Growloc Pvt. Ltd., pairing daily Zoho CRM discipline with an M.Sc. in Botany, B.Sc. in Agriculture, and Hydroponic CEA certification.",
      stat: "Pune, Maharashtra · Open to BD, RevOps & CRM roles",
      image: "assets/hero-cea.jpg",
      alt: "Modern hydroponic glasshouse urban farm"
    },
    {
      pill: "Urban Farming Project",
      title: "Dual Net-House Setup — Aruna Kapoor",
      text: "Executed two 10×10 net houses running NFT and Dutch bucket systems in parallel with automated irrigation and full vendor coordination.",
      stat: "Delivered end-to-end in 3 months",
      image: "assets/project-nft-dutch.jpg",
      alt: "NFT hydroponic channels and Dutch bucket net house"
    },
    {
      pill: "CEA Installation",
      title: "Coco Slab & Dutch Bucket — Ravi Nigam",
      text: "Built two net houses combining multi-planter coco slabs and grow-light-assisted Dutch buckets with automated irrigation and year-round agronomy support.",
      stat: "3 months · Year-round agronomy support",
      image: "assets/project-coco-slab.jpg",
      alt: "Coco slab hydroponic net house with LED grow lights"
    },
    {
      pill: "Zoho CRM & RevOps",
      title: "Operating System for 1,000+ Monthly Leads",
      text: "Designed the BD funnel from scratch inside Zoho CRM — tracking response SLAs, weekly farmer demos, same-day handovers, and monthly Zoho Books reconciliation.",
      stat: "~70% qualified handover · ≤2% Books variance",
      graphic: true
    },
    {
      pill: "Career & Field Track",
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

  if (track && dotsWrap) {
    track.innerHTML = storySlides
      .map((s, i) => {
        const mediaHtml = s.graphic
          ? `<div class="story-slide-graphic">
               <span class="ed-label" style="color: rgba(250,249,246,0.65);">Operating Benchmarks</span>
               <h4 style="font-size:1.35rem; font-weight:400; margin-top:0.35rem;">Growloc BD &amp; Zoho CRM</h4>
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
          <article class="story-slide ${i === slideIdx ? "is-active" : ""}">
            ${mediaHtml}
            <div class="story-slide-copy">
              <span class="ed-label">${esc(s.pill)}</span>
              <h3>${esc(s.title)}</h3>
              <p>${esc(s.text)}</p>
              <div class="story-slide-stat">${esc(s.stat)}</div>
            </div>
          </article>`;
      })
      .join("");

    dotsWrap.innerHTML = storySlides
      .map(
        (_, i) =>
          `<button class="story-dot ${i === slideIdx ? "is-active" : ""}" type="button" aria-label="Go to slide ${i + 1}" data-dot="${i}"></button>`
      )
      .join("");

    dotsWrap.querySelectorAll(".story-dot").forEach((dot) => {
      dot.addEventListener("click", () => goToSlide(Number(dot.dataset.dot)));
    });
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
    });
    dotsWrap?.querySelectorAll(".story-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === slideIdx);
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

  prevBtn?.addEventListener("click", () => goToSlide(slideIdx - 1));
  nextBtn?.addEventListener("click", () => goToSlide(slideIdx + 1));
  pauseBtn?.addEventListener("click", () => {
    paused = !paused;
    pauseBtn.querySelector(".icon-pause")?.toggleAttribute("hidden", paused);
    pauseBtn.querySelector(".icon-play")?.toggleAttribute("hidden", !paused);
    resetAutoTimer();
    restartProgress();
  });
  sliderRoot?.addEventListener("mouseenter", () => clearInterval(autoTimer));
  sliderRoot?.addEventListener("mouseleave", () => {
    if (!paused) {
      resetAutoTimer();
      restartProgress();
    }
  });
  updateSliderChrome();
  resetAutoTimer();

  /* Experience Accordion */
  const experienceTimeline = document.getElementById("experienceTimeline");
  if (experienceTimeline) {
    experienceTimeline.innerHTML = data.experience
      .map((exp, idx) => {
        const isOpen = Boolean(exp.defaultOpen);
        const bodyId = `exp-body-${exp.id || idx}`;
        const inner = exp.pillars
          ? `
            <p class="exp-intro">${esc(exp.intro)}</p>
            <div class="pillar-tabs" role="tablist">
              ${exp.pillars
                .map(
                  (p, pIdx) =>
                    `<button class="pillar-tab ${pIdx === 0 ? "is-active" : ""}" type="button" role="tab" aria-selected="${pIdx === 0}" data-pillar-id="${esc(p.id)}">${esc(p.label)}</button>`
                )
                .join("")}
            </div>
            <ul class="exp-bullets" data-pillar-list>
              ${exp.pillars[0].bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>`
          : `
            <p class="exp-intro">${esc(exp.intro)}</p>
            <ul class="exp-bullets">
              ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>`;

        return `
          <article class="exp-accordion ed-reveal ${isOpen ? "is-open" : ""}" data-exp-id="${esc(exp.id)}">
            <button class="exp-accordion-trigger" type="button" aria-expanded="${isOpen}" aria-controls="${esc(bodyId)}">
              <div class="exp-role-wrap">
                <h3>${esc(exp.role)}</h3>
                <div class="exp-company">${esc(exp.company)} · ${esc(exp.location)}</div>
              </div>
              <div class="exp-trigger-right">
                <span class="exp-period">${esc(exp.period)}</span>
                <span class="exp-chevron" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
                </span>
              </div>
            </button>
            <div class="exp-accordion-body" id="${esc(bodyId)}" ${isOpen ? "" : "hidden"}>${inner}</div>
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
          list.innerHTML = pillar.bullets.map((b) => `<li>${esc(b)}</li>`).join("");
        });
      });
    });
  }

  /* Case Study Modal */
  const modalBackdrop = document.getElementById("projectModal");
  const modalPanel = modalBackdrop?.querySelector(".modal-panel");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let lastFocus = null;

  function openProjectModal(projectId) {
    const p = allProjects.find((item) => item.id === projectId);
    if (!p || !modalBackdrop || !modalBody) return;
    lastFocus = document.activeElement;
    const heroHtml = p.image
      ? `<img class="modal-hero-img" src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" />`
      : `<div class="modal-hero-banner">
           <span class="ed-label" style="color: rgba(250,249,246,0.68);">${esc(p.categoryLabel)}</span>
           <h3 id="modalTitle" style="margin-top:0.5rem;">${esc(p.title)}</h3>
           <p style="color: rgba(250,249,246,0.72); margin-top:0.4rem;">${esc(p.clientContext)} · ${esc(p.timeline)}</p>
         </div>`;

    modalBody.innerHTML = `
      ${heroHtml}
      <div class="modal-content">
        ${
          p.image
            ? `<span class="ed-label">${esc(p.categoryLabel)} · ${esc(p.timeline)}</span>
               <h3 id="modalTitle" style="margin-top:0.45rem;">${esc(p.title)}</h3>`
            : ""
        }
        <div class="star-grid">
          <div class="star-box"><span class="star-label">Problem</span><p>${esc(p.problem)}</p></div>
          <div class="star-box"><span class="star-label">My Role</span><p>${esc(p.role)}</p></div>
          <div class="star-box star-box-actions"><span class="star-label">Actions Taken</span><ul class="modal-list">${p.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
          <div class="star-box star-box-result"><span class="star-label">Result</span><p><strong>${esc(p.result)}</strong></p></div>
        </div>
        <div class="modal-actions">
          <a class="btn-editorial" href="#contact" id="modalContactBtn">Ask About This Project →</a>
          <button class="btn-editorial-ghost" type="button" id="modalDoneBtn">Close</button>
        </div>
        ${p.isIllustrativeVisual ? `<p class="modal-note">Representative reference visual — swap in real site photography in <code>assets/</code> anytime.</p>` : ""}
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
    lastFocus?.focus?.();
  }

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });

  /* Deck View */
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
          <span class="ed-label" style="color:rgba(250,249,246,0.65);">01 · Overview</span>
          <h2 style="margin-top:0.65rem;">Abhishek Tale</h2>
          <p class="deck-lead">Business Development Manager specializing in Agritech BD, Zoho CRM &amp; Books, and turnkey urban farming delivery in Pune, India.</p>
        </div>
        <div class="deck-portrait"><img src="assets/profile-photo.jpg" alt="Abhishek Tale" /></div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="ed-label" style="color:rgba(250,249,246,0.65);">02 · Impact</span>
        <h2 style="margin-top:0.65rem;">Measured outcomes.</h2>
        <div class="deck-grid-3">${data.metrics.map((m) => `<div class="deck-mini-card"><strong style="font-size:1.85rem;font-weight:300;">${esc(m.value)}</strong><strong>${esc(m.label)}</strong><span>${esc(m.detail)}</span></div>`).join("")}</div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="ed-label" style="color:rgba(250,249,246,0.65);">03 · Pipeline</span>
        <h2 style="margin-top:0.65rem;">Meta lead → Qualify → Demo → Handover.</h2>
        <div class="deck-grid-3" style="grid-template-columns:repeat(2,1fr);">${data.pipelineStages.map((s) => `<div class="deck-mini-card"><span>Step ${esc(s.step)} · ${esc(s.sla)}</span><strong>${esc(s.title)}</strong><span>${esc(s.metric)} — ${esc(s.summary)}</span></div>`).join("")}</div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="ed-label" style="color:rgba(250,249,246,0.65);">04 · Projects</span>
        <h2 style="margin-top:0.65rem;">Selected systems &amp; installations.</h2>
        <div class="deck-grid-3">${data.projects.map((p) => `<div class="deck-mini-card"><span>${esc(p.categoryLabel)}</span><strong>${esc(p.title)}</strong><span>${esc(p.result)}</span></div>`).join("")}</div>
      </div>`,
    () => `
      <div class="deck-slide-card">
        <span class="ed-label" style="color:rgba(250,249,246,0.65);">05 · Credentials</span>
        <h2 style="margin-top:0.65rem;">Commercial leadership + botany training.</h2>
        <div class="deck-grid-3">
          <div class="deck-mini-card"><span>Aug 2026 – Present</span><strong>BD Manager · Growloc</strong><span>6-member BD team, Zoho CRM dashboards &amp; monthly MIS.</span></div>
          <div class="deck-mini-card"><span>Sept 2025 – Aug 2026</span><strong>Sales Executive · Growloc</strong><span>B2B/HoReCa trading + 2 urban farming projects.</span></div>
          <div class="deck-mini-card"><span>Education</span><strong>M.Sc. Botany · 8.27 CGPA</strong><span>B.Sc. Agri (7.47) · CEA Certification (2026).</span></div>
        </div>
      </div>`,
    () => `
      <div class="deck-slide-card" style="text-align:center;">
        <span class="ed-label" style="color:rgba(250,249,246,0.65);">06 · Contact</span>
        <h2 style="margin-top:0.65rem;">Open to Agritech BD, RevOps &amp; CRM roles.</h2>
        <p class="deck-lead" style="margin:0 auto 2rem;">abhishektale45@gmail.com · +91 86684 46482 · Pune, India</p>
        <a class="btn-editorial deck-btn-solid-light" href="#contact" id="deckContactJump">Go to Contact Form →</a>
      </div>`
  ];

  let deckIdx = 0;

  function renderDeck() {
    if (!deckStage || !deckDots) return;
    deckStage.innerHTML = deckSlides[deckIdx]();
    if (deckCounter) deckCounter.textContent = `${String(deckIdx + 1).padStart(2, "0")} / ${String(deckSlides.length).padStart(2, "0")}`;
    if (deckProgress) deckProgress.style.width = `${((deckIdx + 1) / deckSlides.length) * 100}%`;
    if (deckPrevBtn) deckPrevBtn.disabled = deckIdx === 0;
    if (deckNextBtn) deckNextBtn.textContent = deckIdx === deckSlides.length - 1 ? "Restart ↻" : "Next →";
    deckDots.innerHTML = deckSlides.map((_, i) => `<button class="deck-dot ${i === deckIdx ? "is-active" : ""}" type="button" aria-label="Slide ${i + 1}" data-d="${i}"></button>`).join("");
    deckDots.querySelectorAll(".deck-dot").forEach((d) => {
      d.addEventListener("click", () => {
        deckIdx = Number(d.dataset.d);
        renderDeck();
      });
    });
    document.getElementById("deckContactJump")?.addEventListener("click", closeDeck);
  }

  function openDeck() {
    if (!deckOverlay) return;
    setDrawerOpen(false);
    deckIdx = 0;
    renderDeck();
    deckOverlay.hidden = false;
    document.body.style.overflow = "hidden";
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
      renderDeck();
    }
  });
  deckNextBtn?.addEventListener("click", () => {
    deckIdx = deckIdx < deckSlides.length - 1 ? deckIdx + 1 : 0;
    renderDeck();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modalBackdrop && !modalBackdrop.hidden) closeProjectModal();
      if (deckOverlay && !deckOverlay.hidden) closeDeck();
      if (mobileDrawer && !mobileDrawer.hidden) setDrawerOpen(false);
    }
    if (deckOverlay && !deckOverlay.hidden) {
      if (e.key === "ArrowRight" && deckIdx < deckSlides.length - 1) {
        deckIdx += 1;
        renderDeck();
      }
      if (e.key === "ArrowLeft" && deckIdx > 0) {
        deckIdx -= 1;
        renderDeck();
      }
    }
  });

  /* Copy Buttons & Contact Form */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.copyLabel || "Value"));
  });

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
    if (!name || !email || !message) return { error: "Please add your name, email, and a short message." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." };
    return {
      subject: `Regarding ${selectedTopic} — ${name}`,
      body: [`Hi Abhishek,`, ``, message, ``, `—`, `Name: ${name}`, `Email: ${email}`, company ? `Company / Role: ${company}` : null, `Topic: ${selectedTopic}`]
        .filter((l) => l !== null)
        .join("\n")
    };
  }

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = collectBrief();
    if (res.error) {
      if (formError) { formError.textContent = res.error; formError.hidden = false; }
      return;
    }
    if (formError) formError.hidden = true;
    window.location.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.body)}`;
    showToast("Opening email draft...");
  });

  copyBriefBtn?.addEventListener("click", () => {
    const res = collectBrief();
    if (res.error) {
      if (formError) { formError.textContent = res.error; formError.hidden = false; }
      return;
    }
    if (formError) formError.hidden = true;
    copyText(`To: ${data.profile.email}\nSubject: ${res.subject}\n\n${res.body}`, "Message");
  });

  /* 60fps Gentle Cover Parallax (transform only) */
  const parallaxItems = Array.from(document.querySelectorAll(".parallax-media"));
  let ticking = false;

  function updateParallaxAndHeader() {
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
    if (!prefersReduced) {
      const vh = window.innerHeight;
      parallaxItems.forEach((el) => {
        const rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom < -100 || rect.top > vh + 100) return;
        const speed = Number(el.dataset.parallax || 0.12);
        const offset = (rect.top - vh * 0.5) * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    }
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallaxAndHeader);
      }
    },
    { passive: true }
  );
  updateParallaxAndHeader();

  /* Staggered Editorial Reveal Observer */
  const revealEls = document.querySelectorAll(".ed-reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Side Section Indicator & Active Top Nav Sync */
  const sideTicks = Array.from(document.querySelectorAll("#sideIndicator .side-tick"));
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop a"));
  const trackedSections = sideTicks
    .map((t) => document.getElementById(t.dataset.section))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          sideTicks.forEach((t) => t.classList.toggle("is-active", t.dataset.section === id));
          navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
        });
      },
      { rootMargin: "-42% 0px -48% 0px" }
    );
    trackedSections.forEach((sec) => secObs.observe(sec));
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

/* ==========================================================================
   Scroll-Driven Sliding Engine:
   1. Pinned horizontal project gallery (vertical scroll slides cards sideways)
   2. Bidirectional kinetic typography strips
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

  /* 1. Render Horizontal Scroll Cards */
  const hscrollSection = document.getElementById("featured-projects");
  const hscrollTrack = document.getElementById("hscrollTrack");
  const hscrollFill = document.getElementById("hscrollProgressFill");
  const hscrollCounter = document.getElementById("hscrollCounter");

  const gallerySlides = [
    ...data.projects.map((p, i) => ({
      kind: "project",
      id: p.id,
      num: `0${i + 1}`,
      label: `${p.categoryLabel} · ${p.timeline}`,
      title: p.title,
      desc: p.summary,
      image: p.image,
      alt: p.imageAlt || p.title,
      isCrm: !p.image
    })),
    {
      kind: "link",
      href: "#experience",
      num: "04",
      label: "Career & Field Track",
      title: "From Field Exhibitions to BDM Leadership",
      desc: "Kisan Exhibition direct sales, RAWE multi-site leadership, B2B/HoReCa trading ownership, and leading a 6-member BD team.",
      image: "assets/hero-cea.jpg",
      alt: "Hydroponic glasshouse urban farm"
    }
  ];

  if (hscrollTrack) {
    hscrollTrack.innerHTML = gallerySlides
      .map((s) => {
        const bg = s.isCrm
          ? `<div class="hscroll-card-crm">
               <div class="hscroll-crm-grid">
                 <div class="hscroll-crm-stat"><strong>1,000+</strong><span>Monthly Leads</span></div>
                 <div class="hscroll-crm-stat"><strong>~70%</strong><span>Handover Rate</span></div>
                 <div class="hscroll-crm-stat"><strong>3–4 hrs</strong><span>Response SLA</span></div>
                 <div class="hscroll-crm-stat"><strong>≤2%</strong><span>Books Variance</span></div>
               </div>
             </div>`
          : `<div class="hscroll-card-media">
               <img src="${esc(s.image)}" alt="${esc(s.alt)}" loading="lazy" decoding="async" />
             </div>`;

        const cta = s.kind === "project" ? "View Case Study →" : "Explore Experience →";
        const attr = s.kind === "project" ? `data-project-id="${esc(s.id)}"` : `data-href="${esc(s.href)}"`;

        return `
          <article class="hscroll-card" ${attr} tabindex="0" role="button" aria-label="${esc(s.title)}">
            ${bg}
            <div class="hscroll-card-scrim" aria-hidden="true"></div>
            <div class="hscroll-card-content">
              <span class="hscroll-card-num">${esc(s.num)} · ${esc(s.label)}</span>
              <h2 class="hscroll-card-title">${esc(s.title)}</h2>
              <p class="hscroll-card-desc">${esc(s.desc)}</p>
              <span class="hscroll-card-cta">${cta}</span>
            </div>
          </article>`;
      })
      .join("");

    // Reuse existing modal or smooth anchor jump
    hscrollTrack.querySelectorAll(".hscroll-card").forEach((card) => {
      const activate = () => {
        if (card.dataset.projectId) {
          // Dispatch click to open modal via existing project data
          const proj = data.projects.find((p) => p.id === card.dataset.projectId);
          const modalBackdrop = document.getElementById("projectModal");
          const modalBody = document.getElementById("modalBody");
          if (proj && modalBackdrop && modalBody) {
            const heroHtml = proj.image
              ? `<img class="modal-hero-img" src="${esc(proj.image)}" alt="${esc(proj.imageAlt || proj.title)}" />`
              : `<div class="modal-hero-banner">
                   <span class="ed-label" style="color: rgba(250,249,246,0.68);">${esc(proj.categoryLabel)}</span>
                   <h3 id="modalTitle" style="margin-top:0.5rem;">${esc(proj.title)}</h3>
                   <p style="color: rgba(250,249,246,0.72); margin-top:0.4rem;">${esc(proj.clientContext)} · ${esc(proj.timeline)}</p>
                 </div>`;
            modalBody.innerHTML = `
              ${heroHtml}
              <div class="modal-content">
                ${
                  proj.image
                    ? `<span class="ed-label">${esc(proj.categoryLabel)} · ${esc(proj.timeline)}</span>
                       <h3 id="modalTitle" style="margin-top:0.45rem;">${esc(proj.title)}</h3>`
                    : ""
                }
                <div class="star-grid">
                  <div class="star-box"><span class="star-label">Problem</span><p>${esc(proj.problem)}</p></div>
                  <div class="star-box"><span class="star-label">My Role</span><p>${esc(proj.role)}</p></div>
                  <div class="star-box star-box-actions"><span class="star-label">Actions Taken</span><ul class="modal-list">${proj.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
                  <div class="star-box star-box-result"><span class="star-label">Result</span><p><strong>${esc(proj.result)}</strong></p></div>
                </div>
                <div class="modal-actions">
                  <a class="btn-editorial" href="#contact" id="modalContactBtn2">Ask About This Project →</a>
                  <button class="btn-editorial-ghost" type="button" id="modalDoneBtn2">Close</button>
                </div>
              </div>`;
            modalBackdrop.hidden = false;
            document.body.style.overflow = "hidden";
            const close = () => {
              modalBackdrop.hidden = true;
              document.body.style.overflow = "";
            };
            document.getElementById("modalDoneBtn2")?.addEventListener("click", close);
            document.getElementById("modalContactBtn2")?.addEventListener("click", close);
          }
        } else if (card.dataset.href) {
          document.querySelector(card.dataset.href)?.scrollIntoView({ behavior: "smooth" });
        }
      };
      card.addEventListener("click", activate);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    });
  }

  /* 2. Scroll-Driven Horizontal Translation + Bidirectional Kinetic Rows */
  const kineticLeft = document.getElementById("kineticRowLeft");
  const kineticRight = document.getElementById("kineticRowRight");
  let slideTicking = false;

  function updateScrollSliding() {
    if (prefersReduced) {
      slideTicking = false;
      return;
    }

    // Horizontal pinned gallery on desktop
    if (hscrollSection && hscrollTrack && window.innerWidth > 768) {
      const rect = hscrollSection.getBoundingClientRect();
      const totalScroll = Math.max(1, hscrollSection.offsetHeight - window.innerHeight);
      const rawProgress = -rect.top / totalScroll;
      const p = Math.max(0, Math.min(1, rawProgress));
      const maxX = Math.max(0, hscrollTrack.scrollWidth - hscrollTrack.parentElement.clientWidth + 48);
      hscrollTrack.style.transform = `translate3d(${(-p * maxX).toFixed(1)}px, 0, 0)`;

      if (hscrollFill) {
        hscrollFill.style.transform = `scaleX(${Math.max(0.06, p).toFixed(3)})`;
      }
      if (hscrollCounter) {
        const idx = Math.min(gallerySlides.length, Math.max(1, Math.round(p * (gallerySlides.length - 1)) + 1));
        hscrollCounter.textContent = `${String(idx).padStart(2, "0")} / ${String(gallerySlides.length).padStart(2, "0")}`;
      }
    }

    // Bidirectional kinetic typography rows
    if (kineticLeft && kineticRight) {
      const rect = kineticLeft.parentElement.getBoundingClientRect();
      const shift = (window.innerHeight * 0.5 - rect.top) * 0.18;
      kineticLeft.style.transform = `translate3d(${(-shift - 80).toFixed(1)}px, 0, 0)`;
      kineticRight.style.transform = `translate3d(${(shift - 220).toFixed(1)}px, 0, 0)`;
    }

    slideTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!slideTicking) {
        slideTicking = true;
        requestAnimationFrame(updateScrollSliding);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", updateScrollSliding, { passive: true });
  updateScrollSliding();
})();
