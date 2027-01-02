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

  /* Header, Progress Bar & Chapter Rail */
  const header = document.getElementById("execHeader");
  const topProgress = document.getElementById("topProgress");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle?.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 40);
    if (topProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      topProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 1. Hero Highlights & Positioning Pillars */
  const heroHighlights = document.getElementById("heroHighlights");
  if (heroHighlights) {
    heroHighlights.innerHTML = data.profile.heroHighlights
      .map(
        (h) => `
      <div class="hero-metric">
        <strong>${esc(h.value)}</strong>
        <span>${esc(h.label)}</span>
      </div>`
      )
      .join("");
  }

  const valuePillars = document.getElementById("valuePillars");
  if (valuePillars) {
    valuePillars.innerHTML = data.profile.valuePillars
      .map(
        (p) => `
      <div class="pillar-card">
        <span class="pillar-num">${esc(p.num)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
      </div>`
      )
      .join("");
  }

  /* 2. About Section */
  const aboutLead = document.getElementById("aboutLead");
  if (aboutLead) aboutLead.textContent = data.profile.aboutLead;

  const aboutFocusAreas = document.getElementById("aboutFocusAreas");
  if (aboutFocusAreas) {
    aboutFocusAreas.innerHTML = data.profile.aboutFocusAreas
      .map(
        (item, i) => `
      <div class="about-item">
        <span class="about-item-num">0${i + 1}</span>
        <div>
          <strong>${esc(item.title)}</strong>
          <span>${esc(item.detail)}</span>
        </div>
      </div>`
      )
      .join("");
  }

  const educationRows = document.getElementById("educationRows");
  if (educationRows) {
    educationRows.innerHTML = data.education
      .map(
        (ed) => `
      <div class="edu-row">
        <strong>${esc(ed.degree)}</strong>
        <span class="edu-row-inst">${esc(ed.institution)}</span>
        <div class="edu-row-meta">
          <span>${esc(ed.period)}</span>
          <span>${esc(ed.meta)}</span>
        </div>
      </div>`
      )
      .join("");
  }

  /* 3. Business Impact Dashboard + Subtle Number Counters */
  const kpiBoard = document.getElementById("kpiBoard");
  if (kpiBoard) {
    kpiBoard.innerHTML = data.impactMetrics
      .map(
        (m, idx) => `
      <article class="kpi-cell">
        <span class="kpi-cat">${esc(m.category)}</span>
        <div class="kpi-num" data-kpi-idx="${idx}">${esc(m.value)}</div>
        <h3>${esc(m.label)}</h3>
        <p>${esc(m.detail)}</p>
      </article>`
      )
      .join("");
  }

  function animateCounter(el, metric) {
    if (prefersReduced || metric.countTarget === null) return;
    const target = metric.countTarget;
    const duration = 950;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = `${metric.prefix}${val.toLocaleString("en-US")}${metric.suffix}`;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = metric.value;
    }
    requestAnimationFrame(tick);
  }

  if (kpiBoard && "IntersectionObserver" in window && !prefersReduced) {
    let counted = false;
    const kpiObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !counted) {
            counted = true;
            kpiBoard.querySelectorAll(".kpi-num").forEach((el) => {
              const m = data.impactMetrics[Number(el.dataset.kpiIdx)];
              if (m) animateCounter(el, m);
            });
            kpiObs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    kpiObs.observe(kpiBoard);
  }

  const rhythmRows = document.getElementById("rhythmRows");
  if (rhythmRows) {
    rhythmRows.innerHTML = data.operationalRhythm
      .map(
        (r) => `
      <div class="rhythm-row">
        <div class="rhythm-title">
          <strong>${esc(r.label)}</strong>
          <span>${esc(r.cadence)}</span>
        </div>
        <div class="rhythm-bar-track" aria-hidden="true">
          <div class="rhythm-bar-fill" style="--scale: ${(r.barWidth / 100).toFixed(2)}"></div>
        </div>
        <div class="rhythm-metric">
          <strong>${esc(r.metric)}</strong>
          <small>${esc(r.note)}</small>
        </div>
      </div>`
      )
      .join("");
  }

  /* 4. Selected Case Studies (6-Part Format) */
  const caseStudiesList = document.getElementById("caseStudiesList");
  if (caseStudiesList) {
    caseStudiesList.innerHTML = data.projects
      .map((p) => {
        const media = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy" decoding="async" />`
          : `<div class="cs-blueprint">
               <div>
                 <span class="mono-eyebrow olive">Systems Architecture</span>
                 <h4 style="font-family:var(--font-serif); font-size:1.55rem; font-weight:500; margin-top:0.4rem;">Zoho CRM &amp; BD Governance</h4>
               </div>
               <div class="cs-bp-grid">
                 <div class="cs-bp-cell"><strong>6</strong><span>BD Team Members</span></div>
                 <div class="cs-bp-cell"><strong>1,000+</strong><span>Monthly Leads</span></div>
                 <div class="cs-bp-cell"><strong>~70%</strong><span>Handover Rate</span></div>
                 <div class="cs-bp-cell"><strong>≤2%</strong><span>Books Variance</span></div>
               </div>
             </div>`;

        return `
          <article class="cs-card reveal">
            <div class="cs-media">${media}</div>
            <div class="cs-body">
              <div>
                <div class="cs-top-meta">
                  <span>Case ${esc(p.index)} · ${esc(p.category)}</span>
                  <span>${esc(p.timeline)}</span>
                </div>
                <h3>${esc(p.title)}</h3>
                <p class="cs-tagline">${esc(p.tagline)}</p>
                <div class="cs-preview-steps">
                  <div class="cs-preview-row"><strong>02. Challenge</strong><span>${esc(p.challenge)}</span></div>
                  <div class="cs-preview-row"><strong>06. Outcome</strong><span>${esc(p.outcome)}</span></div>
                </div>
              </div>
              <div class="cs-actions">
                <div class="cs-tools">${p.tools.slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join(" · ")}</div>
                <button class="btn-exec btn-forest" type="button" data-open-cs="${esc(p.id)}">Read Case Study →</button>
              </div>
            </div>
          </article>`;
      })
      .join("");

    caseStudiesList.querySelectorAll("[data-open-cs]").forEach((btn) => {
      btn.addEventListener("click", () => openCaseStudyModal(btn.dataset.openCs));
    });
  }

  /* Field Programs */
  const fieldProgramsGrid = document.getElementById("fieldProgramsGrid");
  if (fieldProgramsGrid) {
    fieldProgramsGrid.innerHTML = data.fieldPrograms
      .map(
        (f) => `
      <article class="field-item">
        <div class="field-item-meta"><span>${esc(f.tag)}</span><span>${esc(f.period)}</span></div>
        <h4>${esc(f.title)}</h4>
        <p>${esc(f.desc)}</p>
      </article>`
      )
      .join("");
  }

  /* Case Study Modal (6 Parts) */
  const csModal = document.getElementById("csModal");
  const csModalPanel = csModal?.querySelector(".cs-modal-panel");
  const csModalBody = document.getElementById("csModalBody");
  const csModalClose = document.getElementById("csModalClose");
  let lastFocus = null;

  function openCaseStudyModal(id) {
    const idx = data.projects.findIndex((p) => p.id === id);
    const p = data.projects[idx];
    if (!p || !csModal || !csModalBody) return;
    lastFocus = document.activeElement;

    const nextProj = data.projects[(idx + 1) % data.projects.length];

    csModalBody.innerHTML = `
      <div class="cs-modal-hero">
        ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" />` : ""}
        <span class="mono-eyebrow olive">Case Study ${esc(p.index)} · ${esc(p.category)} · ${esc(p.timeline)}</span>
        <h3 id="csModalTitle">${esc(p.title)}</h3>
        <div class="cs-process-strip">
          <span>01 Context</span>→<span>02 Challenge</span>→<span>03 My Role</span>→<span>04 Strategy</span>→<span>05 Execution</span>→<span>06 Outcome</span>
        </div>
      </div>
      <div class="cs-modal-body">
        <div class="cs-six-grid">
          <div class="cs-part">
            <span class="cs-part-num">01. Business Context</span>
            <p>${esc(p.context)}</p>
          </div>
          <div class="cs-part">
            <span class="cs-part-num">02. Challenge</span>
            <p>${esc(p.challenge)}</p>
          </div>
          <div class="cs-part">
            <span class="cs-part-num">03. My Role</span>
            <p>${esc(p.role)}</p>
          </div>
          <div class="cs-part">
            <span class="cs-part-num">04. Strategy</span>
            <p>${esc(p.strategy)}</p>
          </div>
          <div class="cs-part full">
            <span class="cs-part-num">05. Execution</span>
            <ul>${p.execution.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
          </div>
          <div class="cs-part full outcome">
            <span class="cs-part-num">06. Outcome</span>
            <p><strong>${esc(p.outcome)}</strong></p>
          </div>
        </div>
        ${p.isReferenceImage ? `<p style="margin-top:1rem; font-size:0.74rem; color:var(--ink-muted);">Note: Representative facility visual shown for illustration.</p>` : ""}
        <div class="cs-modal-foot">
          <button class="btn-exec btn-outline-dark" type="button" id="csNextBtn">Next: ${esc(nextProj.title)} →</button>
          <a class="btn-exec btn-forest" href="#contact" id="csConnectBtn">Discuss This Work</a>
        </div>
      </div>
    `;

    csModal.hidden = false;
    document.body.style.overflow = "hidden";
    csModalPanel?.focus();
    document.getElementById("csNextBtn")?.addEventListener("click", () => openCaseStudyModal(nextProj.id));
    document.getElementById("csConnectBtn")?.addEventListener("click", closeCaseStudyModal);
  }

  function closeCaseStudyModal() {
    if (!csModal) return;
    csModal.hidden = true;
    document.body.style.overflow = "";
    lastFocus?.focus?.();
  }

  csModalClose?.addEventListener("click", closeCaseStudyModal);
  csModal?.addEventListener("click", (e) => {
    if (e.target === csModal) closeCaseStudyModal();
  });

  /* 5. Interactive 6-Stage Sales Pipeline */
  const funnelStages = document.getElementById("funnelStages");
  const funnelRailFill = document.getElementById("funnelRailFill");
  const funnelDetail = document.getElementById("funnelDetail");
  let activeFunnelId = data.salesPipeline[0].id;

  function renderFunnelDetail(stage) {
    if (!funnelDetail || !stage) return;
    const idx = data.salesPipeline.findIndex((s) => s.id === stage.id);
    if (funnelRailFill) {
      funnelRailFill.style.transform = `scaleX(${((idx + 1) / data.salesPipeline.length).toFixed(3)})`;
    }
    funnelDetail.innerHTML = `
      <div>
        <div class="funnel-detail-head">
          <span class="mono-eyebrow olive">Stage ${esc(stage.step)} · ${esc(stage.subtitle)}</span>
          <h3>${esc(stage.label)}</h3>
        </div>
        <p class="funnel-happens">${esc(stage.happens)}</p>
        <div class="funnel-blocks">
          <div class="funnel-block">
            <h4>My Responsibilities</h4>
            <ul>${stage.responsibilities.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
          </div>
          <div class="funnel-block">
            <h4>Process &amp; Follow-Up</h4>
            <p>${esc(stage.process)}</p>
          </div>
          <div class="funnel-block" style="grid-column: 1 / -1;">
            <h4>How Zoho CRM Supports Tracking</h4>
            <p>${esc(stage.zohoTracking)}</p>
          </div>
        </div>
      </div>
      <aside class="funnel-aside">
        <div>
          <span class="mono-eyebrow olive">Verified Operational Benchmark</span>
          <div class="funnel-metric-val">${esc(stage.metric)}</div>
          <span style="font-size:0.84rem; color:rgba(245,243,236,0.74);">${esc(stage.metricLabel)}</span>
        </div>
        <div class="funnel-insight">
          <span class="mono-eyebrow olive">Operational Insight</span>
          <p>“${esc(stage.insight)}”</p>
        </div>
      </aside>
    `;
  }

  if (funnelStages) {
    funnelStages.innerHTML = data.salesPipeline
      .map(
        (s) => `
      <button
        class="funnel-btn ${s.id === activeFunnelId ? "is-active" : ""}"
        type="button"
        role="tab"
        aria-selected="${s.id === activeFunnelId}"
        data-stage="${esc(s.id)}"
      >
        <span class="funnel-step-num">STEP ${esc(s.step)}</span>
        <strong>${esc(s.label)}</strong>
        <small>${esc(s.subtitle)}</small>
      </button>`
      )
      .join("");

    funnelStages.querySelectorAll(".funnel-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFunnelId = btn.dataset.stage;
        funnelStages.querySelectorAll(".funnel-btn").forEach((b) => {
          const active = b.dataset.stage === activeFunnelId;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderFunnelDetail(data.salesPipeline.find((s) => s.id === activeFunnelId));
      });
    });

    renderFunnelDetail(data.salesPipeline[0]);
  }

  /* 6. Professional Experience Timeline */
  const experienceList = document.getElementById("experienceList");
  if (experienceList) {
    experienceList.innerHTML = data.experience
      .map((role) => {
        const responsibilitiesHtml = role.pillars
          ? `
            <div class="role-tabs" role="tablist">
              ${role.pillars
                .map(
                  (p, i) =>
                    `<button class="role-tab ${i === 0 ? "is-active" : ""}" type="button" role="tab" aria-selected="${i === 0}" data-p="${esc(p.id)}">${esc(p.label)}</button>`
                )
                .join("")}
            </div>
            <ul class="role-bullets" data-bullet-list>
              ${role.pillars[0].items.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>`
          : `
            <ul class="role-bullets">
              ${role.items.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>`;

        return `
          <article class="role-card reveal ${role.featured ? "is-featured" : ""}" data-role="${esc(role.id)}">
            <div class="role-head">
              <div>
                <span class="role-badge ${role.featured ? "" : "subtle"}">${esc(role.badge)}</span>
                <h3>${esc(role.designation)}</h3>
                <p class="role-org">${esc(role.org)} · ${esc(role.location)}</p>
              </div>
              <span class="role-duration">${esc(role.duration)}</span>
            </div>
            <div class="role-summary-grid">
              <div class="role-summary-box">
                <strong>Leadership Scope</strong>
                <p>${esc(role.leadership)}</p>
              </div>
              <div class="role-summary-box">
                <strong>Business Contributions</strong>
                <p>${esc(role.contribution)}</p>
              </div>
            </div>
            ${responsibilitiesHtml}
            <div class="role-tools">${role.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          </article>`;
      })
      .join("");

    experienceList.querySelectorAll("[data-role]").forEach((card) => {
      const role = data.experience.find((r) => r.id === card.dataset.role);
      const list = card.querySelector("[data-bullet-list]");
      card.querySelectorAll(".role-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          const pillar = role?.pillars?.find((p) => p.id === tab.dataset.p);
          if (!pillar || !list) return;
          card.querySelectorAll(".role-tab").forEach((t) => {
            const active = t === tab;
            t.classList.toggle("is-active", active);
            t.setAttribute("aria-selected", String(active));
          });
          list.innerHTML = pillar.items.map((item) => `<li>${esc(item)}</li>`).join("");
        });
      });
    });
  }

  /* 7. Five-Pillar Capability Matrix */
  const capabilitiesMatrix = document.getElementById("capabilitiesMatrix");
  if (capabilitiesMatrix) {
    capabilitiesMatrix.innerHTML = data.capabilities
      .map(
        (c) => `
      <article class="cap-col">
        <span class="cap-code">PILLAR ${esc(c.code)}</span>
        <h3>${esc(c.title)}</h3>
        <p>${esc(c.summary)}</p>
        <ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </article>`
      )
      .join("");
  }

  /* 8. Contact Form & Copy Buttons */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy, btn.dataset.label || "Value"));
  });

  let selectedTopic = "AgriTech BD Leadership";
  document.querySelectorAll("#topicButtons .f-topic").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedTopic = btn.dataset.topic;
      document.querySelectorAll("#topicButtons .f-topic").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formError = document.getElementById("formError");
  const copyNoteBtn = document.getElementById("copyNoteBtn");

  function buildMessage() {
    const name = document.getElementById("fName")?.value.trim() || "";
    const email = document.getElementById("fEmail")?.value.trim() || "";
    const org = document.getElementById("fOrg")?.value.trim() || "";
    const msg = document.getElementById("fMessage")?.value.trim() || "";
    if (!name || !email || !msg) return { error: "Please include your name, email, and a brief message." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Please enter a valid email address." };
    return {
      subject: `${selectedTopic} — ${name}`,
      body: [
        `Hi Abhishek,`,
        ``,
        msg,
        ``,
        `—`,
        `Name: ${name}`,
        `Email: ${email}`,
        org ? `Organization / Role: ${org}` : null,
        `Topic: ${selectedTopic}`
      ]
        .filter((l) => l !== null)
        .join("\n")
    };
  }

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = buildMessage();
    if (res.error) {
      if (formError) { formError.textContent = res.error; formError.hidden = false; }
      return;
    }
    if (formError) formError.hidden = true;
    window.location.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(res.subject)}&body=${encodeURIComponent(res.body)}`;
    showToast("Opening email draft...");
  });

  copyNoteBtn?.addEventListener("click", () => {
    const res = buildMessage();
    if (res.error) {
      if (formError) { formError.textContent = res.error; formError.hidden = false; }
      return;
    }
    if (formError) formError.hidden = true;
    copyText(`To: ${data.profile.email}\nSubject: ${res.subject}\n\n${res.body}`, "Message");
  });

  /* Escape Handler */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (csModal && !csModal.hidden) closeCaseStudyModal();
      if (mobileMenu && !mobileMenu.hidden) setMenu(false);
    }
  });

  /* Scroll Reveal & Active Chapter Sync */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReduced) {
    const rObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            rObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    reveals.forEach((el) => rObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* Reliable Scroll-Spy for Sticky Top Tabs & Chapter Rail */
  const railLinks = Array.from(document.querySelectorAll("#chapterRail a"));
  const navLinks = Array.from(document.querySelectorAll(".exec-nav a"));
  const secEls = railLinks.map((a) => document.getElementById(a.dataset.sec)).filter(Boolean);

  function updateActiveSection() {
    if (!secEls.length) return;
    const headerOffset = (header ? header.offsetHeight : 76) + 90;
    const scrollPos = window.scrollY + headerOffset;
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;

    let currentId = secEls[0].id;
    if (atBottom) {
      currentId = secEls[secEls.length - 1].id;
    } else {
      for (const sec of secEls) {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.id;
        }
      }
    }

    railLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.sec === currentId));
    navLinks.forEach((a) => {
      const isActive = a.getAttribute("href") === `#${currentId}`;
      a.classList.toggle("is-active", isActive);
      if (isActive && window.innerWidth <= 960) {
        a.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection, { passive: true });
  updateActiveSection();

  const yearEl = document.getElementById("yearEl");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
