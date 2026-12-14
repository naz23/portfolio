import { SITE } from '../lib/site.js';

const en = {
  lang: 'en',
  htmlLang: 'en',
  ogLocale: 'en_MY',
  meta: {
    title: 'AI & IoT System Integrator Malaysia | Nazrin Napiah',
    description:
      'System integrator in Shah Alam, Selangor. Connecting IoT devices, data & AI into working systems, plus web apps & SEO websites. Request a quote.',
    keywords:
      'system integrator Malaysia, AI integration consultant, IoT integration services, IoT developer Shah Alam, Selangor, Kuala Lumpur, MQTT integration, AI video analytics CCTV, MCP server development, web app developer Malaysia, SEO landing page Malaysia, NZPrintFlow',
    ogTitle: 'AI & IoT System Integrator Malaysia | Mohamad Nazrin Napiah',
    ogDescription:
      'Connecting IoT devices, legacy hardware, and AI workflows into production software systems — plus custom web apps and SEO websites.',
  },
  nav: {
    skipToContent: 'Skip to main content',
    brandRole: 'AI & IoT Integration',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Case Studies', href: '#work' },
      { label: 'Packages', href: '#packages' },
      { label: 'Process', href: '#process' },
      { label: 'About', href: '#about' },
      { label: 'FAQ', href: '#faq' },
    ],
    cta: 'Request Quote',
    langSwitchLabel: 'BM',
    langSwitchTitle: 'Tukar ke Bahasa Malaysia',
    themeToggleDark: 'Switch to light theme',
    themeToggleLight: 'Switch to dark theme',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  hero: {
    eyebrow: 'Available for selected projects · Shah Alam, Selangor',
    titleLead: 'I connect your devices, data & AI into one working system — ',
    titleHighlight: 'and build the web apps your team and customers use.',
    subtitle:
      'I am Mohamad Nazrin Napiah, a System Integrator (AI & IoT) and Full-Stack Web Developer in Malaysia. From factory sensors, CCTV vision, and LLM workflows to SEO landing pages and multi-tenant SaaS.',
    pillars: [
      { id: 'ai', label: 'AI Integration' },
      { id: 'iot', label: 'IoT Integration' },
      { id: 'web', label: 'Web Apps & Websites' },
    ],
    primaryCta: 'Request a Quote',
    secondaryCta: 'See My Work',
    diagram: {
      header: 'SYS // INTEGRATION ARCHITECTURE',
      status: 'REFERENCE TOPOLOGY',
      nodes: [
        { code: '01', title: 'Edge & Legacy Sources', sub: 'Sensors · PLC · IP CCTV · Storefronts', tone: 'amber' },
        { code: '02', title: 'Gateway & API Bridge', sub: 'MQTT · CoAP · REST · WebSocket · MCP', tone: 'cyan' },
        { code: '03', title: 'AI & Data Engine', sub: 'LLM Workflows · YOLO Vision · ML Pipelines', tone: 'signal' },
        { code: '04', title: 'Web Apps & Control UI', sub: 'Multi-tenant SaaS · Dashboards · WhatsApp', tone: 'signal' },
      ],
      footerLeft: 'NO HARDWARE RIP-AND-REPLACE',
      footerRight: 'END-TO-END OWNERSHIP',
    },
  },
  proof: {
    label: 'Experience, Products & Peer-Reviewed Credentials',
    items: [
      {
        id: 'favoriot',
        name: 'Favoriot',
        detail: 'Senior IoT Developer (2019–Present)',
        url: SITE.links.favoriot,
      },
      {
        id: 'nzprintflow',
        name: 'NZPrintFlow',
        detail: 'Founder · 20+ Print Shops Live',
        url: SITE.links.nzprintflow,
      },
      {
        id: 'um',
        name: 'University of Malaya',
        detail: 'MSc (Research) & BSc Computer Science',
        url: SITE.links.researchgate,
        urlLabel: 'View ResearchGate',
      },
      {
        id: 'ieee',
        name: 'IEEE Xplore',
        detail: '2 Peer-Reviewed IoT & Security Papers',
        url: SITE.links.ieeeChaIds,
        urlLabel: 'Read IEEE Paper',
      },
    ],
  },
  services: {
    badge: 'Core Capabilities',
    titleLead: 'Three integrated pillars, ',
    titleHighlight: 'built to work together',
    subtitle:
      'Most vendors stop at a single layer—hardware, AI model, or website. I connect every piece into one reliable workflow.',
    items: [
      {
        id: 'ai',
        code: 'PILLAR 01',
        title: 'AI Integration',
        outcome: 'Automate operational workflows and extract live insights from cameras and business data.',
        deliverables: [
          'Custom MCP (Model Context Protocol) servers that connect AI assistants safely to your existing ERP, CRM, databases, and internal APIs',
          'LLM automation & chat/workflow interfaces connected to real business rules without replacing legacy software',
          'Edge computer vision (YOLO) on existing IP/CCTV cameras without replacing hardware',
          'Exploratory data analysis (EDA), anomaly detection & predictive ML backend pipelines',
        ],
        stack: ['Custom MCP Servers', 'LLMs & Agents', 'Legacy API Bridge', 'YOLO Vision', 'Python ML'],
      },
      {
        id: 'iot',
        code: 'PILLAR 02',
        title: 'IoT Integration',
        outcome: 'Bridge field sensors, gateways, and legacy industrial gear safely into cloud platforms.',
        deliverables: [
          'Real-time ingestion engines supporting MQTT, CoAP, REST, WebSocket, and LoRa telemetry',
          'Legacy PLC & SCADA protocol translation without expensive machinery replacement',
          'Bluetooth (BLE) gateways, Xbee/6LoWPAN mesh networks & microcontroller firmware',
          'Device-to-cloud telemetry storage, geotracking pipelines & automated threshold alerts',
        ],
        stack: ['MQTT / CoAP', 'WebSocket', 'BLE / LoRa', '6LoWPAN / Zigbee', 'Node.js / Go'],
      },
      {
        id: 'web',
        code: 'PILLAR 03',
        title: 'Web Apps & Websites',
        outcome: 'Ship fast SaaS platforms and SEO-ready business pages wired directly to your operations.',
        deliverables: [
          'Multi-tenant SaaS applications, admin portals & live telemetry dashboards',
          'High-speed business landing pages engineered for Google SEO & AI Search (GEO)',
          'Embedded instant-quote calculators, Google Drive galleries & WhatsApp lead capture',
          'Payment gateway, SMS, push notification & geotracking backend integrations',
        ],
        stack: ['React / Vite', 'Node.js', 'Cloudflare Workers', 'Firebase', 'SQL / NoSQL', 'SEO & GEO'],
      },
    ],
    secondaryLabel: 'Supporting disciplines:',
    secondary: [
      'Custom MCP for Existing Systems',
      'Data Analytics & Dashboards',
      'API & Payment Middleware',
      'Corporate AIoT Training',
    ],
  },
  work: {
    badge: 'Proof of Delivery',
    titleLead: 'Selected Systems & ',
    titleHighlight: 'Case Studies',
    subtitle:
      'Production platforms, integrated storefronts, and published architectures spanning web apps, AI, and IoT.',
    filters: [
      { id: 'all', label: 'All Work' },
      { id: 'ai', label: 'AI Integration' },
      { id: 'iot', label: 'IoT Integration' },
      { id: 'web', label: 'Web Apps & Sites' },
    ],
    labels: {
      problem: 'Problem',
      solution: 'Architecture & Integration',
      result: 'Outcome',
      visitLive: 'View Live',
      readPaper: 'Read Paper',
      visitPlatform: 'Visit Platform',
    },
    items: [
      {
        id: 'nazmedan',
        categories: ['web'],
        schematicType: 'shop-integration',
        context: 'Own Print Business · Live Production Testbed',
        title: 'Naz Medan Resources — Landing Page + NZPrintFlow Integration',
        problem:
          'Custom apparel buyers drop off when pricing requires slow manual WhatsApp back-and-forth, while static pages rarely expose structured facts to Google and AI engines.',
        solution:
          'Built a Bahasa Malaysia storefront on Cloudflare Workers with full Schema.org @graph SEO/GEO (LocalBusiness, OfferCatalog, FAQPage), embedded NZPrintFlow multi-tenant instant quoting via iframe, Google Drive design preview, and context-filled WhatsApp triggers.',
        stack: ['Cloudflare Workers', 'NZPrintFlow Embed', 'Schema.org JSON-LD', 'SEO & GEO', 'WhatsApp Flow'],
        result:
          'Live production storefront validating real customer quoting flows and instant WhatsApp order intake.',
        url: SITE.links.shop,
        ctaLabel: 'visitLive',
      },
      {
        id: 'nzprintflow',
        categories: ['web'],
        schematicType: 'saas-platform',
        context: 'Founder · Multi-Tenant Cloud SaaS',
        title: 'NZPrintFlow — Multi-Tenant Apparel Print SaaS',
        problem:
          'Malaysian print shops handling sublimation, DTF, silkscreen, and embroidery lose margin to inconsistent manual quotes, costing errors, and scattered job/stock tracking.',
        solution:
          'Architected the full-stack SaaS platform from scratch—multi-tenant per-shop instant quote portals (embeddable via iframe), TrueCost/TrueStock factory costing logic, and production order workflows.',
        stack: ['Full-Stack SaaS', 'Multi-Tenant Architecture', 'Embedded Quote Engine', 'Cost & Stock Logic', 'Cloud Deployment'],
        result:
          'Actively used by 20+ apparel print shops across Malaysia and embedded into live storefronts like Naz Medan Resources.',
        url: SITE.links.nzprintflow,
        ctaLabel: 'visitLive',
      },
      {
        id: 'favoriot',
        categories: ['iot', 'ai', 'web'],
        schematicType: 'aiot-platform',
        context: 'Senior IoT Developer · 2019–Present',
        title: 'Favoriot IoT Platform — Enterprise AIoT Architecture',
        problem:
          'Organisations connecting heterogeneous sensors and enterprise apps require one scalable backbone across protocols, analytics, and third-party billing/alerts.',
        solution:
          'Served as Solution Architect and Backend Developer building a real-time processing engine across REST, MQTT, CoAP, WebSocket, and MCP—plus EDA/ML predictive pipelines, LLM automation, BLE gateways, SMS/payment middleware, and AIoT training.',
        stack: ['MQTT / CoAP / REST', 'WebSocket / MCP', 'Python ML & EDA', 'LLM Automation', 'BLE Gateways'],
        result:
          'Production enterprise IoT platform powering commercial, academic, and smart-infrastructure deployments.',
        url: SITE.links.favoriot,
        ctaLabel: 'visitPlatform',
      },
      {
        id: 'cctv-yolo',
        categories: ['ai', 'iot'],
        schematicType: 'cctv-yolo',
        context: 'Edge Computer Vision · Favoriot Initiative',
        title: 'AI Video Analytics on Legacy IP/CCTV Cameras',
        problem:
          'Adding automated detection to commercial or industrial premises often stalls when vendors demand costly replacement of existing CCTV camera hardware.',
        solution:
          'Designed YOLO-based visual computing pipelines that connect directly to existing IP/CCTV video streams to perform real-time detection and event logging at the edge.',
        stack: ['YOLO', 'RTSP / IP CCTV', 'Edge AI Inference', 'Event Webhooks'],
        result:
          'Delivered automated visual analytics on existing camera infrastructure without requiring hardware replacement.',
        url: '',
        ctaLabel: '',
      },
      {
        id: 'dscover',
        categories: ['web', 'iot'],
        schematicType: 'geotracking',
        context: 'Mobile & Cloud Backend Architecture',
        title: "D'scover — Real-Time Geotracking & Push Infrastructure",
        problem:
          'Field and consumer tracking applications degrade quickly if location ingestion, geofence events, and push alerts share blocking request paths.',
        solution:
          'Architected resilient backend pipelines for continuous geotracking, location-based service triggers, and low-latency push notification fan-out.',
        stack: ['Geotracking APIs', 'Push Notifications', 'Real-Time Backend', 'Location Services'],
        result:
          'Reliable asset and user tracking infrastructure supporting responsive mobile alerting.',
        url: '',
        ctaLabel: '',
      },
      {
        id: 'flood-chaids',
        categories: ['iot'],
        schematicType: 'mesh-security',
        context: 'University of Malaya · IEEE Xplore',
        title: 'IoT Flood Warning Mesh & CHA-IDS for 6LoWPAN',
        problem:
          'Remote environmental sensor meshes operate under tight power budgets while staying exposed to routing-layer attacks like sinkhole, wormhole, and hello-flood.',
        solution:
          'Engineered an Xbee S1 & NXP LPC1768 flood-telemetry mesh linked to mobile alert apps, and developed CHA-IDS (Compression Header Analyzer IDS) for 6LoWPAN networks.',
        stack: ['6LoWPAN', 'Xbee S1 / NXP LPC1768', 'CHA-IDS Security', 'Embedded Firmware'],
        result:
          'Two peer-reviewed research papers published in IEEE Xplore validating both telemetry reliability and routing intrusion detection.',
        url: SITE.links.ieeeChaIds,
        ctaLabel: 'readPaper',
      },
    ],
  },
  packages: {
    badge: 'Engagements',
    titleLead: 'Ways we can ',
    titleHighlight: 'work together',
    subtitle:
      'Scoped around your system architecture and business goals. Every engagement starts with a clear deliverable list—request a quote for tailored pricing.',
    ctaLabel: 'Request a Quote',
    formFallbackLabel: 'Or use quote form',
    waTemplate:
      "Hi Nazrin, I'd like to request a quote for the \"{package}\" package. Here are a few details about my project:",
    items: [
      {
        id: 'discovery',
        tag: 'START HERE',
        title: 'Integration Discovery & Audit',
        forWho: 'Teams planning IoT, AI, or legacy system modernization',
        description:
          'A focused technical audit of your existing hardware, data flows, and business bottlenecks before writing production code.',
        deliverables: [
          'System & protocol architecture blueprint',
          'AI / IoT feasibility & risk assessment',
          'Phased build scope & costed implementation plan',
        ],
      },
      {
        id: 'website',
        tag: 'WEB PRESENCE',
        title: 'Business Website / Landing Page',
        forWho: 'SMEs & service businesses needing leads and local visibility',
        description:
          'Fast, conversion-focused landing page built like Naz Medan Resources—with full SEO, GEO (AI search), and WhatsApp lead capture.',
        deliverables: [
          'Responsive design (EN, BM, or bilingual)',
          'Schema.org JSON-LD, local GEO & AI search readiness',
          'WhatsApp / form lead routing & optional embed integration',
        ],
      },
      {
        id: 'webapp',
        tag: 'PRODUCT BUILD',
        title: 'Web App / SaaS MVP',
        forWho: 'Founders & operations teams digitising workflows',
        description:
          'End-to-end full-stack web application—from internal dashboards and quoting portals to multi-tenant SaaS products.',
        deliverables: [
          'Frontend UI, backend APIs & database schema',
          'Authentication, roles & third-party API / payment hooks',
          'Cloud deployment (Cloudflare / Firebase / Node)',
        ],
      },
      {
        id: 'aiot',
        tag: 'FLAGSHIP',
        title: 'AIoT Integration Project',
        forWho: 'Factories, facilities & enterprises connecting hardware + AI',
        description:
          'Phased delivery from PoC to Pilot to Production: connecting sensors, PLCs, or CCTV to cloud dashboards, LLMs, or MCP agents.',
        deliverables: [
          'Gateway / protocol bridge (MQTT, CoAP, BLE, RTSP, REST)',
          'AI pipeline (custom MCP server for existing systems, LLM workflow, or YOLO vision)',
          'Real-time web dashboard, alerts & handover docs',
        ],
      },
      {
        id: 'retainer',
        tag: 'ONGOING',
        title: 'Support & Optimization Retainer',
        forWho: 'Live platforms needing reliable upkeep and iteration',
        description:
          'Continuous monitoring, cloud maintenance, prompt/model tuning, and prioritized feature enhancements after launch.',
        deliverables: [
          'Scheduled health checks & dependency updates',
          'Integration & API endpoint maintenance',
          'Monthly improvement hours & priority WhatsApp support',
        ],
      },
    ],
  },
  process: {
    badge: 'Workflow',
    titleLead: 'From messy requirements to ',
    titleHighlight: 'running system',
    subtitle: 'A structured 4-stage engineering process so you always know what is being built and why.',
    steps: [
      {
        num: '01',
        title: 'Discover',
        description:
          'Map your current hardware, software, pain points, and commercial goals—checking real data formats and constraints upfront.',
        deliverable: 'Requirements & interface checklist',
      },
      {
        num: '02',
        title: 'Architect',
        description:
          'Design the protocols, data model, AI/LLM guardrails, security boundaries, and deployment topology before heavy coding starts.',
        deliverable: 'System blueprint & milestone schedule',
      },
      {
        num: '03',
        title: 'Build & Integrate',
        description:
          'Develop firmware bridges, backend engines, MCP/AI pipelines, and frontend interfaces in testable increments.',
        deliverable: 'Staging demo & end-to-end integration tests',
      },
      {
        num: '04',
        title: 'Deploy & Support',
        description:
          'Ship to production with documentation, source code handover, monitoring, and optional ongoing optimization.',
        deliverable: 'Live system, repo ownership & training/docs',
      },
    ],
  },
  about: {
    badge: 'Engineer Profile',
    titleLead: 'Background & ',
    titleHighlight: 'Credentials',
    inShortLabel: 'IN SHORT',
    inShort:
      'Mohamad Nazrin Napiah is a Malaysian system integrator based in Shah Alam, Selangor, specialising in AI integration, IoT telemetry, and full-stack web applications. He has worked as a Senior IoT Developer at Favoriot since 2019, holds a Master of Computer Science (Research) from the University of Malaya, and founded NZPrintFlow—a multi-tenant SaaS used by 20+ print shops.',
    facts: [
      { label: 'Location & Service Area', value: 'Shah Alam, Selangor · Malaysia & Remote' },
      { label: 'Enterprise IoT & AI', value: 'Senior IoT Developer at Favoriot (2019–Present)' },
      { label: 'SaaS Product Built', value: 'Founder of NZPrintFlow (20+ Active Print Shops)' },
      { label: 'Education', value: 'MSc (Research) & BSc Computer Science, University of Malaya' },
      { label: 'Published Research', value: '2 Peer-Reviewed Papers on IEEE Xplore' },
      { label: 'Working Languages', value: 'English & Bahasa Malaysia' },
    ],
    experienceTitle: 'Experience',
    experience: [
      {
        role: 'Founder & Full-Stack Architect',
        org: 'NZPrintFlow & Naz Medan Resources',
        period: 'Product & Live Testbed',
        url: SITE.links.nzprintflow,
        points: [
          'Built NZPrintFlow, a multi-tenant cloud SaaS adopted by 20+ Malaysian apparel print shops for instant quoting and factory cost/stock tracking.',
          'Operates Naz Medan Resources (shop.nazmedanresources.workers.dev) on Cloudflare Workers as a live production testbed integrating SEO/GEO, embedded quoting, and WhatsApp capture.',
        ],
      },
      {
        role: 'Senior IoT Developer',
        org: 'Favoriot Sdn Bhd',
        period: '2019 – Present',
        url: SITE.links.favoriot,
        points: [
          'Solution Architect & Backend Developer on real-time data pipelines covering REST, MQTT, CoAP, WebSocket, and MCP.',
          'Built EDA/ML pipelines for anomaly detection, LLM workflow automation, and YOLO video analytics on legacy CCTV streams.',
          'Designed BLE gateways, microcontroller firmware, SMS/payment gateway middleware, and delivered corporate & academic AIoT training.',
          "Architected real-time geotracking and push notification infrastructure for the D'scover application.",
        ],
      },
    ],
    educationTitle: 'Education, Certifications & Research',
    credentials: [
      {
        title: 'Master of Computer Science (Research)',
        issuer: 'University of Malaya · 2016–2018',
        detail: 'Thesis: Compression Header Analyzer Intrusion Detection System (CHA-IDS) for 6LoWPAN.',
        url: SITE.links.ieeeChaIds,
        urlLabel: 'Read IEEE Paper',
      },
      {
        title: 'Bachelor of Computer Science (Networking)',
        issuer: 'University of Malaya · 2012–2016',
        detail: 'Major in Computer System and Networking, FCSIT.',
        url: '',
        urlLabel: '',
      },
      {
        title: 'Fusionex AI Associate & Data Science Analyst',
        issuer: 'Fusionex Group · Issued Oct 2023',
        detail: 'Credential IDs 2359 & 2335 — Applied Deep Neural Networks, CNNs, Python & ML.',
        url: '',
        urlLabel: '',
      },
      {
        title: 'Peer-Reviewed Publications & Global Datathon',
        issuer: 'IEEE Xplore & Data Science Society',
        detail: 'IoT Flood Warning System (IEEE 8075343), CHA-IDS for 6LoWPAN (IEEE 8270652), and Malaysia representative at Global Datathon 2018.',
        url: SITE.links.researchgate,
        urlLabel: 'View ResearchGate',
      },
    ],
  },
  faq: {
    badge: 'Questions & Answers',
    titleLead: 'Frequently Asked ',
    titleHighlight: 'Questions',
    subtitle: 'Practical details on scope, hardware compatibility, timelines, and working together.',
    items: [
      {
        q: 'Who can integrate IoT sensors, legacy hardware, and AI into a web system in Malaysia?',
        a: 'I provide end-to-end AI, IoT, and web integration services from Shah Alam, Selangor—serving SMEs, factories, and startups across Klang Valley, Malaysia, and remotely. That includes connecting sensors or PLCs via MQTT/CoAP/REST, adding LLM/MCP or YOLO vision workflows, and building the web dashboard or storefront your team uses.',
      },
      {
        q: 'Can you add AI or cloud telemetry to existing CCTV cameras and factory PLCs without replacing hardware?',
        a: 'Yes. A core part of my integration work is building protocol gateways and edge software adapters—for example, running YOLO object detection over existing IP/CCTV RTSP streams or translating legacy serial/PLC outputs into MQTT/REST—so you avoid costly hardware rip-and-replace.',
      },
      {
        q: 'Can you build a business website integrated with an instant quote calculator and WhatsApp like Naz Medan Resources?',
        a: 'Yes. For Naz Medan Resources, I combined a fast Cloudflare Workers landing page, full local SEO and AI-search structured data (Schema.org JSON-LD), an embedded multi-tenant NZPrintFlow quote calculator, and pre-filled WhatsApp lead capture. The same pattern adapts well to printing, manufacturing, clinics, and B2B services.',
      },
      {
        q: 'How long does a typical website, web app, or AIoT integration project take?',
        a: 'A focused SEO/GEO landing page typically takes 1 to 2 weeks. A custom web app MVP or multi-system API/AI workflow takes 3 to 6 weeks, while industrial IoT pilots depend on hardware readiness and site testing. An Integration Discovery & Audit establishes a firm milestone plan upfront.',
      },
      {
        q: 'Do you work on-site in Shah Alam / Klang Valley or remotely?',
        a: 'Both. I am based in Shah Alam, Selangor and can attend on-site discovery, hardware/CCTV checks, or commissioning across Klang Valley and Kuala Lumpur, while delivering software architecture, web apps, and cloud integrations remotely across Malaysia and internationally.',
      },
      {
        q: 'Do I own the source code and documentation after the project is completed?',
        a: 'Yes. Custom project deliverables include clean Git repository handover, deployment setup on your own accounts (such as Cloudflare, GitHub, Firebase, or your servers), and architecture documentation so your team is never locked in.',
      },
      {
        q: 'What languages do you support for websites, dashboards, and client communication?',
        a: 'I work fluently in both English and Bahasa Malaysia, and can build bilingual (EN/BM) websites, dashboards, and customer-facing quote flows tailored to Malaysian and international audiences.',
      },
    ],
  },
  contact: {
    badge: 'Start a Project',
    titleLead: 'Tell me what you need ',
    titleHighlight: 'connected or built',
    subtitle:
      'Fill in a brief summary to generate a structured quote request—send it straight to WhatsApp or Email.',
    waGreeting: "Hi Nazrin, I'd like to discuss a project / request a quote:",
    emailSubjectPrefix: 'Project Inquiry / Quote Request',
    fields: {
      name: { label: 'Your Name', placeholder: 'e.g. Ahmad / Sarah' },
      company: { label: 'Company / Business (Optional)', placeholder: 'e.g. Acme Manufacturing Sdn Bhd' },
      service: {
        label: 'Primary Need',
        options: [
          'AI Integration (LLMs, Custom MCP for Existing Systems, CCTV Vision)',
          'IoT Integration (Sensors, Gateways, Legacy PLC)',
          'Web App / SaaS Platform',
          'SEO & GEO Business Landing Page',
          'Full System (AIoT + Web App)',
          'Integration Discovery & Audit',
        ],
      },
      timeline: {
        label: 'Target Timeline',
        options: [
          'Urgent (2–4 weeks)',
          'Standard (1–3 months)',
          'Flexible / Phased rollout',
          'Exploring options first',
        ],
      },
      message: {
        label: 'Project Summary',
        placeholder: 'Briefly describe your existing setup, problem, or what you want built...',
      },
    },
    validation: {
      nameRequired: 'Please enter your name before sending.',
      messageRequired: 'Please include a short project summary.',
    },
    actions: {
      whatsapp: 'Send via WhatsApp',
      email: 'Send via Email',
      copy: 'Copy Brief',
      copied: 'Copied to clipboard',
    },
    directTitle: 'Direct Channels',
    directNote: 'Prefer a direct message? Reach out anytime—usually replies within the same business day.',
    locationLabel: 'Base & Coverage',
    locationValue: 'Shah Alam, Selangor · Malaysia & Remote',
  },
  footer: {
    tagline: 'System Integration (AI & IoT) · Web Apps & SEO Websites · Shah Alam, Malaysia',
    builtWith: 'Built with React + Vite · Hosted on GitHub Pages',
    updatedLabel: 'Last updated',
    llmsLabel: 'llms.txt (AI Index)',
    switchLangLabel: 'Versi Bahasa Malaysia',
  },
};

export default en;
