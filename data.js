/**
 * Portfolio data for Abhishek Tale.
 * Edit this file to update bio, metrics, roles, or add side projects cleanly.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhishek Tale",
    shortName: "AT",
    role: "Business Development Manager",
    tagline: "Scaling agritech revenue, Zoho CRM systems, and urban farms — from lead to harvest.",
    subheadline:
      "I help agritech companies, B2B traders, and controlled-environment agriculture operators turn raw inbound leads into structured sales engines, protect commercial margins, and deliver turnkey hydroponic projects.",
    location: "Pune, Maharashtra, India",
    availability: "Available for consulting & client projects",
    phone: "+91 86684 46482",
    phoneHref: "tel:+918668446482",
    email: "abhishektale45@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishektale1",
    linkedinDisplay: "linkedin.com/in/abhishektale1",
    heroImage: "assets/hero-cea.jpg",
    heroImageAlt:
      "Modern controlled-environment hydroponic glasshouse urban farm with lush rows of greens in warm morning light",
    summary:
      "Business Development Manager at Growloc Pvt. Ltd. with progressive experience from Sales Executive, specializing in agritech and controlled-environment agriculture. I lead a 6-member BD team handling 1,000+ monthly Meta leads, driving B2B, HoReCa, and household sales — backed by a B.Sc. in Agriculture, M.Sc. in Botany (CGPA 8.27), and Hydroponic Farming certification.",
    portraitImage: "assets/profile-photo.jpg",
    portraitAlt: "Portrait of Abhishek Tale",
    howIWork: [
      "Listen, assess the site, and design the right hydroponic or CRM setup.",
      "Quote honestly — budget, scope, margins, and delivery in one clear picture.",
      "Coordinate teams, pipelines, quality, and live issue resolution on schedule.",
      "Hand over with training, agronomic support, and reconciled reporting."
    ]
  },

  metrics: [
    {
      value: "1,000+",
      label: "Monthly Meta Leads",
      detail: "Managed by a 6-member BD tele-calling team"
    },
    {
      value: "~70%",
      label: "Qualified Handover Rate",
      detail: "Leads qualified and handed to sales same day"
    },
    {
      value: "3–4 hrs",
      label: "First-Response SLA",
      detail: "Maintained for every new inbound lead"
    },
    {
      value: "30%+",
      label: "Urban Farming Margin",
      detail: "Gross margin floor enforced via pricing approvals"
    },
    {
      value: "20%+",
      label: "Trading Margin Floor",
      detail: "Fresh produce priced ≥20% above buying cost"
    },
    {
      value: "≤2%",
      label: "Books Reconciliation",
      detail: "Monthly MIS reconciled to Zoho Books by the 5th"
    }
  ],

  services: [
    {
      id: "bd-engine",
      icon: "users",
      eyebrow: "Revenue Growth",
      title: "BD Function & Lead Pipeline Setup",
      summary:
        "Build a predictable outbound and inbound engine from scratch — from tele-calling scripts and qualification rules to weekly demos and dealer development.",
      deliverables: [
        "Lead qualification frameworks & Hot/Warm/Cold SLAs",
        "Caller onboarding, call scripts & objection FAQs",
        "Weekly online demo funnel & handover SOPs",
        "B2B, HoReCa & dealer/distributor expansion playbooks"
      ]
    },
    {
      id: "zoho-crm",
      icon: "layout-dashboard",
      eyebrow: "CRM & RevOps",
      title: "Zoho CRM Systems, Dashboards & MIS",
      summary:
        "Turn scattered spreadsheets into one trustworthy revenue system. Custom pipeline stages, live team dashboards, and reporting reconciled cleanly with Zoho Books.",
      deliverables: [
        "Zoho CRM pipeline customization & rollout training",
        "Dashboards for calls, follow-ups, SLAs & handovers",
        "Monthly MIS reporting reconciled to Zoho Books",
        "Data hygiene & documented junk-lead review loops"
      ]
    },
    {
      id: "commercial-control",
      icon: "shield-check",
      eyebrow: "Commercial Ops",
      title: "Pricing, Margins & Collections Control",
      summary:
        "Grow revenue without leaking profitability. Practical pricing guardrails, monthly KRA scorecards, weekly pipeline reviews, and disciplined payment follow-ups.",
      deliverables: [
        "Gross margin approval rules & package pricing",
        "Monthly KRA/KPI tracking for BD & sales teams",
        "Weekly overdue-payment & 2-day follow-up rhythm",
        "Sales coaching, KT sessions & pipeline reviews"
      ]
    },
    {
      id: "urban-farming",
      icon: "sprout",
      eyebrow: "Agritech Execution",
      title: "Urban Farming & Hydroponics Delivery",
      summary:
        "End-to-end commercial and operational execution for CEA projects — bridging initial site visits and standardized packages with engineering and agronomy.",
      deliverables: [
        "First site visits & same-day engineering handover notes",
        "NFT, Dutch Bucket & Coco Slab project coordination",
        "Standard urban farming packages & vendor alignment",
        "After-sales agronomy support & project documentation"
      ]
    }
  ],

  workflowStages: [
    {
      id: "capture",
      step: "01",
      title: "Lead Capture",
      shortLabel: "Capture",
      metric: "~1,000 / mo",
      metricLabel: "Meta-sourced inbound leads",
      sla: "Auto-routed to 6 callers",
      progress: 100,
      description:
        "Inbound Meta leads flow directly into Zoho CRM and are allocated across a 6-member BD tele-calling team with full source tracking — eliminating lost leads and manual spreadsheets.",
      highlights: [
        "Centralized Meta-to-Zoho CRM intake",
        "Balanced allocation across 6 BD callers",
        "Source & campaign feedback looped to marketing"
      ],
      crmPanel: {
        viewName: "Inbound Queue · Meta Campaigns",
        status: "Live Process",
        fields: [
          { k: "Monthly Volume", v: "~1,000 leads" },
          { k: "Assigned Team", v: "6 BD callers" },
          { k: "Entry SLA", v: "Same-day intake" },
          { k: "Core Channels", v: "B2B · HoReCa · Household" }
        ]
      }
    },
    {
      id: "qualify",
      step: "02",
      title: "Qualify & SLA",
      shortLabel: "Qualify",
      metric: "3–4 hrs",
      metricLabel: "First-response target",
      sla: "Hot / Warm / Cold rules",
      progress: 82,
      description:
        "Every new lead gets a first response within 3–4 hours. Callers follow structured qualification criteria, enforce stage-specific cadences, and document clear reasons before marking any lead junk.",
      highlights: [
        "Hot, Warm & Cold response-time enforcement",
        "Junk-lead audits with documented reasons",
        "Returned-lead objections turned into scripts & FAQs"
      ],
      crmPanel: {
        viewName: "Caller Activity & SLA Tracker",
        status: "Enforced Daily",
        fields: [
          { k: "First Response", v: "3–4 hours" },
          { k: "Lead Tiers", v: "Hot · Warm · Cold" },
          { k: "Junk Control", v: "Reason-coded review" },
          { k: "Enablement", v: "Live call scripts & FAQs" }
        ]
      }
    },
    {
      id: "demo",
      step: "03",
      title: "Weekly Demo Funnel",
      shortLabel: "Demo",
      metric: "4 sessions / mo",
      metricLabel: "~20 farmers per session",
      sla: "Pre-handover qualification",
      progress: 64,
      description:
        "Qualified prospects enroll in a structured weekly online demonstration before hitting the tech sales team — educating buyers, filtering intent, and warming conversations at scale.",
      highlights: [
        "Weekly online demo program (~20 farmers/session)",
        "Farm automation positioned as a core solution",
        "Caller onboarding built around demo enrolment"
      ],
      crmPanel: {
        viewName: "Demo Enrolment Pipeline",
        status: "Weekly Rhythm",
        fields: [
          { k: "Cadence", v: "4 sessions / month" },
          { k: "Avg. Attendance", v: "~20 farmers / session" },
          { k: "Positioning", v: "Farm automation & CEA" },
          { k: "Tracked Metric", v: "Enrolment → Handover" }
        ]
      }
    },
    {
      id: "handover",
      step: "04",
      title: "Same-Day Handover",
      shortLabel: "Handover",
      metric: "~70%",
      metricLabel: "Leads handed to sales",
      sla: "Logged same day in CRM",
      progress: 70,
      description:
        "High-priority qualified leads are handed over to tech sales and field executives the very same day with complete context in Zoho CRM — including site-visit notes delivered to engineering same day.",
      highlights: [
        "~70% qualified handover ratio to sales",
        "Zero-lag Zoho CRM handover logging",
        "Same-day site visit notes to engineering lead"
      ],
      crmPanel: {
        viewName: "BD → Sales Handover Log",
        status: "Same-Day SLA",
        fields: [
          { k: "Handover Rate", v: "~70% of leads" },
          { k: "Pricing Guardrail", v: "≥30% CEA · ≥20% Trading" },
          { k: "Site Visit Sync", v: "Same day to engineering" },
          { k: "Channel Growth", v: "Dealers & distributors" }
        ]
      }
    },
    {
      id: "reconcile",
      step: "05",
      title: "MIS & Books Sync",
      shortLabel: "Reconcile",
      metric: "≤2%",
      metricLabel: "Zoho Books variance",
      sla: "Delivered by the 5th",
      progress: 96,
      description:
        "Every month ends with leadership-ready BD, sales, and pipeline MIS reporting delivered by the 5th — reconciled against Zoho Books within a 2% tolerance, alongside weekly overdue collections follow-ups.",
      highlights: [
        "Monthly performance deck delivered by the 5th",
        "Zoho Books reconciliation within 2% tolerance",
        "Weekly overdue list; 2-day executive follow-up"
      ],
      crmPanel: {
        viewName: "Executive MIS & Books Check",
        status: "Monthly Close",
        fields: [
          { k: "Reporting Date", v: "By the 5th of month" },
          { k: "Books Variance", v: "≤2% tolerance" },
          { k: "Collections SLA", v: "Follow-up in 2 work days" },
          { k: "Systems", v: "Zoho CRM · Zoho Books · Excel" }
        ]
      }
    }
  ],

  projects: [
    {
      id: "nft-dutch-net-houses",
      title: "Dual Net-House Setup — Aruna Kapoor",
      category: "urban-farming",
      categoryLabel: "Urban Farming",
      tag: "Turnkey Execution",
      timeline: "3 Months · Lead to Execution",
      clientContext: "Aruna Kapoor · Two 10×10 Net Houses",
      image: "assets/project-nft-dutch.jpg",
      imageAlt: "Clean NFT hydroponic channels and Dutch bucket net house with automated irrigation",
      summary:
        "Designed and executed two 10×10 net houses running NFT and Dutch bucket systems in parallel, growing multiple crops simultaneously with fully automated irrigation — delivered in 3 months.",
      outcome:
        "Two independently running systems on-site, enabling simultaneous multi-crop production from day one.",
      scope: [
        "End-to-end project lead from site assessment to execution",
        "Dual-system design (NFT + Dutch bucket) and automation setup",
        "Vendor sourcing, electrical coordination, and installation oversight",
        "Multi-crop scheduling, after-sales agronomy support, and documentation"
      ],
      tools: ["NFT System", "Dutch Buckets", "Automated Irrigation", "Multi-Crop Scheduling", "Agronomy Support"],
      isIllustrativeVisual: true
    },
    {
      id: "coco-slab-net-houses",
      title: "Coco Slab & Dutch Bucket — Ravi Nigam",
      category: "urban-farming",
      categoryLabel: "Urban Farming",
      tag: "CEA Installation",
      timeline: "3 Months · Lead to Execution",
      clientContext: "Ravi Nigam · Two Net Houses",
      image: "assets/project-coco-slab.jpg",
      imageAlt: "Modern coco slab hydroponic net house equipped with warm full-spectrum LED grow lights",
      summary:
        "Set up two net houses — a multi-planter coco slab system and a grow-light-assisted Dutch bucket coco slab system — with automated irrigation and year-round agronomic support.",
      outcome:
        "Delivered in 3 months with year-round agronomic support sustaining multi-crop output across both systems.",
      scope: [
        "End-to-end lead conversion to site commissioning",
        "Multi-planter coco slab and grow-light Dutch bucket design",
        "Automated irrigation, vendor, and electrical coordination",
        "Comprehensive handover documentation & year-round agronomy care"
      ],
      tools: ["Coco Slab Systems", "Dutch Bucket", "Grow Lights", "Automated Irrigation", "CEA Agronomy"],
      isIllustrativeVisual: true
    },
    {
      id: "growloc-bd-zoho-system",
      title: "BD Function & Zoho CRM Operating System",
      category: "crm-bd",
      categoryLabel: "CRM & BD Systems",
      tag: "System Build",
      timeline: "Aug 2026 – Present",
      clientContext: "Growloc Pvt. Ltd. · Revenue Operations",
      image: null,
      visualType: "crm-dashboard",
      summary:
        "Built the Business Development function from scratch and designed a custom Zoho CRM dashboard governing ~1,000 monthly Meta leads, response SLAs, demos, handovers, and Books reconciliation.",
      outcome: "~70% qualified handover rate, 3–4 hr first response, and monthly MIS reconciled to Zoho Books within ≤2%.",
      scope: [
        "Onboarded and lead a 6-member BD tele-calling team",
        "Customized Zoho CRM pipeline, stages & live team dashboard",
        "Built weekly online demo funnel (~4 sessions/mo, ~20 farmers/session)",
        "Converted returned-lead objections into reusable call scripts & FAQs",
        "Enforced pricing floors (≥20% trading, ≥30% urban farming) & collections cadence"
      ],
      tools: ["Zoho CRM", "Zoho Books", "CRM Dashboards", "MIS (Excel)", "KRA/KPI Design", "Team Training"],
      isIllustrativeVisual: false
    }
  ],

  /**
   * Add your upcoming side projects here as objects matching the project schema above!
   * Setting `category: "side-projects"` places them automatically under the Side Projects filter & showcase.
   */
  sideProjects: [],

  experience: [
    {
      id: "growloc-bdm",
      company: "Growloc Pvt. Ltd.",
      location: "Pune, Maharashtra",
      role: "Business Development Manager",
      period: "Aug 2026 – Present",
      badge: "Current Role",
      intro:
        "Report to the Co-founder and Director; lead the Business Development team and sales executives covering fresh produce trading and urban farming solutions.",
      pillars: [
        {
          id: "bd-leads",
          label: "BD & Lead Management",
          bullets: [
            "Lead a 6-member BD tele-calling team managing ~1,000 Meta-sourced leads per month; qualify and allocate leads, handing over about 70% to sales.",
            "Built the BD function from scratch — designing qualification and BD-to-sales handover processes and onboarding callers on qualification, demo enrolment, and CRM usage.",
            "Run a weekly online demo program (~4 sessions/month, ~20 farmers/session), converting qualified leads into demo enrolments before handover.",
            "Maintain first response within 3–4 hours; enforce Hot, Warm, and Cold timelines and review junk leads with documented reasons.",
            "Prioritize qualified leads for tech sales, log every handover in Zoho CRM the same day, and turn returned-lead objections into call scripts and FAQs.",
            "Identify and meet potential dealers and distributors and coordinate with sales to award dealerships."
          ]
        },
        {
          id: "sales-commercial",
          label: "Sales & Commercial Control",
          bullets: [
            "Coach sales executives selling fresh produce and custom urban farming solutions; assign areas and buyer lists and run weekly pipeline reviews.",
            "Accountable for team sales targets in trading and urban farming under a six-month ramp plan with monthly KRAs across BD, urban farming, trading, and reporting.",
            "Approve pricing to protect profitability: trading prices ≥20% above buying cost and urban farming gross margin ≥30%.",
            "Conduct first urban farming site visits, hand over visit notes to the engineering lead same day, and develop 2–3 standard packages for leadership approval.",
            "Drive collections via the weekly overdue-payments list, ensuring executive follow-up within 2 working days.",
            "Continue to own the fresh produce trading business and its commercial decisions."
          ]
        },
        {
          id: "crm-reporting",
          label: "CRM, Reporting & Leadership",
          bullets: [
            "Manage the lead pipeline in Zoho CRM; customize and roll out CRM changes and train the team.",
            "Developed a Zoho CRM dashboard tracking caller activity, follow-ups, response time, qualified leads, demo enrolments, and handovers.",
            "Deliver monthly performance reports by the 5th covering BD, sales, and pipeline metrics, reconciled to Zoho Books within a 2% tolerance.",
            "Coordinate across sales, marketing, and management — sharing lead-quality feedback, campaign inputs, and new business opportunities.",
            "Coach the team through KT sessions and performance reviews; position farm automation as a core product in pitches."
          ]
        }
      ]
    },
    {
      id: "growloc-se",
      company: "Growloc Pvt. Ltd.",
      location: "Pune, Maharashtra",
      role: "Sales Executive — Fresh Produce & Vegetable Trading (B2B & HoReCa)",
      period: "Sept 2025 – Aug 2026",
      badge: "Promoted from",
      intro:
        "Owned the vegetable trading vertical while selling hydroponic solutions and leading turnkey urban farming projects.",
      bullets: [
        "Owned the vegetable trading business and its decisions, leading a 2-member sales and procurement team.",
        "Managed B2B and HoReCa accounts end-to-end across selling, invoicing, CRM updates, and payment collection.",
        "Sold hydroponic and urban farming solutions and led two urban farming projects from lead conversion to execution.",
        "Partnered across operations, accounts, and management to support the full customer lifecycle."
      ]
    },
    {
      id: "vaksana",
      company: "Vaksana Crop Science India Pvt. Ltd.",
      location: "Pune, Maharashtra",
      role: "Sales & Advisory Intern",
      period: "Jul 2025 – Sept 2025",
      badge: "Foundation",
      intro: "Early hands-on exposure to agricultural outreach and CRM-driven follow-up.",
      bullets: [
        "Handled tele-calling sales outreach to agricultural customers.",
        "Gained foundational experience in CRM-based lead tracking and structured follow-up."
      ]
    }
  ],

  fieldHighlights: [
    {
      period: "Dec 2025 · Maharashtra",
      tag: "Exhibition Sales",
      title: "Kisan Exhibition — Sales & Trading",
      summary:
        "Managed direct sales and negotiations with retail customers, farmers, and business buyers at a high-footfall exhibition of exotic vegetables."
    },
    {
      period: "Jan 2024 – Apr 2024",
      tag: "Field Program",
      title: "Rural Agricultural Work Experience (RAWE)",
      summary:
        "Coordinated soil testing, crop assessments, and farmer awareness programs across multiple sites while leading teams and maintaining project documentation."
    },
    {
      period: "Dec 2023",
      tag: "Industrial Study",
      title: "Agro Industrial Attachment — Seed Processing",
      summary:
        "Studied seed processing operations and supply chain workflows; authored a project report capturing operational and cost-structure insights."
    }
  ],

  education: [
    {
      degree: "Hydroponic Farming under Controlled Environment Agriculture (CEA)",
      institution: "Professional Certification",
      period: "2026",
      meta: "Specialized Certification",
      isCert: true
    },
    {
      degree: "M.Sc. Botany",
      institution: "Rashtriya College of Science, Hatnur",
      period: "2024 – 2026",
      meta: "CGPA 8.27"
    },
    {
      degree: "B.Sc. Agriculture",
      institution: "Vivekanand Agriculture College, Hiwra BK",
      period: "Mar 2020 – Jun 2024",
      meta: "CGPA 7.47"
    },
    {
      degree: "12th (HSC)",
      institution: "Shivaji Jr College of Science",
      period: "2018 – 2020",
      meta: "69.69%"
    },
    {
      degree: "10th (SSC)",
      institution: "Adarsh Vidyalaya",
      period: "2017 – 2018",
      meta: "81.20%"
    }
  ],

  competencies: [
    {
      group: "Sales & Business Development",
      items: [
        "Sales Management",
        "Business Development",
        "Lead Generation",
        "Lead Qualification",
        "Pipeline Management",
        "Client Acquisition",
        "B2B & HoReCa Sales",
        "Dealer & Distributor Development",
        "Product Demonstrations"
      ]
    },
    {
      group: "CRM & Reporting",
      items: [
        "Zoho CRM",
        "Zoho Books",
        "Zoho Inventory",
        "CRM Customization & Training",
        "CRM Dashboards",
        "MIS Reporting (Excel)",
        "Pipeline Reviews"
      ]
    },
    {
      group: "Leadership & Operations",
      items: [
        "Team Leadership",
        "Sales Team Coaching",
        "Training & KT Sessions",
        "Performance Management",
        "KRA & KPI Tracking",
        "Process Documentation",
        "Cross-Functional Collaboration"
      ]
    },
    {
      group: "Commercial & Account Mgmt",
      items: [
        "Pricing & Margin Management",
        "Negotiation",
        "Account & Relationship Mgmt",
        "Invoicing",
        "Collections Follow-Up"
      ]
    },
    {
      group: "Agritech Domain",
      items: [
        "Agritech",
        "Farm Automation",
        "Hydroponics",
        "Controlled-Environment Agriculture (CEA)",
        "Urban Farming"
      ]
    }
  ]
};
