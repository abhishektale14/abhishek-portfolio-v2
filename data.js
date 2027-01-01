/**
 * Portfolio data for Abhishek Tale — Job Profile.
 * Concept: "From lead to harvest."
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhishek Tale",
    shortName: "AT",
    role: "Business Development Manager · Agritech & Zoho CRM",
    headlineStart: "From lead",
    headlineEnd: "to harvest.",
    tagline: "Agritech Business Development, Zoho CRM, and Urban Farming Delivery.",
    subheadline:
      "I lead a 6-member BD team handling 1,000+ monthly Meta leads, run our Zoho CRM & Books pipeline, and deliver turnkey hydroponic projects in Pune.",
    location: "Pune, Maharashtra, India",
    availability: "Open to Agritech BD, Revenue Ops & CRM roles · Pune / Remote",
    phone: "+91 86684 46482",
    phoneHref: "tel:+918668446482",
    email: "abhishektale45@gmail.com",
    linkedin: "https://www.linkedin.com/in/abhishektale1",
    linkedinDisplay: "linkedin.com/in/abhishektale1",
    heroImage: "assets/hero-cea.jpg",
    heroImageAlt:
      "Modern controlled-environment hydroponic glasshouse urban farm with lush rows of greens in warm morning light",
    portraitImage: "assets/profile-photo.jpg",
    portraitAlt: "Portrait of Abhishek Tale",
    summary:
      "Business Development Manager at Growloc Pvt. Ltd. (promoted from Sales Executive), specializing in agritech and controlled-environment agriculture. I built our BD function from scratch for a 6-member team managing 1,000+ monthly Meta leads, run Zoho CRM dashboards reconciled to Zoho Books within 2%, and have led turnkey urban farming projects from first call to commissioning. Backed by an M.Sc. in Botany (CGPA 8.27), B.Sc. in Agriculture (CGPA 7.47), and Hydroponic Farming certification.",
    howIWork: [
      "Listen, assess the site or funnel, and design a clear system before scaling.",
      "Protect margins honestly — pricing guardrails, scope, and delivery in one picture.",
      "Coordinate callers, sales, vendors, and engineering with same-day handovers.",
      "Close every loop with team training, agronomy support, and reconciled MIS."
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
      label: "Qualified Handover",
      detail: "Leads qualified and handed to sales same day"
    },
    {
      value: "3–4 hrs",
      label: "First-Response SLA",
      detail: "Enforced across every new inbound lead"
    },
    {
      value: "30%+",
      label: "Urban Farming Margin",
      detail: "Gross margin floor enforced via approvals"
    },
    {
      value: "20%+",
      label: "Trading Margin Floor",
      detail: "Fresh produce priced ≥20% above cost"
    },
    {
      value: "≤2%",
      label: "Books Reconciliation",
      detail: "Monthly MIS matched to Zoho Books by the 5th"
    }
  ],

  /**
   * 4-stage interactive pipeline:
   * Meta lead > Qualify > Demo > Sales handover
   */
  pipelineStages: [
    {
      id: "meta-lead",
      step: "01",
      shortLabel: "Meta Lead",
      title: "Meta Lead Intake",
      sla: "Same-day allocation",
      metric: "~1,000 / mo",
      metricLabel: "Inbound Meta-sourced leads",
      progress: 25,
      color: "mint",
      summary:
        "All inbound Meta campaign leads land in Zoho CRM instead of scattered sheets. I oversee balanced allocation across a 6-member BD tele-calling team so zero leads slip through the cracks.",
      whatIDo: [
        "Manage the inbound Meta-to-Zoho CRM queue and source attribution",
        "Allocate ~1,000 monthly leads fairly across 6 BD callers",
        "Share lead-quality feedback directly with marketing to sharpen campaigns"
      ],
      tools: ["Zoho CRM", "Meta Leads", "Campaign Tracking"]
    },
    {
      id: "qualify",
      step: "02",
      shortLabel: "Qualify",
      title: "Qualify & SLA Enforcement",
      sla: "3–4 hr first response",
      metric: "3–4 hrs",
      metricLabel: "First-response target",
      progress: 50,
      color: "aqua",
      summary:
        "Every new lead is contacted within 3–4 hours. I designed the qualification criteria from scratch, enforce Hot / Warm / Cold follow-up cadences, and audit junk leads with documented reasons.",
      whatIDo: [
        "Enforce 3–4 hr first-response SLA and Hot, Warm & Cold timelines",
        "Review junk-marked leads with documented reason codes",
        "Turn returned-lead objections into reusable call scripts and FAQs",
        "Coach callers daily via KT sessions and live Zoho CRM dashboards"
      ],
      tools: ["Qualification SOPs", "Call Scripts", "CRM Dashboard"]
    },
    {
      id: "demo",
      step: "03",
      shortLabel: "Demo",
      title: "Weekly Demo Program",
      sla: "4 sessions / month",
      metric: "~20 farmers",
      metricLabel: "Per weekly online session",
      progress: 75,
      color: "sky",
      summary:
        "Before handing prospects to tech sales, qualified leads enroll in a structured weekly online demo. This educates buyers on farm automation and filters serious intent at scale.",
      whatIDo: [
        "Run ~4 online demo sessions every month (~20 farmers per session)",
        "Onboard BD callers on demo enrolment pitches and objection handling",
        "Position farm automation and CEA as the core product story",
        "Track enrolment-to-handover conversion inside Zoho CRM"
      ],
      tools: ["Online Demos", "Caller Training", "Demo Pipeline"]
    },
    {
      id: "handover",
      step: "04",
      shortLabel: "Sales Handover",
      title: "Same-Day Sales Handover & Delivery",
      sla: "Logged same day in CRM",
      metric: "~70%",
      metricLabel: "Qualified leads handed to sales",
      progress: 100,
      color: "cream",
      summary:
        "High-intent qualified leads move to tech sales and field executives the very same day — backed by complete Zoho CRM context, pricing guardrails, and engineering site-visit notes.",
      whatIDo: [
        "Prioritize and hand over ~70% qualified leads to sales the same day",
        "Approve pricing floors (≥30% urban farming, ≥20% fresh produce trading)",
        "Conduct first site visits and send visit notes to engineering same day",
        "Close the monthly loop: MIS by the 5th reconciled to Zoho Books (≤2%) + 2-day overdue collections follow-up"
      ],
      tools: ["Zoho Books", "Zoho Inventory", "MIS (Excel)", "Pricing Control"]
    }
  ],

  /**
   * Projects structured explicitly as Problem / My role / Actions / Result.
   */
  projects: [
    {
      id: "nft-dutch-net-houses",
      title: "Dual Net-House Setup — Aruna Kapoor",
      category: "urban-farming",
      categoryLabel: "Urban Farming",
      tag: "Turnkey Execution",
      timeline: "3 Months · Lead to Harvest-Ready",
      clientContext: "Aruna Kapoor · Two 10×10 Net Houses",
      image: "assets/project-nft-dutch.jpg",
      imageAlt: "Clean NFT hydroponic channels and Dutch bucket net house with automated irrigation",
      summary:
        "Two 10×10 net houses running NFT and Dutch bucket systems in parallel with automated irrigation — delivered from lead conversion to commissioning in 3 months.",
      problem:
        "The client needed to cultivate multiple crops simultaneously within two compact 10×10 net-house footprints without relying on heavy manual watering or fragmented vendors.",
      role:
        "End-to-end project lead — owning lead conversion, site assessment, dual-system design, vendor & electrical coordination, and final handover.",
      actions: [
        "Designed parallel NFT (leafy greens) and Dutch bucket (vine crops) layouts tailored to the site.",
        "Coordinated automated irrigation integration, vendors, and electrical execution on schedule.",
        "Built multi-crop scheduling, project documentation, and after-sales agronomy onboarding."
      ],
      result:
        "Delivered both independently running systems in 3 months — enabling simultaneous multi-crop production from day one.",
      tools: ["NFT System", "Dutch Buckets", "Automated Irrigation", "Vendor Coordination", "Agronomy Support"],
      isIllustrativeVisual: true
    },
    {
      id: "coco-slab-net-houses",
      title: "Coco Slab & Dutch Bucket — Ravi Nigam",
      category: "urban-farming",
      categoryLabel: "Urban Farming",
      tag: "CEA Installation",
      timeline: "3 Months · Lead to Commissioning",
      clientContext: "Ravi Nigam · Two Net Houses",
      image: "assets/project-coco-slab.jpg",
      imageAlt: "Modern coco slab hydroponic net house equipped with warm full-spectrum LED grow lights",
      summary:
        "Two net houses combining a multi-planter coco slab system and a grow-light-assisted Dutch bucket coco slab system — delivered in 3 months with year-round agronomy support.",
      problem:
        "The client required reliable, multi-crop controlled-environment output across changing light conditions, plus structured ongoing agronomy guidance after installation.",
      role:
        "End-to-end project lead — from technical scoping and grow-light integration through installation supervision and post-handover agronomy support.",
      actions: [
        "Configured a multi-planter coco slab net house alongside a grow-light-assisted Dutch bucket system.",
        "Managed automated irrigation, vendor timelines, and electrical installation coordination.",
        "Delivered full handover documentation and a structured year-round agronomy support plan."
      ],
      result:
        "Completed in 3 months with both systems operational and year-round agronomic support sustaining multi-crop output.",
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
        "Built the Business Development function from scratch and customized a Zoho CRM dashboard governing ~1,000 monthly Meta leads, SLAs, demos, handovers, and Books reconciliation.",
      problem:
        "High inbound Meta lead volume (~1,000/month) lacked a unified qualification process, response-time visibility, objection feedback loop, or clean reconciliation to finance records.",
      role:
        "Business Development Manager — owning BD team architecture, Zoho CRM customization, caller training, pricing approvals, and monthly MIS reporting.",
      actions: [
        "Onboarded and led a 6-member BD tele-calling team with 3–4 hr first-response and Hot/Warm/Cold SLAs.",
        "Built a Zoho CRM dashboard tracking caller activity, follow-ups, response times, demos (~4/mo), and same-day handovers.",
        "Converted returned-lead objections into scripts/FAQs and enforced monthly MIS reconciliation to Zoho Books."
      ],
      result:
        "Reached ~70% qualified handover rate, consistent 3–4 hr response SLA, ≥20% trading / ≥30% CEA margin floors, and ≤2% Zoho Books reconciliation variance by the 5th.",
      tools: ["Zoho CRM", "Zoho Books", "Zoho Inventory", "CRM Dashboards", "MIS (Excel)", "KRA/KPI Design"],
      isIllustrativeVisual: false
    }
  ],

  /**
   * Add future side projects here with `category: "side-projects"` —
   * they will automatically appear in the Projects grid and filter!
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
      defaultOpen: true,
      intro:
        "Report to the Co-founder and Director; lead the BD team and sales executives covering fresh produce trading and urban farming solutions.",
      pillars: [
        {
          id: "bd-leads",
          label: "BD & Lead Management",
          bullets: [
            "Lead a 6-member BD tele-calling team managing ~1,000 Meta-sourced leads per month; qualify and allocate leads, handing over about 70% to sales.",
            "Built the BD function from scratch — designing qualification and handover processes and onboarding callers on qualification, demo enrolment, and CRM usage.",
            "Run a weekly online demo program (~4 sessions/month, ~20 farmers/session), converting qualified leads before sales handover.",
            "Maintain first response within 3–4 hours; enforce Hot, Warm, and Cold timelines and review junk leads with documented reasons.",
            "Log every handover in Zoho CRM same day, turn returned-lead objections into call scripts/FAQs, and coordinate dealer & distributor onboarding."
          ]
        },
        {
          id: "sales-commercial",
          label: "Sales & Commercial Control",
          bullets: [
            "Coach sales executives selling fresh produce and custom urban farming solutions; assign areas/buyer lists and run weekly pipeline reviews.",
            "Accountable for team sales targets under a six-month ramp plan with monthly KRAs across BD, urban farming, trading, and reporting.",
            "Approve pricing to protect profitability: trading prices ≥20% above buying cost and urban farming gross margin ≥30%.",
            "Conduct first urban farming site visits, share notes with engineering same day, and develop 2–3 standard urban farming packages.",
            "Drive collections via the weekly overdue-payments list, ensuring executive follow-up within 2 working days."
          ]
        },
        {
          id: "crm-reporting",
          label: "CRM, Reporting & Leadership",
          bullets: [
            "Manage the lead pipeline in Zoho CRM; customize and roll out CRM changes and train the team on them.",
            "Developed a Zoho CRM dashboard tracking caller activity, follow-ups, response time, qualified leads, demo enrolments, and handovers.",
            "Deliver monthly performance reports by the 5th covering BD, sales, and pipeline metrics, reconciled to Zoho Books within 2%.",
            "Coordinate across sales, marketing, and management — sharing lead-quality feedback, campaign inputs, and new opportunities."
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
      defaultOpen: false,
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
      defaultOpen: false,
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

  /**
   * Reframed from consulting "services" to recruiter-facing capabilities.
   */
  capabilities: [
    {
      id: "bd-engine",
      icon: "users",
      eyebrow: "Revenue & BD",
      title: "BD Team Building & Lead Pipelines",
      summary:
        "Experienced building inbound and outbound BD engines from scratch — team onboarding, SLAs, scripts, weekly demos, and channel growth.",
      deliverables: [
        "Lead qualification rules & Hot/Warm/Cold SLAs",
        "Caller coaching, call scripts & objection FAQs",
        "Weekly online demo funnel & handover SOPs",
        "B2B, HoReCa & dealer/distributor expansion"
      ]
    },
    {
      id: "zoho-crm",
      icon: "layout-dashboard",
      eyebrow: "CRM & RevOps",
      title: "Zoho CRM, Dashboards & MIS",
      summary:
        "Hands-on running Zoho CRM, Zoho Books, and Zoho Inventory daily — keeping pipelines clean, dashboards visible, and finance reconciled.",
      deliverables: [
        "Zoho CRM customization, rollouts & training",
        "Live dashboards for activity, SLAs & handovers",
        "Monthly MIS reconciled to Zoho Books (≤2%)",
        "Junk-lead audits & data hygiene discipline"
      ]
    },
    {
      id: "commercial-control",
      icon: "shield-check",
      eyebrow: "Commercial Ops",
      title: "Pricing, Margins & Collections",
      summary:
        "Comfortable owning P&L-sensitive decisions — enforcing margin floors, running weekly pipeline reviews, and driving timely collections.",
      deliverables: [
        "Margin guardrails (≥20% trading, ≥30% CEA)",
        "Monthly KRA/KPI tracking across BD & sales",
        "Weekly overdue list & 2-day follow-up rhythm",
        "Cross-functional sync with marketing & finance"
      ]
    },
    {
      id: "urban-farming",
      icon: "sprout",
      eyebrow: "Agritech Delivery",
      title: "Urban Farming & Hydroponics Execution",
      summary:
        "Rare blend of commercial sales leadership and agronomy training (M.Sc. Botany, B.Sc. Agriculture, CEA certified) for turnkey delivery.",
      deliverables: [
        "First site visits & same-day engineering notes",
        "NFT, Dutch Bucket & Coco Slab delivery",
        "Vendor, electrical & timeline coordination",
        "After-sales agronomy support & documentation"
      ]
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
