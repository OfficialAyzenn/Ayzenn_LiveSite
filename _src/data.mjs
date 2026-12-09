// Single source of truth for company facts, services and shared copy.
// Company facts come from the previous live site and from the owner. Do not add
// claims (stats, awards, certifications, contracts) that cannot be verified.
// House style: no em or en dashes in visible copy.

export const SITE = {
  name: "Ayzenn Technologies",
  shortName: "Ayzenn",
  url: "https://www.ayzenntechnologies.com",
  email: "official@ayzenntechnologies.com",
  phone: { label: "+92 342 5632635", href: "tel:+923425632635", intl: "+92-342-5632635" },
  address: {
    line1: "Mini Commercial Office No. 5, Plaza No. 13",
    line2: "Near Hot & Chilli, Bahria Town Phase 7",
    city: "Islamabad",
    region: "Islamabad Capital Territory",
    country: "Pakistan",
    countryCode: "PK",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Plaza No. 13, Bahria Town Phase 7, Islamabad"),
  social: {
    linkedin: "https://www.linkedin.com/company/ayzenn-technologies-official",
  },
  updated: "2026-12-09",
  year: 2026,
};

/* ------------------------------------------------------------------ */
/* Clients (logos supplied by the owner)                               */
/* ------------------------------------------------------------------ */
export const CLIENTS = [
  { id: "nayatel", name: "Nayatel", w: 357, h: 76, scale: 1 },
  { id: "attock", name: "Attock Petroleum", w: 164, h: 150, scale: 1.4 },
  { id: "mediq", name: "MedIQ Smart Healthcare", w: 317, h: 150, scale: 1.2 },
  { id: "face2toon", name: "Face2Toon AI", w: 176, h: 150, scale: 1.45 },
  { id: "spandooly", name: "Spandooly GmbH", w: 295, h: 150, scale: 1.2 },
  { id: "multimedia-nrw", name: "Multimedia NRW", w: 153, h: 150, scale: 1.4 },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export const SERVICES = [
  {
    slug: "ai-solutions",
    icon: "sparkles",
    clay: "",
    name: "AI Solutions & Integration",
    navDesc: "AI features, detection and integrations",
    tabSub: "Copilots, vision and smart features",
    mini: "detect",
    title: "AI Development & Integration Company in Pakistan | Ayzenn",
    metaDesc:
      "AI development and integration in Pakistan: add generative AI, computer vision, AI detection and document intelligence to your apps, systems and workflows.",
    eyebrow: "AI solutions & integration",
    h1: "Bring AI into the software your organisation already runs",
    lead:
      "We plug generative AI, computer vision and machine learning into your existing systems or build AI powered products from scratch. Practical AI with clear success criteria, secure data handling and real users in mind.",
    short:
      "Generative AI, computer vision, AI detection and document intelligence, integrated into new or existing software.",
    deliverables: [
      "AI opportunity assessment and roadmap",
      "Integration with OpenAI, Claude, Gemini or open models",
      "Computer vision and detection pipelines",
      "Evaluation against your real data",
      "Secure deployment, monitoring and iteration",
    ],
    capabilities: [
      ["plug", "AI integration into existing systems", "Add summarisation, search, classification and assistants to your ERP, CRM, portal or app through secure APIs, without rebuilding what works."],
      ["scan-eye", "AI enabled detection", "Computer vision that detects objects, people, defects, documents or safety events from cameras and images, with alerts your team can act on."],
      ["shield-alert", "Fraud and anomaly detection", "Models that flag unusual transactions, claims or behaviour early, so analysts review the cases that matter."],
      ["file-text", "Document intelligence", "Read, extract and verify data from forms, invoices, IDs, contracts and reports, in English and Urdu."],
      ["mic", "Voice and call analytics", "Transcribe and analyse calls for tone, compliance and quality, then turn the results into coaching and dashboards."],
      ["chart", "Predictive analytics", "Forecast demand, churn and risk from your operational data and surface the insight inside the tools people use."],
    ],
    useCases: [
      "AI copilots inside internal portals",
      "Quality assurance for contact centres",
      "Visual inspection and safety monitoring",
      "Automated document processing",
      "Fraud and risk screening",
      "Smart search across company data",
    ],
    stack: ["OpenAI", "Anthropic Claude", "Google Gemini", "Llama", "PyTorch", "OpenCV", "YOLO", "Python", "FastAPI"],
    faqs: [
      ["Can you add AI to our existing software?", "Yes. Most of our AI work extends systems that already exist. We connect AI capabilities to your application, database or workflow through secure APIs, so your team gets new features without a rebuild."],
      ["Do we need a lot of data to start?", "Not always. Many valuable features run on foundation models using your documents and examples as context. Detection and prediction projects need representative data, and we tell you early what is required and whether AI is the right tool."],
      ["How do you keep our data safe?", "We design for data minimisation, access control and encrypted storage, and agree on hosting, retention and privacy rules before real data is processed. Sensitive workloads can run on private models inside your own infrastructure."],
      ["How do we know the AI is working?", "We agree on measurable success criteria up front, such as accuracy on real examples or time saved, and evaluate the system against them before launch and continuously afterwards."],
    ],
  },
  {
    slug: "agentic-ai-automation",
    icon: "bot",
    clay: "clay--pink",
    name: "Agentic AI & Automation",
    navDesc: "AI agents that complete real work",
    tabSub: "Agents, workflows and voice bots",
    mini: "agent",
    title: "Agentic AI & AI Agent Development Services | Ayzenn",
    metaDesc:
      "Agentic AI development: AI agents and agent workflows that research, decide and act across your tools, with human approval and full audit trails.",
    eyebrow: "Agentic AI & automation",
    h1: "AI agents that take work off your team's plate",
    lead:
      "We design and build AI agents that read, reason and act across your tools. They handle the repetitive steps of real business processes, ask a person when judgement is needed and log every action they take.",
    short:
      "AI agents and automated workflows that act across your systems, with human approval where it matters.",
    deliverables: [
      "Process discovery and automation roadmap",
      "Custom AI agents connected to your tools",
      "Human in the loop approvals and guardrails",
      "Audit logs, monitoring and cost controls",
      "Rollout, training and continuous tuning",
    ],
    capabilities: [
      ["bot", "Task specific AI agents", "Agents that research, draft, reconcile and update records across email, documents, CRMs and internal systems."],
      ["workflow", "Agent teams and workflows", "Several specialised agents working together on longer processes, coordinated with clear hand offs and checkpoints."],
      ["headphones", "Voice and chat agents", "Customer facing agents for WhatsApp, web chat and phone that answer, book, track and escalate to a person."],
      ["clipboard-check", "Back office automation", "Invoice processing, onboarding, report generation and data entry handled automatically and checked against your rules."],
      ["users", "Human in the loop control", "Approval steps, confidence thresholds and escalation paths so people stay in charge of important decisions."],
      ["eye", "Observability and audit", "Every tool call, decision and output is logged, searchable and measurable, ready for audits and continuous improvement."],
    ],
    useCases: [
      "Tender and RFP document analysis",
      "Customer support triage and replies",
      "Sales research and CRM updates",
      "Finance reconciliation and reporting",
      "HR onboarding and policy questions",
      "IT helpdesk and ticket resolution",
    ],
    stack: ["Model Context Protocol", "LangGraph", "OpenAI Agents", "Claude", "n8n", "Python", "Node.js", "PostgreSQL"],
    faqs: [
      ["What is agentic AI?", "Agentic AI goes beyond a chatbot. An agent can plan steps, use tools such as your CRM or document store, check its own results and complete a task, asking a person for approval when the rules require it."],
      ["Will AI agents make decisions without us?", "Only within the limits you set. We define what each agent may do on its own, what needs approval and when it must hand over to a person, and every action is logged."],
      ["Which processes are good candidates?", "Repetitive, rule based work with clear inputs and outputs is ideal: document review, data entry, triage, reconciliation and reporting. We help you pick a first process with a measurable return."],
      ["Can agents work with our existing systems?", "Yes. Agents connect through APIs, databases and secure connectors to the tools you already use, including legacy systems where an API layer can be added."],
    ],
  },
  {
    slug: "private-llm-development",
    icon: "brain",
    clay: "clay--indigo",
    name: "Private LLMs & AI Infrastructure",
    navDesc: "In house LLMs on your own servers",
    tabSub: "On premise models, RAG and MLOps",
    mini: "llm",
    title: "Private LLM Development & On Premise AI | Ayzenn",
    metaDesc:
      "Private LLM development: deploy open models on premise or in your private cloud, with RAG over internal knowledge, fine tuning and full data control.",
    eyebrow: "Private LLMs & AI infrastructure",
    h1: "Your own large language model, running on your own infrastructure",
    lead:
      "For organisations that cannot send data to public AI services, we deploy and tune open models inside your environment. Your documents, your servers, your rules, with the convenience of a modern AI assistant.",
    short:
      "On premise and private cloud LLMs with retrieval over your knowledge, fine tuning and complete data control.",
    deliverables: [
      "Model selection and sizing for your hardware",
      "Secure on premise or private cloud deployment",
      "RAG pipelines over internal documents",
      "Fine tuning on your domain data",
      "Access control, monitoring and evaluation",
    ],
    capabilities: [
      ["server", "On premise LLM deployment", "Open models such as Llama, Mistral and Qwen served on your own GPUs or private cloud, with no data leaving your network."],
      ["database", "Retrieval over internal knowledge", "Ask questions across policies, manuals, case files and archives, with answers that cite the exact source document."],
      ["cpu", "Fine tuning and evaluation", "Adapt models to your terminology, languages and tasks, then measure quality on a test set built from your own work."],
      ["lock", "Access control and data sovereignty", "Role based access, document level permissions and audit logs that respect who is allowed to see what."],
      ["network", "AI gateway and integrations", "One secure internal API that your apps, portals and agents use to reach the models, with usage limits and logging."],
      ["gauge", "MLOps and cost optimisation", "Monitoring, versioning, quantisation and caching that keep responses fast and infrastructure costs predictable."],
    ],
    useCases: [
      "Government and public sector departments",
      "Banks and financial institutions",
      "Hospitals and healthcare networks",
      "Legal and compliance teams",
      "Telecom and energy companies",
      "Any team with confidential data",
    ],
    stack: ["Llama", "Mistral", "Qwen", "vLLM", "Ollama", "Hugging Face", "pgvector", "Qdrant", "Kubernetes"],
    faqs: [
      ["Why run a private LLM instead of a public AI service?", "A private model keeps sensitive data inside your network, lets you control retention and access, and avoids per message costs at scale. It is often required for government, finance and healthcare workloads."],
      ["What hardware do we need?", "It depends on the model size and number of users. We size the deployment with you, from a single GPU server for a department to a cluster for organisation wide use, and can start in a private cloud before moving on premise."],
      ["Can the model answer from our own documents?", "Yes. Retrieval augmented generation lets the model search your approved documents and answer with citations, and permissions ensure users only see content they are allowed to access."],
      ["Does it support Urdu?", "Several current open models handle Urdu and mixed Urdu English text. We evaluate candidate models on your own examples before recommending one."],
    ],
  },
  {
    slug: "web-development",
    icon: "app-window",
    clay: "clay--sky",
    name: "Web Platforms & SaaS",
    navDesc: "AI powered web apps, portals and payments",
    tabSub: "SaaS, portals and payment gateways",
    mini: "browser",
    title: "Web Application & SaaS Development Company | Ayzenn",
    metaDesc:
      "Web application and SaaS development in Pakistan: AI powered platforms, portals, dashboards, APIs and payment gateway integration, built to scale worldwide.",
    eyebrow: "Web platforms & SaaS",
    h1: "Web platforms and SaaS products built to scale",
    lead:
      "From a focused MVP to a multitenant SaaS platform, we design and engineer fast, secure web applications with AI features, payments and the integrations your business depends on.",
    short:
      "AI powered SaaS platforms, portals, dashboards and APIs, with payment gateways and integrations built in.",
    deliverables: [
      "Product scoping and technical architecture",
      "UX design and interactive prototypes",
      "Front end, back end and API development",
      "Payment gateway and third party integrations",
      "Cloud deployment, CI/CD and handover",
    ],
    capabilities: [
      ["app-window", "SaaS and custom platforms", "Multitenant products, marketplaces and internal tools built around your workflow, ready to grow with your users."],
      ["sparkles", "AI powered features", "Smart search, assistants, recommendations and automated insights designed into the product from day one."],
      ["wallet", "Payment gateway integration", "Stripe, PayPal, JazzCash, Easypaisa and bank gateways for subscriptions, checkouts and payouts, built to industry security standards."],
      ["dashboard", "Portals and dashboards", "Customer, partner and staff portals with role based access, real time data and reporting."],
      ["code", "APIs and integrations", "REST and GraphQL APIs plus connections to CRMs, ERPs, messaging and the systems you already use."],
      ["gauge", "Performance and SEO", "Responsive, accessible builds tuned for Core Web Vitals and search visibility in Pakistan and abroad."],
    ],
    useCases: [
      "Startups launching an MVP",
      "SaaS products with subscriptions",
      "Marketplaces and booking platforms",
      "Customer self service portals",
      "Moving operations off spreadsheets",
      "Web front ends for AI products",
    ],
    stack: ["Next.js", "React", "Node.js", "Laravel", "Python", "PostgreSQL", "AWS", "Stripe", "Docker"],
    faqs: [
      ["Can you build an MVP first and scale it later?", "Yes. We often start with a focused MVP that proves the idea on an architecture that can grow, so features, users and integrations can be added without starting again."],
      ["Which payment gateways can you integrate?", "We integrate international gateways such as Stripe and PayPal as well as local options including JazzCash, Easypaisa and bank payment gateways, depending on your market and merchant accounts."],
      ["Do you handle hosting and deployment?", "Yes. We deploy to the cloud or hosting that suits your project, set up domains, SSL, backups and CI/CD, and hand over documentation and access so you stay in control."],
      ["Who owns the source code?", "Code ownership and licensing are agreed in the contract before work begins, so there are no surprises at handover."],
    ],
  },
  {
    slug: "mobile-app-development",
    icon: "smartphone",
    clay: "clay--teal",
    name: "iOS & Android Apps",
    navDesc: "AI powered native and cross platform apps",
    tabSub: "Native and cross platform",
    mini: "phones",
    title: "Mobile App Development Company in Pakistan (iOS & Android)",
    metaDesc:
      "iOS and Android app development in Islamabad, Pakistan: AI powered native and Flutter apps with payments, real time features and App Store releases.",
    eyebrow: "iOS & Android app development",
    h1: "AI powered iOS and Android apps people keep coming back to",
    lead:
      "We design and build mobile apps for consumers and teams, from social and booking apps to field operations tools. Native or cross platform, with AI features, secure payments and a smooth path to the App Store and Google Play.",
    short:
      "Native and cross platform iOS and Android apps with AI features, payments and real time experiences.",
    deliverables: [
      "App strategy and feature planning",
      "Mobile UX design and prototypes",
      "iOS, Android or Flutter development",
      "Back end APIs, admin panel and analytics",
      "App Store and Google Play release",
    ],
    capabilities: [
      ["smartphone", "Native and cross platform", "Swift, Kotlin, Flutter or React Native, chosen for your performance needs, timeline and budget."],
      ["sparkles", "On device and cloud AI", "Voice input, image recognition, smart recommendations and assistants that make the app feel intelligent."],
      ["message", "Social and real time features", "Chat, live updates, media sharing and community features that keep people engaged."],
      ["calendar-check", "Booking and on demand apps", "Scheduling, slot booking, tracking and notifications for services, venues and deliveries."],
      ["credit-card", "In app payments and wallets", "Secure payments, subscriptions and wallet integrations for local and international users."],
      ["users", "Field and enterprise apps", "Apps for staff in the field: data capture, inspections, approvals and offline sync."],
    ],
    useCases: [
      "Consumer apps for a new idea",
      "Booking and on demand services",
      "Community and social platforms",
      "Companion apps for a web platform",
      "Field force and inspection apps",
      "Loyalty and engagement apps",
    ],
    stack: ["Swift", "Kotlin", "Flutter", "React Native", "Firebase", "Node.js", "Core ML", "TensorFlow Lite"],
    faqs: [
      ["Do you build for both iOS and Android?", "Yes. We build native apps in Swift and Kotlin, or a single cross platform codebase in Flutter or React Native when that better fits your goals and budget."],
      ["Can you publish the app for us?", "Yes. We prepare store listings and assets, handle App Store and Google Play submission and manage releases and updates."],
      ["Can the app share a back end with our website?", "Yes. We commonly build one back end and API that powers the mobile app, the web platform and the admin panel, so data stays consistent."],
      ["What happens after launch?", "We can monitor stability, respond to user feedback, fix issues and ship new features so the app keeps improving."],
    ],
  },
  {
    slug: "cybersecurity",
    icon: "shield-check",
    clay: "clay--red",
    name: "Cybersecurity",
    navDesc: "Security testing, hardening and AI security",
    tabSub: "VAPT, hardening and AI security",
    mini: "security",
    title: "Cybersecurity & Penetration Testing in Pakistan | Ayzenn",
    metaDesc:
      "Cybersecurity services in Pakistan: vulnerability assessment and penetration testing, secure development, cloud hardening and LLM security reviews.",
    eyebrow: "Cybersecurity",
    h1: "Security built into everything we deliver, and available on its own",
    lead:
      "We help organisations find and fix weaknesses before attackers do. From penetration testing of web and mobile apps to hardening cloud infrastructure and securing AI systems against new threats.",
    short:
      "Penetration testing, secure development, cloud hardening and security reviews for AI and LLM systems.",
    deliverables: [
      "Scoping and rules of engagement",
      "Vulnerability assessment and penetration testing",
      "Prioritised findings with fix guidance",
      "Remediation support and retesting",
      "Executive and technical reports",
    ],
    capabilities: [
      ["bug", "Penetration testing (VAPT)", "Manual and automated testing of web apps, APIs, mobile apps and networks, mapped to OWASP and real attack paths."],
      ["shield-alert", "AI and LLM security", "Reviews for prompt injection, data leakage, insecure tool use and model abuse in chatbots and AI agents."],
      ["code", "Secure development lifecycle", "Threat modelling, secure code review and automated scanning built into your CI/CD pipeline."],
      ["cloud", "Cloud and infrastructure hardening", "Configuration reviews for AWS, Azure and on premise servers, with least privilege access and logging."],
      ["key", "Identity and access", "Single sign on, multifactor authentication and role based access designed for staff and customers."],
      ["file-check", "Compliance readiness", "Controls and documentation that support ISO 27001, PCI DSS and government security requirements."],
    ],
    useCases: [
      "Security testing before launch",
      "Annual penetration tests",
      "Securing payment and finance apps",
      "AI chatbot and agent reviews",
      "Government and tender requirements",
      "Cloud migration security",
    ],
    stack: ["OWASP Top 10", "OWASP LLM Top 10", "Burp Suite", "Nmap", "OWASP ZAP", "Semgrep", "Trivy", "MITRE ATT&CK"],
    faqs: [
      ["What is VAPT?", "Vulnerability assessment and penetration testing combines automated scanning with manual testing by security engineers to find weaknesses and prove how they could be exploited, then explains how to fix them."],
      ["Will testing disrupt our live systems?", "We agree scope, timing and rules of engagement in advance. Testing can run against a staging environment or in agreed windows to avoid disruption."],
      ["Can you secure an AI chatbot or agent?", "Yes. We test AI systems for prompt injection, data leakage, unsafe tool use and jailbreaks, and recommend guardrails, permissions and monitoring."],
      ["Do you retest after fixes?", "Yes. After your team or ours fixes the findings, we retest and update the report so you have evidence that issues were resolved."],
    ],
  },
  {
    slug: "government-enterprise-software",
    icon: "landmark",
    clay: "clay--amber",
    name: "Government & Enterprise Systems",
    navDesc: "Digital government, ERP and tender projects",
    tabSub: "Digital government, ERP and tenders",
    mini: "table",
    title: "Government & Enterprise Software Development | Ayzenn",
    metaDesc:
      "Government and enterprise software: digital government systems, ERP and secure on premise platforms, delivered to tender requirements.",
    eyebrow: "Government & enterprise systems",
    h1: "Secure systems for government departments and large organisations",
    lead:
      "We build the systems that run public services and enterprises: digital government platforms, ERP and management systems, and data platforms. Delivered to tender requirements, with documentation, security and on premise options built in.",
    short:
      "Digital government platforms, ERP and management systems, delivered to tender requirements with security built in.",
    deliverables: [
      "Requirement analysis and technical proposals",
      "System architecture and security design",
      "Development, integration and data migration",
      "Testing, training and documentation",
      "Deployment, support and maintenance",
    ],
    capabilities: [
      ["landmark", "Digital government platforms", "Citizen portals, online applications, permits, complaints and service tracking for public departments."],
      ["clipboard-check", "Tender and RFP delivery", "Technical proposals, compliance matrices and documentation prepared for public and private procurement."],
      ["dashboard", "ERP and management systems", "Finance, HR, inventory, procurement and reporting in one platform shaped around your organisation."],
      ["database", "Data platforms and dashboards", "Central data warehouses and live dashboards that give leadership a single, reliable view."],
      ["sparkles", "AI for public services", "Private LLM assistants, document automation and analytics that help departments serve people faster."],
      ["lock", "Secure, on premise delivery", "Hosting in government data centres or private cloud, with role based access, audit logs and security testing."],
    ],
    useCases: [
      "Federal and provincial departments",
      "Public sector companies",
      "Banks and financial institutions",
      "Hospitals and healthcare networks",
      "Telecom and energy enterprises",
      "Universities and large institutions",
    ],
    stack: ["Java", ".NET", "Laravel", "Python", "PostgreSQL", "Oracle", "Kubernetes", "On premise", "Private cloud"],
    faqs: [
      ["Do you work on government tenders?", "Yes. We prepare technical proposals and deliver projects to tender specifications, including documentation, compliance requirements, training and support commitments."],
      ["Can the system be hosted on premise?", "Yes. We deploy to government data centres, your own servers or a private cloud, and design the system so sensitive data stays within your environment."],
      ["Can you replace or integrate with our legacy systems?", "Yes. We integrate with existing databases and applications, migrate data safely and can modernise legacy systems in phases to avoid disruption."],
      ["How do you handle security for public sector projects?", "Security is designed in from the start: role based access, encryption, audit logs, secure coding and penetration testing before go live."],
    ],
  },
];
export const serviceBySlug = (slug) => SERVICES.find((s) => s.slug === slug);

/* ------------------------------------------------------------------ */
/* Shared content                                                      */
/* ------------------------------------------------------------------ */
export const PROCESS = [
  ["compass", "Discover", "We learn your goals, users, data and constraints, then agree scope, priorities and success criteria."],
  ["pen-tool", "Design", "Architecture, user flows and interactive prototypes turn ideas into something you can see and test."],
  ["code", "Build", "Short development cycles with regular demos, so you see progress early and can steer."],
  ["shield-check", "Secure & launch", "Testing, security checks and a calm, well planned release to production or the app stores."],
  ["refresh", "Evolve", "We monitor, maintain and improve the product as your users and business grow."],
];

export const INDUSTRIES = [
  ["landmark", "Government & public sector", "Digital government, private AI and secure systems"],
  ["radio-tower", "Telecom", "AI quality assurance and customer analytics"],
  ["fuel", "Oil & energy", "Enterprise systems, dashboards and automation"],
  ["heart-pulse", "Healthcare", "Clinical information tools and hospital systems"],
  ["wallet", "Banking & fintech", "Payments, fraud detection and secure platforms"],
  ["graduation-cap", "Education", "Learning platforms and institution portals"],
  ["shopping-bag", "Retail & ecommerce", "Online stores, payments and inventory"],
  ["film", "Media & creative", "Generative AI and content platforms"],
  ["car", "Automotive & marketplaces", "Online auctions and trading platforms"],
];

export const SOLUTIONS = [
  {
    icon: "database",
    clay: "clay--indigo",
    title: "Private knowledge assistant",
    text: "Staff ask questions in plain English or Urdu and get answers from your own policies and records, with sources, running on your servers.",
    tags: ["Private LLM", "RAG", "On premise"],
    visual: "rag",
  },
  {
    icon: "bot",
    clay: "clay--pink",
    title: "Tender and document agent",
    text: "An agent reads long tenders and contracts, extracts requirements and deadlines, and drafts a compliance matrix for review.",
    tags: ["Agentic AI", "Document AI"],
    visual: "agent",
  },
  {
    icon: "scan-eye",
    clay: "",
    title: "AI enabled detection",
    text: "Cameras and images analysed in real time to detect safety events, defects or unauthorised access, with alerts to the right people.",
    tags: ["Computer vision", "Real time"],
    visual: "detect",
  },
  {
    icon: "shield-alert",
    clay: "clay--red",
    title: "Fraud and anomaly screening",
    text: "Transactions and claims scored as they happen so analysts focus on the small number that look suspicious.",
    tags: ["Machine learning", "Fintech"],
    visual: "score",
  },
  {
    icon: "headphones",
    clay: "clay--teal",
    title: "Call quality analytics",
    text: "Every customer call transcribed and reviewed for tone, compliance and resolution, turning QA from sampling into full coverage.",
    tags: ["Speech AI", "Contact centres"],
    visual: "wave",
  },
  {
    icon: "wallet",
    clay: "clay--amber",
    title: "Payments inside any product",
    text: "Subscriptions, wallets and checkouts with local and international gateways, built into web and mobile apps.",
    tags: ["Payment gateways", "Web & mobile"],
    visual: "pay",
  },
];

// Client testimonials as published on the previous site.
export const TESTIMONIALS = [
  {
    quote: "We engaged Ayzenn Technologies to develop an AI-based system for our quality assurance. They are highly professional, and their team is exceptionally skilled.",
    name: "Bilal",
    role: "Senior Manager, Nayatel",
    initials: "B",
  },
  {
    quote: "We've collaborated with Ayzenn Technologies on multiple projects. Their professionalism stands out, and their work on Rapid Engine was excellent.",
    name: "Muhammad Hassan",
    role: "Rapid Engine",
    initials: "MH",
  },
  {
    quote: "Partnering with Ayzenn Technologies, we successfully delivered several projects in South Korea, including work for the Korean government. Their expertise is remarkable.",
    name: "Jacob",
    role: "Project partner, South Korea",
    initials: "J",
  },
];

export const HOME_FAQS = [
  ["What does Ayzenn Technologies do?", "Ayzenn Technologies is an AI first software company. We build AI solutions and integrations, AI agents, private LLMs, web platforms, iOS and Android apps, cybersecurity services and enterprise and government systems, taking products from idea to launch and beyond."],
  ["Can you add AI to the systems we already use?", "Yes. Much of our work connects AI to existing software such as ERPs, CRMs, portals and mobile apps through secure APIs, so you gain AI features without rebuilding what already works."],
  ["Can AI run without sending our data outside the organisation?", "Yes. We deploy private LLMs on premise or in a private cloud, so documents and conversations stay inside your network and under your access rules."],
  ["Where are you based, and do you work internationally?", "Our office is in Bahria Town Phase 7, Islamabad. We serve clients across Pakistan and deliver remotely for international clients in Europe, the United Kingdom and South Korea."],
  ["How much does a project cost?", "Cost depends on scope, complexity and timeline. After a first conversation about your goals, we send a clear, itemised proposal so you know what you are getting before work begins."],
  ["Do you provide support after launch?", "Yes. We offer maintenance, monitoring, security updates and feature development so your product stays secure, stable and current."],
];
