// Layout and reusable components. Pure functions that return HTML strings.
import { readFileSync } from "node:fs";
import { SITE, SERVICES, PROCESS, INDUSTRIES, TESTIMONIALS, CLIENTS } from "./data.mjs";

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Icons reference symbols that are inlined into each page (see `page`), so they
// render everywhere, including when a file is opened straight from disk.
export const icon = (name, cls = "") =>
  `<svg class="i${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

const SPRITE = (() => {
  const src = readFileSync(new URL("../img/icons.svg", import.meta.url), "utf8");
  const map = new Map();
  for (const m of src.matchAll(/<symbol id="([a-z0-9-]+)"([^>]*)>([\s\S]*?)<\/symbol>/g)) map.set(m[1], [m[2], m[3]]);
  return map;
})();

// Clean, extension free URLs: "/", "/services", "/contact" ...
export const href = (slug = "") => (slug ? `/${slug}` : "/");
export const abs = (slug = "") => (slug ? `${SITE.url}/${slug}` : `${SITE.url}/`);

const FONTS =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap";

const jsonLd = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

export const ORG_ID = `${SITE.url}/#organization`;

export const orgSchema = () => ({
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: "Ayzenn",
  url: `${SITE.url}/`,
  logo: { "@type": "ImageObject", url: `${SITE.url}/img/brand/icon-512.png`, width: 512, height: 512 },
  image: `${SITE.url}/img/brand/og-image.jpg`,
  description:
    "AI first software company in Islamabad, Pakistan building AI solutions, AI agents, private LLMs, web platforms, iOS and Android apps, cybersecurity and enterprise systems.",
  email: SITE.email,
  telephone: SITE.phone.intl,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE.address.line1}, ${SITE.address.line2}`,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.countryCode,
  },
  areaServed: [{ "@type": "Country", name: "Pakistan" }, "Worldwide"],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: SITE.phone.intl,
      email: SITE.email,
      areaServed: "Worldwide",
      availableLanguage: ["English", "Urdu"],
    },
  ],
  knowsAbout: [
    "Artificial intelligence",
    "Generative AI",
    "Agentic AI",
    "Large language models",
    "Computer vision",
    "Machine learning",
    "Web application development",
    "SaaS development",
    "iOS app development",
    "Android app development",
    "Cybersecurity",
    "Penetration testing",
    "Payment gateway integration",
    "Enterprise software",
    "E-government systems",
  ],
  sameAs: [SITE.social.linkedin],
});

export const breadcrumbSchema = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, slug], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(slug) })),
});

export const faqSchema = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

/* ------------------------------------------------------------------ */
/* Head                                                                */
/* ------------------------------------------------------------------ */
const head = (p) => {
  const canonical = abs(p.path);
  const graph = [
    orgSchema(),
    { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: "en", publisher: { "@id": ORG_ID } },
    ...(p.schema || []),
  ];
  if (!p.noindex) {
    graph.push({
      "@type": p.pageType || "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: p.title,
      description: p.description,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": ORG_ID },
    });
  }
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">\n<link rel="canonical" href="' + canonical + '">'}
${p.base ? `<base href="${p.base}">` : ""}
<meta name="theme-color" content="#07070c">
<meta name="color-scheme" content="dark">
<meta name="author" content="${SITE.name}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/img/brand/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Ayzenn Technologies: AI first software, engineered to scale">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(p.ogTitle || p.title)}">
<meta name="twitter:description" content="${esc(p.description)}">
<meta name="twitter:image" content="${SITE.url}/img/brand/og-image.jpg">
<link rel="icon" href="favicon.ico" sizes="48x48">
<link rel="icon" href="img/brand/icon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="img/brand/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>
<link rel="stylesheet" href="css/site.css?v=${p.version}">
<script>document.documentElement.classList.add("js");(function(l){if(l.protocol.indexOf("http")===0&&/\\.html$/.test(l.pathname))history.replaceState(null,"",l.pathname.replace(/(index)?\\.html$/,"")+l.search+l.hash)})(location)</script>
<script src="js/site.js?v=${p.version}" defer></script>
${jsonLd({ "@context": "https://schema.org", "@graph": graph })}
</head>`;
};

/* ------------------------------------------------------------------ */
/* Header, drawer, footer                                              */
/* ------------------------------------------------------------------ */
const NAV = [
  ["solutions", "/#solutions", "Solutions"],
  ["about", href("about"), "About"],
  ["contact", href("contact"), "Contact"],
];

const header = (current) => `
<a class="skip-link" href="#main">Skip to main content</a>
<div class="ambient" aria-hidden="true"></div>
<header class="site-header">
  <div class="container">
    <div class="nav-shell">
      <a class="brand" href="/" aria-label="Ayzenn Technologies home">
        <img src="img/brand/logo.webp" width="320" height="101" alt="Ayzenn Technologies">
      </a>
      <nav class="nav" aria-label="Primary">
        <div class="nav__item">
          <button class="nav__trigger${current === "services" ? " is-current" : ""}" type="button" aria-expanded="false" aria-controls="mega-services" data-mega>
            Services ${icon("chevron-down")}
          </button>
          <div class="mega" id="mega-services">
            ${SERVICES.map(
              (s) => `<a class="mega__link" href="${href(s.slug)}">
              <span class="clay ${s.clay}">${icon(s.icon)}</span>
              <span><span class="mega__title">${s.name}</span><span class="mega__desc">${s.navDesc}</span></span>
            </a>`
            ).join("")}
            <div class="mega__aside">
              <span class="clay clay--indigo">${icon("message-circle")}</span>
              <div>
                <strong>Not sure where to start?</strong>
                <p>Tell us the problem you want to solve and we will recommend the right approach.</p>
              </div>
              <div class="mega__actions">
                <a class="btn btn--primary btn--sm" href="${href("contact")}">Talk to us ${icon("arrow-right", "i-sm i-move")}</a>
                <a class="link-arrow" href="${href("services")}">${icon("layers", "i-sm")} All services</a>
              </div>
            </div>
          </div>
        </div>
        ${NAV.map(([key, url, label]) => `<a class="nav__link" href="${url}"${key === current ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <div class="nav-cta">
        <a class="btn btn--primary btn--sm" href="${href("contact")}">Start a project ${icon("arrow-right", "i-sm i-move")}</a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Open menu">${icon("menu")}</button>
      </div>
    </div>
  </div>
</header>
<div class="drawer" id="drawer">
  <nav aria-label="Mobile">
    <div class="drawer__group">
      ${[
        ["home", "/", "Home", "arrow-right"],
        ["services", href("services"), "Services", "arrow-right"],
        ["solutions", "/#solutions", "Solutions", "arrow-right"],
        ["about", href("about"), "About", "arrow-right"],
        ["contact", href("contact"), "Contact", "arrow-right"],
      ]
        .map(([key, url, label, ic], i) => `<a class="drawer__link" href="${url}"${key === current ? ' aria-current="page"' : ""} style="transition-delay:${40 + i * 40}ms">${label} ${icon(ic)}</a>`)
        .join("")}
    </div>
    <p class="drawer__label">Services</p>
    <div class="drawer__group">
      ${SERVICES.map(
        (s, i) => `<a class="drawer__link drawer__link--sm" href="${href(s.slug)}" style="transition-delay:${240 + i * 30}ms"><span><span class="clay ${s.clay}">${icon(s.icon)}</span>${s.name}</span></a>`
      ).join("")}
    </div>
    <a class="btn btn--primary btn--block" href="${href("contact")}">Start a project ${icon("arrow-right", "i-move")}</a>
  </nav>
</div>`;

const footer = () => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="Ayzenn Technologies home"><img src="img/brand/logo.webp" width="320" height="101" alt="Ayzenn Technologies" loading="lazy"></a>
        <p>An AI first software company building AI solutions, web and mobile apps, secure enterprise systems and cybersecurity for organisations in Pakistan and worldwide.</p>
        <div class="socials">
          <a href="${SITE.social.linkedin}" target="_blank" rel="noopener" aria-label="Ayzenn Technologies on LinkedIn (opens in a new tab)">${icon("linkedin")}</a>
          <a href="mailto:${SITE.email}" aria-label="Email Ayzenn Technologies">${icon("mail")}</a>
          <a href="${SITE.phone.href}" aria-label="Call Ayzenn Technologies">${icon("phone")}</a>
        </div>
      </div>
      <div class="footer-col">
        <h2>Services</h2>
        <ul>${SERVICES.map((s) => `<li><a href="${href(s.slug)}">${icon(s.icon, "i-sm")}<span>${s.name}</span></a></li>`).join("")}</ul>
      </div>
      <div class="footer-col">
        <h2>Company</h2>
        <ul>
          <li><a href="${href("about")}">${icon("users", "i-sm")}<span>About us</span></a></li>
          <li><a href="/#solutions">${icon("sparkles", "i-sm")}<span>AI solutions</span></a></li>
          <li><a href="/#clients">${icon("building", "i-sm")}<span>Clients</span></a></li>
          <li><a href="${href("services")}">${icon("layers", "i-sm")}<span>All services</span></a></li>
          <li><a href="${href("contact")}">${icon("send", "i-sm")}<span>Contact</span></a></li>
          <li><a href="${href("privacy-policy")}">${icon("lock", "i-sm")}<span>Privacy policy</span></a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>Get in touch</h2>
        <address>
          <a href="mailto:${SITE.email}">${icon("mail")}<span>${SITE.email}</span></a>
          <a href="${SITE.phone.href}">${icon("phone")}<span>${SITE.phone.label}</span></a>
          <a href="${SITE.social.linkedin}" target="_blank" rel="noopener">${icon("linkedin")}<span>LinkedIn</span></a>
          <a href="${SITE.mapsUrl}" target="_blank" rel="noopener">${icon("map-pin")}<span>${SITE.address.line1}, ${SITE.address.line2}, ${SITE.address.city}, ${SITE.address.country}</span></a>
        </address>
        <div style="margin-top:24px">
          <form class="newsletter" data-newsletter novalidate>
            <label class="sr-only" for="nl-email">Email address for Ayzenn updates</label>
            <input id="nl-email" type="email" name="email" placeholder="Get updates by email" autocomplete="email" required>
            <button class="btn btn--primary" type="submit"><span class="spinner" aria-hidden="true"></span><span class="btn__label">Subscribe</span></button>
          </form>
          <p class="newsletter-msg" role="status" aria-live="polite"></p>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${SITE.year} ${SITE.name}. All rights reserved.</p>
      <p>AI, software &amp; cybersecurity · Islamabad, Pakistan</p>
    </div>
  </div>
  <div class="footer-wordmark" aria-hidden="true">Ayzenn</div>
</footer>`;

const gradients = `<defs>
    <linearGradient id="lg-line" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff6b7d"/><stop offset=".5" stop-color="#c64bf2"/><stop offset="1" stop-color="#8b7bff"/></linearGradient>
    <linearGradient id="lg-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".35"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></linearGradient>
    <linearGradient id="lg-orbit" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ff5a6e" stop-opacity=".8"/><stop offset=".5" stop-color="#a855f7" stop-opacity=".35"/><stop offset="1" stop-color="#6366f1" stop-opacity=".05"/></linearGradient>
  </defs>`;

// Only the symbols a page uses are inlined (menu/x are swapped by the drawer toggle).
const spriteFor = (html) => {
  const used = new Set(["menu", "x"]);
  for (const m of html.matchAll(/href="#i-([a-z0-9-]+)"/g)) used.add(m[1]);
  const symbols = [...used]
    .sort()
    .map((n) => {
      const s = SPRITE.get(n);
      if (!s) throw new Error(`Unknown icon: ${n}`);
      return `<symbol id="i-${n}"${s[0]}>${s[1]}</symbol>`;
    })
    .join("");
  return `<svg class="sprite" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">${gradients}${symbols}</svg>`;
};

export const page = (p) => {
  const body = `${header(p.nav)}
<main id="main">
${p.body}
</main>
${footer()}`;
  const html = `${head(p)}
<body>
${spriteFor(body)}
${body}
</body>
</html>
`;
  // Pages served at arbitrary paths (404) need root relative asset URLs. A <base>
  // element would break the in page #i-icon references, so rewrite instead.
  return p.rootAssets ? html.replace(/(src|href)="(?=(?:css|js|img)\/|favicon\.ico|site\.webmanifest)/g, '$1="/') : html;
};

/* ------------------------------------------------------------------ */
/* Components                                                          */
/* ------------------------------------------------------------------ */
export const sectionHead = ({ eyebrow, title, text, center = false, id }) => `
<div class="section-head${center ? " section-head--center" : ""}" data-reveal>
  ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ""}
  <h2${id ? ` id="${id}"` : ""}>${title}</h2>
  ${text ? `<p>${text}</p>` : ""}
</div>`;

export const crumbs = (items) => `
<nav aria-label="Breadcrumb">
  <ol class="crumbs" role="list">
    ${items
      .map(([name, slug], i) =>
        i === items.length - 1 ? `<li><span aria-current="page">${name}</span></li>` : `<li><a href="${href(slug)}">${name}</a></li>`
      )
      .join("")}
  </ol>
</nav>`;

export const checks = (items, cls = "") =>
  `<ul class="checks ${cls}" role="list">${items.map((t) => `<li>${icon("check")}<span>${t}</span></li>`).join("")}</ul>`;

const clientImg = (c, lazy = true) =>
  `<img src="img/clients/${c.id}.webp" width="${c.w}" height="${c.h}" alt="${esc(c.name)}"${lazy ? ' loading="lazy"' : ""} decoding="async"${c.scale !== 1 ? ` style="--s:${c.scale}"` : ""}>`;

// Client proof under the hero call to action: small overlapping round logos + trust line.
export const proofLine = () => `
<div class="proof" id="clients">
  <ul class="proof__logos" role="list" aria-label="Our clients">${CLIENTS.map((c) => `<li title="${esc(c.name)}">${clientImg(c, false)}</li>`).join("")}</ul>
  <p>Trusted by teams at <strong>Nayatel</strong>, <strong>Attock Petroleum</strong>, <strong>MedIQ</strong> and growing companies in Europe.</p>
</div>`;

// Running ticker of services, moving left to right.
export const ticker = ({ line = false } = {}) => {
  const items = SERVICES.map((s) => `<li class="ticker__item">${icon(s.icon)}${s.name}</li>`).join("");
  // Each group repeats the list so it is always wider than the screen (seamless loop).
  const group = (hidden) => `<ul class="ticker__group" role="list"${hidden ? ' aria-hidden="true"' : ""}>${items}${hidden ? items : items.replace(/<li /g, '<li aria-hidden="true" ')}</ul>`;
  return `
<section class="ticker${line ? " ticker--line" : ""}" aria-label="Our services">
  <p class="ticker__label">What<br>we build</p>
  <div class="ticker__viewport"><div class="ticker__track">${group(false)}${group(true)}</div></div>
</section>`;
};

export const processSection = ({ eyebrow = "How we work", title = "A clear process from first call to launch and beyond", text } = {}) => `
<section class="section" aria-labelledby="process-title">
  <div class="container">
    ${sectionHead({ eyebrow, title, id: "process-title", text: text || "Every engagement follows a transparent, milestone based process, so you always know what is happening, what comes next and what it costs." })}
    <ol class="process" role="list">
      ${PROCESS.map(
        ([ic, name, text], i) => `
      <li class="step" data-reveal style="--d:${i}">
        <div class="step__dot">${icon(ic)}<span class="step__badge" aria-hidden="true">${i + 1}</span></div>
        <span class="step__num"></span>
        <h3>${name}</h3>
        <p>${text}</p>
      </li>`
      ).join("")}
    </ol>
  </div>
</section>`;

export const industriesSection = () => `
<section class="section section--line" id="industries" aria-labelledby="industries-title">
  <div class="container">
    ${sectionHead({
      eyebrow: "Industries",
      title: "Built for sectors where reliability matters",
      id: "industries-title",
      text: "Every sector has its own rules, users and risks. We bring AI, engineering and security experience to each of them.",
    })}
    <ul class="industries" role="list">
      ${INDUSTRIES.map(
        ([ic, name, text], i) => `<li class="industry" data-reveal style="--d:${i % 3}">${icon(ic)}<div><strong>${name}</strong><span>${text}</span></div></li>`
      ).join("")}
    </ul>
  </div>
</section>`;

export const testimonialsSection = ({ line = true } = {}) => `
<section class="section${line ? " section--line" : ""}" aria-labelledby="quotes-title">
  <div class="container">
    ${sectionHead({ eyebrow: "Client feedback", title: "What our clients and partners say", id: "quotes-title", center: true })}
    <div class="quotes">
      ${TESTIMONIALS.map(
        (t, i) => `
      <figure class="card quote" data-reveal style="--d:${i}">
        ${icon("quote", "i-quote")}
        <blockquote><p>“${t.quote}”</p></blockquote>
        <figcaption><span class="avatar" aria-hidden="true">${t.initials}</span><div><cite>${t.name}</cite><span>${t.role}</span></div></figcaption>
      </figure>`
      ).join("")}
    </div>
  </div>
</section>`;

export const faqSection = (faqs, { title = "Frequently asked questions", eyebrow = "FAQ", text } = {}) => `
<section class="section section--line" aria-labelledby="faq-title">
  <div class="container">
    ${sectionHead({ eyebrow, title, id: "faq-title", center: true, text })}
    <div class="faq">
      ${faqs
        .map(
          ([q, a], i) => `
      <details data-reveal style="--d:${i % 4}"${i === 0 ? " open" : ""}>
        <summary>${q}${icon("plus")}</summary>
        <div><p>${a}</p></div>
      </details>`
        )
        .join("")}
    </div>
  </div>
</section>`;

export const ctaSection = ({
  title = "Have a project in mind? Let's build it together.",
  text = "Tell us what you want to achieve. We will come back with ideas, a recommended approach and a clear proposal, with no obligation.",
} = {}) => `
<section class="section section--tight" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta" data-reveal>
      <div>
        <p class="eyebrow">Start a conversation</p>
        <h2 id="cta-title">${title}</h2>
        <p>${text}</p>
      </div>
      <div class="cta__actions">
        <a class="btn btn--primary" href="${href("contact")}">Start your project ${icon("arrow-right", "i-move")}</a>
        <div class="cta__contact">
          <a href="mailto:${SITE.email}">${icon("mail")} ${SITE.email}</a>
          <a href="${SITE.phone.href}">${icon("phone")} ${SITE.phone.label}</a>
        </div>
      </div>
    </div>
  </div>
</section>`;

/* Mini product previews used in the services explorer and service pages */
export const mini = (type) => {
  switch (type) {
    case "detect":
      return `<div class="mini"><div class="mini-detect">
        <div class="detect-frame">
          <span class="detect-tag">${icon("scan-eye", "i-sm")} Live camera 03</span>
          <i class="box box--a"><b>Person 0.97</b></i>
          <i class="box box--b"><b>Helmet missing</b></i>
          <i class="box box--c"><b>Vehicle 0.92</b></i>
        </div>
        <div class="detect-alert">${icon("shield-alert", "i-sm")}<span><strong>Safety alert sent</strong> Site supervisor notified</span></div>
      </div></div>`;
    case "agent":
      return `<div class="mini"><div class="mini-agent">
        <div class="agent-head">${icon("bot", "i-sm")} Tender review agent <span class="status status--wip">Running</span></div>
        <ol class="agent-steps" role="list">
          <li class="is-done">${icon("check", "i-sm")}<span>Read 148 page tender document</span></li>
          <li class="is-done">${icon("check", "i-sm")}<span>Extract 36 technical requirements</span></li>
          <li class="is-run"><i class="dot"></i><span>Draft compliance matrix</span></li>
          <li>${icon("users", "i-sm")}<span>Send to manager for approval</span></li>
        </ol>
      </div></div>`;
    case "llm":
      return `<div class="mini"><div class="mini-chat">
        <div class="bubble bubble--user">What is the leave policy for contract staff?</div>
        <div class="bubble bubble--ai">Contract staff receive 14 days of annual leave, approved by their line manager. <span class="cite">${icon("file-text", "i-sm")} HR Policy 2025, p. 12</span></div>
        <div class="llm-foot">${icon("server", "i-sm")} Private model · running on your servers</div>
      </div></div>`;
    case "browser":
      return `<div class="mini"><div class="mini-browser">
        <div class="mini-browser__bar"><i></i><i></i><i></i><span></span></div>
        <div class="mini-browser__body">
          <div class="sk-stack"><span class="sk sk--h"></span><span class="sk sk--w80"></span><span class="sk sk--w60"></span><span class="pay-chip">${icon("wallet", "i-sm")} Subscription active</span></div>
          <div class="sk-media"></div>
        </div>
      </div></div>`;
    case "phones":
      return `<div class="mini"><div class="mini-phones">
        <div class="mini-phone"><i></i><i></i><i></i><i></i></div>
        <div class="mini-phone"><i></i><i></i><i></i></div>
        <div class="mini-phone"><i></i><i></i><i></i><i></i></div>
      </div></div>`;
    case "security":
      return `<div class="mini"><div class="mini-table">
        <div class="mini-table__row"><span>Finding</span><span>Severity</span><span>Status</span></div>
        <div class="mini-table__row"><span>SQL injection in API</span><span class="sev sev--high">High</span><span class="status status--ok">Fixed</span></div>
        <div class="mini-table__row"><span>Prompt injection in chatbot</span><span class="sev sev--med">Medium</span><span class="status status--ok">Fixed</span></div>
        <div class="mini-table__row"><span>Weak password policy</span><span class="sev sev--low">Low</span><span class="status status--wip">Retest</span></div>
      </div></div>`;
    case "table":
      return `<div class="mini"><div class="mini-table">
        <div class="mini-table__row"><span>Module</span><span>Department</span><span>Status</span></div>
        <div class="mini-table__row"><span>Citizen applications</span><span>Services</span><span class="status status--ok">Live</span></div>
        <div class="mini-table__row"><span>Procurement</span><span>Finance</span><span class="status status--wip">Review</span></div>
        <div class="mini-table__row"><span>Records archive AI</span><span>Admin</span><span class="status status--due">Pilot</span></div>
      </div></div>`;
    default:
      return "";
  }
};

/* Small static visuals for the solution cards */
export const solutionVisual = (type) => {
  switch (type) {
    case "rag":
      return `<div class="sv sv--rag"><span class="sv-q">Which forms are needed for a site permit?</span><span class="sv-a">Forms B2 and C7, signed by the site engineer.</span><span class="sv-src">${icon("file-text", "i-sm")} Permits manual, s. 4.2</span></div>`;
    case "agent":
      return `<div class="sv sv--agent"><span class="is-done">${icon("check", "i-sm")} Requirements extracted</span><span class="is-done">${icon("check", "i-sm")} Deadlines added to calendar</span><span class="is-run"><i class="dot"></i> Drafting compliance matrix</span></div>`;
    case "detect":
      return `<div class="sv sv--detect"><i class="box box--a"><b>Person</b></i><i class="box box--b"><b>No helmet</b></i></div>`;
    case "score":
      return `<div class="sv sv--score"><span><b>TXN 4821</b><i style="--w:18%"></i><em>Low</em></span><span><b>TXN 4822</b><i style="--w:26%"></i><em>Low</em></span><span class="is-risk"><b>TXN 4823</b><i style="--w:91%"></i><em>Review</em></span></div>`;
    case "wave":
      return `<div class="sv sv--wave"><div class="wave">${Array.from({ length: 34 }, (_, i) => `<i style="--h:${Math.round(22 + 70 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)))}%"></i>`).join("")}</div><span class="sv-chips"><em>Tone: calm</em><em>Script followed</em><em>Resolved</em></span></div>`;
    case "pay":
      return `<div class="sv sv--pay"><span class="card-chip"><i></i>•••• 4242</span><span class="sv-paid">${icon("check", "i-sm")} Payment confirmed</span></div>`;
    default:
      return "";
  }
};

export const serviceCard = (s, i = 0) => `
<a class="card card--lift" href="${href(s.slug)}" data-reveal style="--d:${i % 3}">
  <span class="clay ${s.clay}">${icon(s.icon)}</span>
  <h3>${s.name}</h3>
  <p>${s.short}</p>
  <span class="link-arrow">Explore service ${icon("arrow-right", "i-sm")}</span>
</a>`;

export { SITE, SERVICES };
