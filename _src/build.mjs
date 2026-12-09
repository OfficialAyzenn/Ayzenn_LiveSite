// Static site generator for ayzenntechnologies.com with zero dependencies.
// Usage:  node _src/build.mjs        (preview with: node _src/serve.mjs)
// Writes plain .html files to the project root, plus sitemap.xml. Pages are
// linked with clean URLs (/contact); GitHub Pages serves contact.html for them.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { HOME_FAQS, SERVICES, SOLUTIONS, SITE } from "./data.mjs";
import {
  page, icon, esc, href, abs, sectionHead, crumbs, checks, processSection, industriesSection, testimonialsSection,
  faqSection, ctaSection, mini, solutionVisual, serviceCard, ticker, proofLine, breadcrumbSchema, faqSchema, ORG_ID,
} from "./ui.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const VERSION = "20261209e";
const out = [];
const emit = (file, p) => {
  const html = page({ version: VERSION, ...p });
  if (/[–—]/.test(html)) throw new Error(`${file}: contains an en or em dash`);
  writeFileSync(join(ROOT, file), html);
  out.push({ file, path: p.path, noindex: p.noindex, priority: p.priority });
};

/* =================================================================== */
/* HOME                                                                */
/* =================================================================== */
const heroVisual = `
<div class="hero-visual" data-tilt aria-hidden="true">
  <div class="hero-visual__stage">
    <div class="glow-core"></div>
    <div class="orbit">
      <div class="orbit__ring"><svg viewBox="0 0 600 560"><ellipse cx="300" cy="280" rx="296" ry="118" transform="rotate(-16 300 280)" stroke="url(#lg-orbit)"/><circle cx="20" cy="330" r="5" fill="#ff6b7d"/></svg></div>
      <div class="orbit__ring orbit__ring--rev"><svg viewBox="0 0 600 560"><ellipse cx="300" cy="280" rx="262" ry="262" stroke="rgba(255,255,255,.07)" stroke-dasharray="2 9"/><circle cx="562" cy="280" r="3.5" fill="#a78bfa"/></svg></div>
    </div>
    <div class="ui-window">
      <div class="ui-window__bar"><i></i><i></i><i></i><span>ayzenn / ai control center</span></div>
      <div class="ui-window__body">
        <div class="ui-side"><b></b><b></b><b></b><b></b></div>
        <div class="ui-main">
          <div class="ui-row"><span class="ui-title">AI operations</span><span class="ui-chip">All systems live</span></div>
          <div class="ui-chart well">
            <svg viewBox="0 0 300 100" preserveAspectRatio="none">
              <path class="area" d="M0 82 C 30 74, 52 78, 76 62 S 122 34, 152 44 S 204 22, 228 28 S 272 8, 300 12 L300 100 L0 100 Z"/>
              <path class="line" vector-effect="non-scaling-stroke" d="M0 82 C 30 74, 52 78, 76 62 S 122 34, 152 44 S 204 22, 228 28 S 272 8, 300 12"/>
            </svg>
          </div>
          <div class="ui-tiles">
            <div class="ui-tile"><small>AI agents</small><div class="ui-bar"><i style="width:82%"></i></div></div>
            <div class="ui-tile"><small>Private LLM</small><div class="ui-bar"><i style="width:64%;animation-delay:.2s"></i></div></div>
            <div class="ui-tile"><small>Security scan</small><div class="ui-bar"><i style="width:92%;animation-delay:.4s"></i></div></div>
          </div>
        </div>
      </div>
    </div>
    <pre class="float-card float-card--code"><span class="c">// ship intelligent software</span>
<span class="k">const</span> app = <span class="k">await</span> <span class="f">ayzenn</span>.build({
  ai: <span class="s">'agentic'</span>,
  platforms: [<span class="s">'web'</span>, <span class="s">'ios'</span>, <span class="s">'android'</span>],
  security: <span class="s">'built in'</span>
});<span class="caret"></span></pre>
    <div class="float-card float-card--phone"><div class="phone-notch"></div><div class="phone-cards"><i></i><i></i><i></i></div><div class="phone-nav"><b></b><b></b><b></b></div></div>
    <div class="float-card float-card--badge"><span class="clay clay--teal">${icon("shield-check")}</span><span>Security checks passed<small>Deployed to production · just now</small></span></div>
  </div>
</div>`;

const explorer = () => `
<div class="explorer">
  <div class="explorer__tabs" role="tablist" aria-label="Our services" aria-orientation="vertical">
    ${SERVICES.map(
      (s, i) => `<button class="explorer__tab" role="tab" id="tab-${s.slug}" aria-controls="panel-${s.slug}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" type="button">
      <span class="clay ${s.clay}">${icon(s.icon)}</span>
      <span><strong>${s.name}</strong><small>${s.tabSub}</small></span>
      ${icon("arrow-right", "i-arrow")}
    </button>`
    ).join("")}
  </div>
  <div>
    ${SERVICES.map(
      (s, i) => `<div class="explorer__panel glass spot" role="tabpanel" id="panel-${s.slug}" aria-labelledby="tab-${s.slug}" tabindex="0"${i === 0 ? "" : " hidden"}>
      ${mini(s.mini)}
      <div>
        <h3>${s.name}</h3>
        <p>${s.short}</p>
        ${checks(s.deliverables.slice(0, 4), "checks--2")}
        <div class="explorer__foot">
          <a class="btn btn--ghost btn--sm" href="${href(s.slug)}">Explore ${s.name} ${icon("arrow-right", "i-sm i-move")}</a>
        </div>
      </div>
    </div>`
    ).join("")}
  </div>
</div>`;

const solutionsSection = () => `
<section class="section section--line" id="solutions" aria-labelledby="solutions-title">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <p class="eyebrow">AI in action</p>
        <h2 id="solutions-title">Solutions we build with AI</h2>
        <p>Proven patterns we adapt to your data, systems and rules. Each one can start as a focused pilot and scale across your organisation.</p>
      </div>
      <a class="btn btn--ghost" href="${href("contact")}">Discuss a solution ${icon("arrow-right", "i-sm i-move")}</a>
    </div>
    <div class="solutions">
      ${SOLUTIONS.map(
        (s, i) => `
      <article class="card solution" data-reveal style="--d:${i % 3}">
        <div class="solution__visual" aria-hidden="true">${solutionVisual(s.visual)}</div>
        <div class="solution__head"><span class="clay ${s.clay}">${icon(s.icon)}</span><h3>${s.title}</h3></div>
        <p>${s.text}</p>
        <div class="flag-row">${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
      </article>`
      ).join("")}
    </div>
  </div>
</section>`;

emit("index.html", {
  path: "",
  priority: "1.0",
  nav: "home",
  pageType: "WebPage",
  title: "Ayzenn Technologies | AI, Software & App Development Company",
  ogTitle: "Ayzenn Technologies: Intelligent software, engineered to scale",
  description:
    "AI first software company in Pakistan building AI agents, private LLMs, web platforms, iOS and Android apps and secure systems for clients worldwide.",
  schema: [faqSchema(HOME_FAQS)],
  body: `
<section class="hero" aria-labelledby="hero-title">
  <div class="container hero__grid">
    <div>
      <p class="pill" data-reveal><span class="pill__dot">AI</span> AI first software company · Islamabad, Pakistan</p>
      <h1 id="hero-title" data-reveal style="--d:1">Intelligent software, <span class="text-grad">engineered to scale.</span></h1>
      <p class="lead" data-reveal style="--d:2">Ayzenn Technologies builds AI agents, private LLMs, web platforms, iOS and Android apps and secure enterprise systems for businesses and government organisations in Pakistan and around the world.</p>
      <div class="hero__actions" data-reveal style="--d:3">
        <a class="btn btn--primary" href="${href("contact")}">Start your project ${icon("arrow-right", "i-move")}</a>
        <a class="btn btn--ghost" href="${href("services")}">${icon("layers", "i-sm")} Explore services</a>
      </div>
      <div class="hero__proof" data-reveal style="--d:4">${proofLine()}</div>
    </div>
    ${heroVisual}
  </div>
</section>

${ticker()}

<section class="section section--line" id="services" aria-labelledby="services-title">
  <div class="container">
    <div class="section-head section-head--split" data-reveal>
      <div>
        <p class="eyebrow">What we build</p>
        <h2 id="services-title">AI first services for every stage of your business</h2>
        <p>Seven capabilities, one accountable team. Pick a service to preview what we deliver.</p>
      </div>
      <a class="link-arrow" href="${href("services")}">View all services ${icon("arrow-right", "i-sm")}</a>
    </div>
    <div data-reveal style="--d:1">${explorer()}</div>
  </div>
</section>

${solutionsSection()}

<section class="section section--line" aria-labelledby="why-title">
  <div class="container">
    ${sectionHead({
      eyebrow: "Why Ayzenn",
      title: "A technology partner, not just a development vendor",
      id: "why-title",
      text: "We combine AI expertise, solid engineering and security, and we stay accountable for the outcome, not just the code.",
    })}
    <div class="bento">
      <article class="card card--feature span-4" data-reveal>
        <span class="clay">${icon("layers")}</span>
        <h3>One team from idea to secure launch</h3>
        <p>Strategy, design, engineering, AI, security testing and deployment under one roof. Nothing gets lost between vendors, and you always have a single point of accountability.</p>
        <div class="flag-row"><span class="tag">AI &amp; ML</span><span class="tag">Agentic AI</span><span class="tag">Full stack</span><span class="tag">iOS &amp; Android</span><span class="tag">Cybersecurity</span><span class="tag">DevOps</span></div>
      </article>
      <article class="card span-2" data-reveal style="--d:1">
        <span class="clay clay--pink">${icon("sparkles")}</span>
        <h3>AI native thinking</h3>
        <p>We look for where AI genuinely removes manual work, then measure it against real results.</p>
      </article>
      <article class="card span-2" data-reveal>
        <span class="clay clay--indigo">${icon("lock")}</span>
        <h3>Your data stays yours</h3>
        <p>Private models, on premise options and strict access control for sensitive information.</p>
      </article>
      <article class="card span-2" data-reveal style="--d:1">
        <span class="clay clay--red">${icon("shield-check")}</span>
        <h3>Secure by design</h3>
        <p>Security testing, role based access and careful data handling from the first sprint.</p>
      </article>
      <article class="card span-2" data-reveal style="--d:2">
        <span class="clay clay--amber">${icon("landmark")}</span>
        <h3>Ready for public sector work</h3>
        <p>Tender documentation, compliance and on premise deployment for government projects.</p>
      </article>
      <article class="card span-3" data-reveal>
        <span class="clay clay--sky">${icon("globe")}</span>
        <h3>Local presence, global delivery</h3>
        <p>Based in Islamabad and delivering for clients across Pakistan and internationally.</p>
        <div class="flag-row"><span class="tag">Pakistan</span><span class="tag">Europe</span><span class="tag">United Kingdom</span><span class="tag">South Korea</span></div>
      </article>
      <article class="card span-3" data-reveal style="--d:1">
        <span class="clay clay--teal">${icon("refresh")}</span>
        <h3>Partnership beyond launch</h3>
        <p>We monitor, secure and improve what we ship, so your product keeps pace with your users and your business.</p>
      </article>
    </div>
  </div>
</section>

${processSection()}
${industriesSection()}
${testimonialsSection()}
${faqSection(HOME_FAQS, { text: "Quick answers about working with Ayzenn. Can't find what you need? Get in touch." })}
${ctaSection()}
`,
});

/* =================================================================== */
/* SERVICES HUB                                                        */
/* =================================================================== */
const SERVICES_FAQS = [
  ["Which service is right for my project?", "If you are unsure, start with a conversation. We will learn what you want to achieve and recommend the right mix. Many projects combine several services, such as a web platform with a mobile app, AI features and a security review."],
  ["Do you work with startups as well as large organisations?", "Yes. We help founders shape and launch an MVP, and we help enterprises and government departments modernise systems, adopt AI safely and secure what they run."],
  ["Can you take over or improve an existing project?", "Yes. We start with a technical and security review of the existing code and infrastructure, then recommend whether to improve, extend or rebuild specific parts."],
  ["How do you price projects?", "Pricing depends on scope and engagement model. We send a clear proposal with milestones after understanding your requirements, so costs are agreed before work starts."],
];
emit("services.html", {
  path: "services",
  priority: "0.9",
  nav: "services",
  title: "AI, Software & Cybersecurity Services | Ayzenn Technologies",
  description:
    "Ayzenn services: AI solutions and integration, agentic AI, private LLMs, web platforms and SaaS, iOS and Android apps, cybersecurity and enterprise systems.",
  schema: [
    breadcrumbSchema([["Home", ""], ["Services", "services"]]),
    {
      "@type": "ItemList",
      name: "Ayzenn Technologies services",
      itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, url: abs(s.slug) })),
    },
    faqSchema(SERVICES_FAQS),
  ],
  body: `
<section class="page-hero" aria-labelledby="page-title">
  <div class="container">
    ${crumbs([["Home", ""], ["Services"]])}
    <div class="page-hero__grid" style="margin-top:28px">
      <div>
        <p class="eyebrow" data-reveal>Our services</p>
        <h1 id="page-title" data-reveal style="--d:1">AI first software services built for real outcomes</h1>
        <p class="lead" data-reveal style="--d:2">From AI agents and private LLMs to the platforms, apps and secure systems that run your organisation, we cover the full lifecycle: strategy, design, engineering, security, launch and long term support.</p>
      </div>
      <div class="facts-card glass" data-reveal style="--d:3">
        <span class="clay">${icon("clipboard-check")}</span>
        <h2>Every engagement includes</h2>
        ${checks(["A dedicated point of contact", "Transparent milestones and demos", "Security and quality checks before release", "Documentation and handover", "Post launch support options"])}
      </div>
    </div>
  </div>
</section>

<section class="section section--tight" aria-labelledby="all-services">
  <div class="container">
    <h2 id="all-services" class="sr-only">All services</h2>
    <div class="grid grid-3">${SERVICES.map((s, i) => serviceCard(s, i)).join("")}
      <a class="card card--lift card--feature card--cta" href="${href("contact")}" data-reveal style="--d:1">
        <span class="clay clay--indigo">${icon("message-circle")}</span>
        <h3>Something else in mind?</h3>
        <p>If your idea does not fit neatly into a category, tell us about it. Many of our best projects combine several services.</p>
        <span class="link-arrow">Talk to our team ${icon("arrow-right", "i-sm")}</span>
      </a>
    </div>
  </div>
</section>

${ticker({ line: true })}

<section class="section section--line" aria-labelledby="engage-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Ways to work together", title: "Flexible engagement models", id: "engage-title", text: "Choose the model that fits your stage, budget and internal capabilities. We will help you decide." })}
    <div class="grid grid-3">
      <article class="card" data-reveal><span class="clay">${icon("target")}</span><h3>Project based delivery</h3><p>A defined scope, timeline and budget for a new product, platform or system, delivered milestone by milestone.</p>${checks(["Fixed scope and milestones", "Ideal for MVPs, pilots and tenders"])}</article>
      <article class="card" data-reveal style="--d:1"><span class="clay clay--pink">${icon("users")}</span><h3>Dedicated team</h3><p>An extension of your team: engineers, AI specialists, designers and security experts working on your roadmap.</p>${checks(["Flexible, ongoing capacity", "Ideal for evolving products"])}</article>
      <article class="card" data-reveal style="--d:2"><span class="clay clay--teal">${icon("refresh")}</span><h3>Support &amp; enhancement</h3><p>Maintenance, monitoring, security updates and new features for software that is already live.</p>${checks(["Updates, fixes and patches", "Continuous improvement"])}</article>
    </div>
  </div>
</section>

${processSection()}
${industriesSection()}
${faqSection(SERVICES_FAQS)}
${ctaSection({ title: "Let's find the right solution for your organisation" })}
`,
});

/* =================================================================== */
/* SERVICE DETAIL PAGES                                                */
/* =================================================================== */
SERVICES.forEach((s) => {
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  emit(`${s.slug}.html`, {
    path: s.slug,
    priority: "0.8",
    nav: "services",
    title: s.title,
    description: s.metaDesc,
    pageType: "WebPage",
    schema: [
      breadcrumbSchema([["Home", ""], ["Services", "services"], [s.name, s.slug]]),
      {
        "@type": "Service",
        "@id": `${abs(s.slug)}#service`,
        name: s.name,
        serviceType: s.name,
        description: s.metaDesc,
        provider: { "@id": ORG_ID },
        areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide"],
        url: abs(s.slug),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${s.name} capabilities`,
          itemListElement: s.capabilities.map(([, name, text]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description: text } })),
        },
      },
      faqSchema(s.faqs),
    ],
    body: `
<section class="page-hero" aria-labelledby="page-title">
  <div class="container">
    ${crumbs([["Home", ""], ["Services", "services"], [s.name]])}
    <div class="page-hero__grid" style="margin-top:28px">
      <div>
        <p class="eyebrow" data-reveal>${s.eyebrow}</p>
        <h1 id="page-title" data-reveal style="--d:1">${s.h1}</h1>
        <p class="lead" data-reveal style="--d:2">${s.lead}</p>
        <div class="hero__actions" data-reveal style="--d:3">
          <a class="btn btn--primary" href="${href("contact")}">Discuss your project ${icon("arrow-right", "i-move")}</a>
          <a class="btn btn--ghost" href="#cap-title">${icon("layers", "i-sm")} See capabilities</a>
        </div>
      </div>
      <div class="facts-card glass" data-reveal style="--d:3">
        <span class="clay ${s.clay}">${icon(s.icon)}</span>
        <h2>What you get</h2>
        ${checks(s.deliverables)}
      </div>
    </div>
  </div>
</section>

<section class="section section--tight section--line" aria-labelledby="cap-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Capabilities", title: "What we can build for you", id: "cap-title" })}
    <div class="grid grid-3">
      ${s.capabilities
        .map(
          ([ic, name, text], i) => `<article class="card" data-reveal style="--d:${i % 3}"><span class="clay ${s.clay}">${icon(ic)}</span><h3>${name}</h3><p>${text}</p></article>`
        )
        .join("")}
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="fit-title">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Where it fits</p>
      <h2 id="fit-title">Built for organisations like yours</h2>
      <p class="lead">Whether you are launching something new or modernising how your organisation works, we tailor the solution to your users, data and goals.</p>
      <div style="margin-top:28px">${checks(s.useCases, "checks--2")}</div>
    </div>
    <div class="glass spot" style="padding:clamp(20px,3vw,28px);border-radius:var(--r-xl);--d:1" data-reveal aria-hidden="true">${mini(s.mini)}</div>
  </div>
</section>

<section class="section section--tight section--line" aria-labelledby="stack-title">
  <div class="container">
    <div class="stack-panel" data-reveal>
      <div>
        <p class="eyebrow">Technology</p>
        <h2 id="stack-title">Tools and platforms we work with</h2>
        <p>We choose proven technology for each project based on your requirements, existing systems and long term costs.</p>
      </div>
      <ul class="stack" role="list">${s.stack.map((t) => `<li>${icon("check", "i-sm")}${esc(t)}</li>`).join("")}</ul>
    </div>
  </div>
</section>

${processSection({ title: `How we deliver ${s.name}` })}

${faqSection(s.faqs, { title: `${s.name}: frequently asked questions` })}

<section class="section section--tight" aria-labelledby="more-title">
  <div class="container">
    <h2 id="more-title" class="eyebrow" style="font-size:var(--fs-xs)">Explore more services</h2>
    <ul class="filters" role="list">
      ${others.map((o) => `<li><a class="filter" href="${href(o.slug)}">${icon(o.icon, "i-sm")} ${o.name}</a></li>`).join("")}
    </ul>
  </div>
</section>

${ctaSection({ title: `Ready to talk about ${s.name}?` })}
`,
  });
});

/* =================================================================== */
/* ABOUT                                                               */
/* =================================================================== */
emit("about.html", {
  path: "about",
  priority: "0.8",
  nav: "about",
  pageType: "AboutPage",
  title: "About Ayzenn Technologies | AI & Software Company in Pakistan",
  description:
    "Ayzenn Technologies is an Islamabad based AI first software company of engineers, AI specialists, designers and security experts serving clients worldwide.",
  schema: [breadcrumbSchema([["Home", ""], ["About", "about"]])],
  body: `
<section class="page-hero" aria-labelledby="page-title">
  <div class="container">
    ${crumbs([["Home", ""], ["About"]])}
    <p class="eyebrow" data-reveal style="margin-top:28px">About Ayzenn</p>
    <h1 id="page-title" data-reveal style="--d:1">We build the intelligent software behind <span class="text-grad">ambitious organisations.</span></h1>
    <p class="lead" data-reveal style="--d:2">Ayzenn Technologies is an AI first software company based in Islamabad, Pakistan. We help enterprises, government departments and founders turn ideas into secure, well designed software, and keep it improving long after launch.</p>
  </div>
</section>

<section class="section section--tight" aria-label="At a glance" style="padding-top:0">
  <div class="container">
    <div class="stat-strip" data-reveal>
      <div><span class="clay">${icon("sparkles")}</span><strong>AI first</strong><span>Agents, private LLMs and AI integrations at the core of what we build</span></div>
      <div><span class="clay clay--sky">${icon("globe")}</span><strong>Global clients</strong><span>Delivering for clients in Pakistan, Europe, the UK and South Korea</span></div>
      <div><span class="clay clay--red">${icon("shield-check")}</span><strong>Security built in</strong><span>Testing and secure development in every engagement</span></div>
      <div><span class="clay clay--teal">${icon("users")}</span><strong>One team</strong><span>Engineering, AI, security, design and delivery together</span></div>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="story-title">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Who we are</p>
      <h2 id="story-title">Engineers, AI specialists and security experts in one team</h2>
      <p class="lead">Our team brings together full stack and mobile engineers, data scientists and AI engineers, security specialists, designers and project managers. Working side by side means ideas move quickly from whiteboard to working, secure software.</p>
      <p class="lead">We have built AI systems that analyse customer calls and simplify medical information, online marketplaces, social and booking apps, and the business systems that keep organisations running.</p>
    </div>
    <div class="grid" style="gap:16px">
      <article class="card" data-reveal style="--d:1"><span class="clay">${icon("target")}</span><h3>Our mission</h3><p>To make well engineered, intelligent and secure software accessible to organisations of every size, so they can work smarter, serve people better and grow with confidence.</p></article>
      <article class="card" data-reveal style="--d:2"><span class="clay clay--red">${icon("compass")}</span><h3>Our approach</h3><p>Understand the problem first, design around real users, build in small verifiable steps, secure every release and stay accountable after launch.</p></article>
    </div>
  </div>
</section>

${ticker({ line: true })}

<section class="section section--line" aria-labelledby="values-title">
  <div class="container">
    ${sectionHead({ eyebrow: "What we value", title: "Principles that shape every project", id: "values-title" })}
    <div class="grid grid-3">
      <article class="card" data-reveal><span class="clay clay--indigo">${icon("eye")}</span><h3>Clarity</h3><p>Plain language, honest estimates and visible progress. You always know where your project stands.</p></article>
      <article class="card" data-reveal style="--d:1"><span class="clay clay--teal">${icon("shield-check")}</span><h3>Quality and security</h3><p>Clean, maintainable code, careful testing and secure practices. Software built to last, not just to launch.</p></article>
      <article class="card" data-reveal style="--d:2"><span class="clay clay--pink">${icon("users")}</span><h3>Partnership</h3><p>We treat your goals as our own and work as an extension of your team from the first workshop onwards.</p></article>
      <article class="card" data-reveal><span class="clay clay--amber">${icon("zap")}</span><h3>Pragmatic innovation</h3><p>We use AI and modern technology where it creates real value, never as decoration.</p></article>
      <article class="card" data-reveal style="--d:1"><span class="clay clay--sky">${icon("heart-pulse")}</span><h3>Real world impact</h3><p>From patients understanding prescriptions to teams saving hours every week, we care about the people who use what we build.</p></article>
      <article class="card" data-reveal style="--d:2"><span class="clay clay--red">${icon("refresh")}</span><h3>Continuous improvement</h3><p>Every release is a chance to learn. We measure, listen and keep making products better.</p></article>
    </div>
  </div>
</section>

<section class="section section--line" aria-labelledby="what-title">
  <div class="container">
    ${sectionHead({ eyebrow: "What we do", title: "Seven ways we help organisations grow", id: "what-title" })}
    <div class="grid grid-3">${SERVICES.map((s, i) => serviceCard(s, i)).join("")}</div>
  </div>
</section>

<section class="section section--line" aria-labelledby="where-title">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Where we are</p>
      <h2 id="where-title">Based in Islamabad. Working worldwide.</h2>
      <p class="lead">Our office is in Bahria Town Phase 7, Islamabad. We work face to face with local clients and collaborate remotely with clients and partners abroad.</p>
      <div class="hero__actions"><a class="btn btn--primary" href="${href("contact")}">Visit or contact us ${icon("arrow-right", "i-move")}</a><a class="btn btn--ghost" href="${SITE.mapsUrl}" target="_blank" rel="noopener">${icon("map-pin", "i-sm")} Open in Google Maps</a></div>
    </div>
    <div class="glass spot" style="padding:12px;border-radius:var(--r-xl);--d:1" data-reveal>
      <div class="info-list">
        <a class="info-item" href="${SITE.mapsUrl}" target="_blank" rel="noopener"><span class="clay clay--red">${icon("map-pin")}</span><div><small>Office</small><strong>${SITE.address.line1}<br>${SITE.address.line2}<br>${SITE.address.city}, ${SITE.address.country}</strong></div></a>
        <a class="info-item" href="mailto:${SITE.email}"><span class="clay">${icon("mail")}</span><div><small>Email</small><strong>${SITE.email}</strong></div></a>
        <a class="info-item" href="${SITE.phone.href}"><span class="clay clay--teal">${icon("phone")}</span><div><small>Phone</small><strong>${SITE.phone.label}</strong></div></a>
        <div class="info-item"><span class="clay clay--sky">${icon("globe")}</span><div><small>Clients across</small><strong>Pakistan · Europe · United Kingdom · South Korea</strong></div></div>
      </div>
    </div>
  </div>
</section>

${testimonialsSection()}
${ctaSection({ title: "Let's build something meaningful together" })}
`,
});

/* =================================================================== */
/* CONTACT                                                             */
/* =================================================================== */
const CONTACT_FAQS = [
  ["What should I include in my message?", "A short description of what you want to build or improve, who it is for, any deadlines and links to existing products or examples you like. Do not worry if it is rough. We will help you shape it."],
  ["What happens after I get in touch?", "We review your message and reply by email to arrange a call. After that call we prepare a recommended approach and a clear proposal with scope, milestones and cost."],
  ["Can we sign an NDA before sharing details?", "Yes. If your idea is confidential, let us know and we can sign a non disclosure agreement before you share details."],
  ["Can I visit your office?", "Yes. Our office is in Bahria Town Phase 7, Islamabad. Please contact us first so we can arrange a convenient time."],
];
const field = ({ id, label, type = "text", req = false, hint, auto, textarea = false, placeholder = "" }) => `
<div class="field">
  <label for="${id}">${label}${req ? '<span class="req" aria-hidden="true">*</span>' : '<span class="opt">(optional)</span>'}</label>
  ${
    textarea
      ? `<textarea class="input" id="${id}" name="${id}"${req ? " required" : ""} aria-describedby="${id}-err${hint ? ` ${id}-hint` : ""}" placeholder="${placeholder}"></textarea>`
      : `<input class="input" id="${id}" name="${id}" type="${type}"${auto ? ` autocomplete="${auto}"` : ""}${req ? " required" : ""} aria-describedby="${id}-err${hint ? ` ${id}-hint` : ""}" placeholder="${placeholder}">`
  }
  ${hint ? `<p class="field__hint" id="${id}-hint">${hint}</p>` : ""}
  <p class="field__error" id="${id}-err">${icon("alert", "i-sm")}<span></span></p>
</div>`;

const NEXT_STEPS = [
  ["mail", "We review your enquiry", "Our team reads your message and replies by email, usually within one business day."],
  ["calendar-check", "We schedule a discovery call", "A short call to understand your goals, users, data and timeline."],
  ["file-text", "You receive a clear proposal", "Recommended approach, scope, milestones and cost, with no obligation."],
  ["rocket", "We start building", "Kick off, a shared plan and regular demos from the first sprint."],
];

emit("contact.html", {
  path: "contact",
  priority: "0.9",
  nav: "contact",
  pageType: "ContactPage",
  title: "Contact Ayzenn Technologies | Start Your AI or Software Project",
  description:
    "Contact Ayzenn Technologies in Islamabad, Pakistan about AI, web, mobile, cybersecurity or enterprise software projects. Email us or call +92 342 5632635.",
  schema: [breadcrumbSchema([["Home", ""], ["Contact", "contact"]]), faqSchema(CONTACT_FAQS)],
  body: `
<section class="page-hero" aria-labelledby="page-title" style="padding-bottom:40px">
  <div class="container">
    ${crumbs([["Home", ""], ["Contact"]])}
    <p class="eyebrow" data-reveal style="margin-top:28px">Contact us</p>
    <h1 id="page-title" data-reveal style="--d:1">Let's talk about <span class="text-grad">what you're building.</span></h1>
    <p class="lead" data-reveal style="--d:2">Tell us about your idea, product or challenge. We will reply by email to set up a conversation and recommend the best way forward.</p>
  </div>
</section>

<section class="section section--tight" style="padding-top:0" aria-label="Contact form and details">
  <div class="container contact-grid">
    <div class="form-card glass" data-reveal>
      <form class="form" id="contact-form" novalidate>
        <div class="form-alert form-alert--error" id="form-errors" tabindex="-1" role="alert">
          ${icon("alert")}<div><strong>Please fix the following:</strong><ul></ul></div>
        </div>
        <div class="form-alert form-alert--error" id="form-failure" tabindex="-1" role="alert">
          ${icon("alert")}<div><strong>Your message couldn't be sent.</strong> <span data-failure-detail>Please try again, or send it from your email app. We have filled it in for you.</span><div style="margin-top:12px"><a class="btn btn--ghost btn--sm" id="form-mailto" href="mailto:${SITE.email}">${icon("mail", "i-sm")} Email your message instead</a></div></div>
        </div>
        <div class="form__row">
          ${field({ id: "name", label: "Full name", req: true, auto: "name", placeholder: "Your name" })}
          ${field({ id: "email", label: "Work email", type: "email", req: true, auto: "email", placeholder: "name@company.com" })}
        </div>
        <div class="form__row">
          ${field({ id: "phone", label: "Phone", type: "tel", auto: "tel", placeholder: "+92 300 0000000" })}
          ${field({ id: "company", label: "Company or organisation", auto: "organization", placeholder: "Company name" })}
        </div>
        <div class="field">
          <label for="service">What can we help with?<span class="opt">(optional)</span></label>
          <select class="input" id="service" name="service">
            <option value="">Select a service</option>
            ${SERVICES.map((s) => `<option value="${esc(s.name)}">${s.name}</option>`).join("")}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        ${field({ id: "subject", label: "Subject", req: true, placeholder: "e.g. Private AI assistant for our department" })}
        ${field({ id: "message", label: "Project details", req: true, textarea: true, hint: "Goals, users, timeline and anything else that helps us understand your project.", placeholder: "Tell us what you want to build or improve" })}
        <input type="checkbox" name="botcheck" class="sr-only" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px">
          <p class="form-note">${icon("lock", "i-sm")} We only use your details to respond to your enquiry. <a href="${href("privacy-policy")}" style="text-decoration:underline">Privacy policy</a></p>
          <button class="btn btn--primary" type="submit"><span class="spinner" aria-hidden="true"></span><span class="btn__label">Send message</span> ${icon("send", "i-sm i-move")}</button>
        </div>
      </form>
      <div class="form-success" id="form-success" role="status" aria-live="polite">
        <span class="clay">${icon("check")}</span>
        <h2>Thank you. Your message is on its way.</h2>
        <p>We have received your enquiry and will reply by email soon. In the meantime, feel free to explore our services.</p>
        <div class="hero__actions" style="justify-content:center;margin-top:8px">
          <a class="btn btn--ghost btn--sm" href="${href("services")}">${icon("layers", "i-sm")} Explore services</a>
          <button class="btn btn--ghost btn--sm" type="button" data-form-again>${icon("refresh", "i-sm")} Send another message</button>
        </div>
      </div>
    </div>

    <aside class="grid" style="gap:16px;align-content:start" aria-label="Contact details">
      <div class="glass" style="padding:12px;border-radius:var(--r-xl);--d:1" data-reveal>
        <div class="info-list">
          <a class="info-item" href="mailto:${SITE.email}"><span class="clay">${icon("mail")}</span><div><small>Email</small><strong>${SITE.email}</strong></div>${icon("arrow-up-right", "info-item__go")}</a>
          <a class="info-item" href="${SITE.phone.href}"><span class="clay clay--teal">${icon("phone")}</span><div><small>Phone</small><strong>${SITE.phone.label}</strong></div>${icon("arrow-up-right", "info-item__go")}</a>
          <a class="info-item" href="${SITE.social.linkedin}" target="_blank" rel="noopener"><span class="clay clay--sky">${icon("linkedin")}</span><div><small>LinkedIn</small><strong>Ayzenn Technologies</strong></div>${icon("arrow-up-right", "info-item__go")}</a>
          <a class="info-item" href="${SITE.mapsUrl}" target="_blank" rel="noopener"><span class="clay clay--red">${icon("map-pin")}</span><div><small>Office · opens Google Maps</small><strong>${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}</strong></div>${icon("arrow-up-right", "info-item__go")}</a>
        </div>
      </div>
      <div class="card" data-reveal style="--d:2">
        <h2 class="card-title">${icon("clock", "i-sm")} What happens next</h2>
        <ol class="timeline" role="list">
          ${NEXT_STEPS.map(([ic, t, d]) => `<li><span class="timeline__dot">${icon(ic)}</span><div><strong>${t}</strong><span>${d}</span></div></li>`).join("")}
        </ol>
      </div>
      <div class="card" data-reveal style="--d:3">
        <h2 class="card-title">${icon("users", "i-sm")} Follow Ayzenn</h2>
        <p>Company news, AI insights and updates.</p>
        <div class="follow">
          <a class="btn btn--ghost btn--sm" href="${SITE.social.linkedin}" target="_blank" rel="noopener">${icon("linkedin", "i-sm")} Follow on LinkedIn</a>
          <a class="btn btn--ghost btn--sm" href="mailto:${SITE.email}">${icon("mail", "i-sm")} Email us</a>
        </div>
      </div>
    </aside>
  </div>
</section>

${faqSection(CONTACT_FAQS, { title: "Before you get in touch" })}
`,
});

/* =================================================================== */
/* PRIVACY POLICY                                                      */
/* =================================================================== */
emit("privacy-policy.html", {
  path: "privacy-policy",
  priority: "0.3",
  nav: "",
  title: "Privacy Policy | Ayzenn Technologies",
  description: "How Ayzenn Technologies collects, uses and protects information submitted through ayzenntechnologies.com.",
  schema: [breadcrumbSchema([["Home", ""], ["Privacy policy", "privacy-policy"]])],
  body: `
<section class="page-hero" aria-labelledby="page-title" style="padding-bottom:24px">
  <div class="container">
    ${crumbs([["Home", ""], ["Privacy policy"]])}
    <h1 id="page-title" style="margin-top:28px">Privacy policy</h1>
    <p class="muted">Last updated: 9 December 2026</p>
  </div>
</section>
<section class="section section--tight" style="padding-top:0">
  <div class="container prose">
    <p>This policy explains how ${SITE.name} ("Ayzenn", "we", "us") handles information collected through this website, ayzenntechnologies.com.</p>
    <h2>Information we collect</h2>
    <ul>
      <li><strong>Contact form:</strong> your name, email address and message and, if you choose to provide them, your phone number, company name and the service you are interested in.</li>
      <li><strong>Email updates:</strong> your email address, if you subscribe to updates.</li>
      <li><strong>Technical data:</strong> standard information sent by your browser, such as IP address and browser type, which may be processed by our hosting, form and font providers when you use the site.</li>
    </ul>
    <h2>How we use your information</h2>
    <p>We use the information you submit only to respond to your enquiry, discuss potential projects with you and, if you subscribed, send occasional updates from Ayzenn. We do not sell your personal information.</p>
    <h2>Third party services</h2>
    <p>Contact and subscription forms are delivered to our inbox through Web3Forms (web3forms.com). This website loads fonts from Google Fonts and links to external websites such as LinkedIn and Google Maps, which have their own privacy policies.</p>
    <h2>Data retention</h2>
    <p>We keep enquiry emails for as long as needed to respond and to maintain a record of our business communications. You can ask us to delete your information at any time.</p>
    <h2>Your choices</h2>
    <p>You can unsubscribe from updates or request access to, correction of or deletion of your personal information by emailing <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
    <h2>Contact</h2>
    <p>${SITE.name}, ${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}, ${SITE.address.country}. Email: <a href="mailto:${SITE.email}">${SITE.email}</a>. Phone: <a href="${SITE.phone.href}">${SITE.phone.label}</a>.</p>
  </div>
</section>
`,
});

/* =================================================================== */
/* 404                                                                 */
/* =================================================================== */
emit("404.html", {
  path: "404",
  noindex: true,
  rootAssets: true,
  nav: "",
  title: "Page Not Found | Ayzenn Technologies",
  description: "The page you were looking for could not be found.",
  body: `
<section class="page-hero" aria-labelledby="page-title" style="min-height:70vh;display:grid;align-items:center">
  <div class="container" style="text-align:center">
    <p class="big-word text-grad" style="font-size:clamp(5rem,14vw,10rem)">404</p>
    <h1 id="page-title" style="margin:16px auto 20px">This page has moved, or never existed.</h1>
    <p class="lead" style="margin-inline:auto">The link may be outdated. Try one of these instead:</p>
    <div class="hero__actions" style="justify-content:center">
      <a class="btn btn--primary" href="/">${icon("arrow-left", "i-sm")} Back to home</a>
      <a class="btn btn--ghost" href="${href("services")}">${icon("layers", "i-sm")} Our services</a>
      <a class="btn btn--ghost" href="${href("contact")}">${icon("send", "i-sm")} Contact us</a>
    </div>
  </div>
</section>
`,
});

/* =================================================================== */
/* Legacy URLs → redirect stubs (keep old links and bookmarks working) */
/* =================================================================== */
const redirect = (file, to, label) =>
  writeFileSync(
    join(ROOT, file),
    `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Redirecting to ${label}</title>
<meta name="robots" content="noindex, follow">
<link rel="canonical" href="${abs(to)}">
<meta http-equiv="refresh" content="0; url=${href(to)}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace(${JSON.stringify(href(to))} + location.hash)</script>
<style>body{background:#07070c;color:#f4f3f8;font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0}a{color:#c4b5fd}</style>
</head>
<body><p>This page has moved. <a href="${href(to)}">Continue to ${label}</a>.</p></body>
</html>
`
  );
redirect("service.html", "services", "Ayzenn Technologies services");
redirect("project.html", "", "Ayzenn Technologies");
redirect("team.html", "about", "About Ayzenn Technologies");

/* =================================================================== */
/* sitemap.xml                                                         */
/* =================================================================== */
const urls = out
  .filter((o) => !o.noindex)
  .map(
    (o) => `  <url>
    <loc>${abs(o.path)}</loc>
    <lastmod>${SITE.updated}</lastmod>
    <priority>${o.priority || "0.5"}</priority>
  </url>`
  )
  .join("\n");
writeFileSync(
  join(ROOT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);

console.log(`Built ${out.length} pages + 3 redirects + sitemap.xml`);
out.forEach((o) => console.log("  ", o.file, "→", href(o.path)));
