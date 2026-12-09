/*!
 * Ayzenn Technologies: site interactions (vanilla JS, no dependencies)
 */
(() => {
  "use strict";

  const doc = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  // Form delivery via Web3Forms (https://web3forms.com). The access key is public by design.
  const WEB3FORMS_URL = "https://api.web3forms.com/submit";
  const WEB3FORMS_KEY = "395e0dbd-6324-42ae-9edf-2dc850c9dc56";
  const CONTACT_EMAIL = "official@ayzenntechnologies.com";

  /* ---------- Header: scrolled state ---------- */
  const header = $(".site-header");
  if (header) {
    let ticking = false;
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    };
    update();
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
  }

  /* ---------- Mega menu ---------- */
  $$("[data-mega]").forEach((trigger) => {
    const menu = document.getElementById(trigger.getAttribute("aria-controls"));
    const item = trigger.closest(".nav__item");
    if (!menu || !item) return;
    let closeTimer;
    let hoverOpenedAt = 0;
    const isOpen = () => trigger.getAttribute("aria-expanded") === "true";
    const open = () => {
      clearTimeout(closeTimer);
      trigger.setAttribute("aria-expanded", "true");
      menu.classList.add("is-open");
    };
    const close = () => {
      clearTimeout(closeTimer);
      trigger.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    };
    trigger.addEventListener("click", () => {
      // A click that immediately follows a hover-open should not close the menu.
      if (isOpen() && Date.now() - hoverOpenedAt < 700) return;
      isOpen() ? close() : open();
    });
    if (finePointer) {
      item.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        if (!isOpen()) hoverOpenedAt = Date.now();
        open();
      });
      item.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer = setTimeout(close, 180);
      });
    }
    item.addEventListener("focusout", (e) => {
      if (!item.contains(e.relatedTarget)) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { close(); trigger.focus(); }
    });
    document.addEventListener("click", (e) => { if (!item.contains(e.target)) close(); });
  });

  /* ---------- Mobile drawer ---------- */
  const toggle = $(".nav-toggle");
  const drawer = $("#drawer");
  if (toggle && drawer) {
    const iconUse = toggle.querySelector("use");
    const setOpen = (open) => {
      doc.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (iconUse) iconUse.setAttribute("href", iconUse.getAttribute("href").replace(/#.*/, open ? "#i-x" : "#i-menu"));
      document.body.style.overflow = open ? "hidden" : "";
      if (open) {
        const first = drawer.querySelector("a");
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 50);
      }
    };
    toggle.addEventListener("click", () => setOpen(!doc.classList.contains("nav-open")));
    drawer.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && doc.classList.contains("nav-open")) { setOpen(false); toggle.focus(); }
      // keep focus inside header + drawer while open
      if (e.key === "Tab" && doc.classList.contains("nav-open")) {
        const focusables = [toggle, ...$$("a, button", drawer)];
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", (mq) => { if (mq.matches) setOpen(false); });
  }

  /* ---------- Start decorative loops only once the page has loaded ---------- */
  const markIdle = () => setTimeout(() => doc.classList.add("is-idle"), 400);
  if (document.readyState === "complete") markIdle();
  else window.addEventListener("load", markIdle, { once: true });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Pause decorative loops while offscreen ---------- */
  if ("IntersectionObserver" in window) {
    const loopIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-offscreen", !entry.isIntersecting));
    });
    $$(".hero-visual, .explorer, .ticker").forEach((el) => loopIO.observe(el));
  }

  /* ---------- Pointer-tracked light on glass cards ---------- */
  if (finePointer && !reduceMotion) {
    let raf = 0;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".card, .spot");
      if (!card || raf) return;
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
        raf = 0;
      });
    }, { passive: true });
  }

  /* ---------- Hero 3D tilt ---------- */
  const tilt = $("[data-tilt]");
  if (tilt && finePointer && !reduceMotion) {
    const stage = $(".hero-visual__stage", tilt);
    const zone = tilt.closest(".hero") || tilt;
    let raf = 0;
    zone.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const r = tilt.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / r.width;
        const y = (e.clientY - (r.top + r.height / 2)) / r.height;
        stage.style.setProperty("--ry", `${Math.max(-1, Math.min(1, x)) * 8}deg`);
        stage.style.setProperty("--rx", `${Math.max(-1, Math.min(1, -y)) * 6}deg`);
        raf = 0;
      });
    });
    zone.addEventListener("pointerleave", () => {
      stage.style.setProperty("--ry", "0deg");
      stage.style.setProperty("--rx", "0deg");
    });
  }

  /* ---------- Hero cursor droplets: a lead drop, a slower trailing chain and small bursts ---------- */
  const hero = $(".hero");
  if (hero && finePointer && !reduceMotion) {
    const CHAIN = 10;
    const SPARKS = 36;
    const layer = document.createElement("div");
    layer.className = "hero-trail";
    layer.setAttribute("aria-hidden", "true");
    const make = (cls, size, opacity) => {
      const el = document.createElement("i");
      el.className = cls;
      el.style.setProperty("--sz", `${size}px`);
      if (opacity != null) el.style.setProperty("--o", opacity);
      layer.appendChild(el);
      return el;
    };
    // Lead drop eases quickly; each follower lags a little more for a soft, liquid tail.
    const chain = Array.from({ length: CHAIN }, (_, i) => {
      const t = i / (CHAIN - 1);
      return { el: make(i ? "drop" : "drop drop--lead", (i ? 11 - t * 7 : 16).toFixed(1), (i ? 0.7 - t * 0.5 : 0.85).toFixed(2)), x: 0, y: 0, ease: i ? 0.2 - t * 0.08 : 0.22 };
    });
    // Recycled spark pool for the burst effect.
    const sparks = Array.from({ length: SPARKS }, () => ({ el: make("spark", 0), x: 0, y: 0, vx: 0, vy: 0, life: 0, max: 1, size: 4 }));
    let next = 0;
    hero.appendChild(layer);

    let target = null;
    let last = null;
    let raf = 0;
    const burst = (x, y, count, force) => {
      for (let k = 0; k < count; k++) {
        const s = sparks[next];
        next = (next + 1) % SPARKS;
        const a = Math.random() * Math.PI * 2;
        const v = force * (0.4 + Math.random() * 0.8);
        s.x = x; s.y = y;
        s.vx = Math.cos(a) * v; s.vy = Math.sin(a) * v - 0.3;
        s.max = s.life = 34 + Math.random() * 26;
        s.size = 2 + Math.random() * 4;
        s.el.style.setProperty("--sz", `${s.size.toFixed(1)}px`);
      }
    };
    const step = () => {
      let busy = false;
      chain.forEach((d, i) => {
        const lead = i === 0 ? target || d : chain[i - 1];
        const dx = lead.x - d.x;
        const dy = lead.y - d.y;
        d.x += dx * d.ease;
        d.y += dy * d.ease;
        if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) busy = true;
        d.el.style.transform = `translate3d(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px, 0)`;
      });
      sparks.forEach((s) => {
        if (s.life <= 0) return;
        busy = true;
        s.life -= 1;
        s.vx *= 0.95; s.vy = s.vy * 0.95 + 0.04; // drag plus a little gravity, like falling droplets
        s.x += s.vx; s.y += s.vy;
        const k = s.life / s.max;
        s.el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) scale(${(0.4 + k * 0.6).toFixed(2)})`;
        s.el.style.opacity = (k * 0.7).toFixed(2);
      });
      raf = busy ? requestAnimationFrame(step) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(step); };

    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!target) chain.forEach((d) => { d.x = p.x; d.y = p.y; });
      target = p;
      // Shed a few sparks every ~22px of travel; faster moves throw them further.
      if (!last) last = p;
      const dist = Math.hypot(p.x - last.x, p.y - last.y);
      if (dist > 22) {
        burst(p.x, p.y, 2, Math.min(3.2, 0.8 + dist / 30));
        last = p;
      }
      layer.classList.add("is-active");
      kick();
    }, { passive: true });
    hero.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || !target) return;
      burst(target.x, target.y, 14, 4.2); // click: a bigger splash
      kick();
    });
    hero.addEventListener("pointerleave", () => {
      layer.classList.remove("is-active");
      target = null;
      last = null;
    });
  }

  /* ---------- Tabs (services explorer) ---------- */
  $$("[role='tablist']").forEach((list) => {
    const tabs = $$("[role='tab']", list);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (!panel) return;
        if (on) {
          panel.hidden = false;
          panel.classList.remove("is-entering");
          void panel.offsetWidth; // restart entrance animation
          panel.classList.add("is-entering");
        } else {
          panel.hidden = true;
        }
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const vertical = list.getAttribute("aria-orientation") === "vertical";
        const next = vertical ? ["ArrowDown", "ArrowRight"] : ["ArrowRight"];
        const prev = vertical ? ["ArrowUp", "ArrowLeft"] : ["ArrowLeft"];
        let idx = null;
        if (next.includes(e.key)) idx = (i + 1) % tabs.length;
        else if (prev.includes(e.key)) idx = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") idx = 0;
        else if (e.key === "End") idx = tabs.length - 1;
        if (idx !== null) { e.preventDefault(); select(tabs[idx], true); }
      });
    });
  });

  /* ---------- Forms (Web3Forms) ---------- */
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Escape user input before wrapping it in XML style tags inside the message.
  const xmlEscape = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const xmlBlock = (root, fields) =>
    `<${root}>\n` +
    fields.filter(([, v]) => v).map(([tag, v]) => `  <${tag}>${xmlEscape(v)}</${tag}>`).join("\n") +
    `\n</${root}>`;

  // Posts to Web3Forms and resolves with its JSON body, or throws with a readable message.
  const submitForm = async (fields) => {
    const body = new FormData();
    body.append("access_key", WEB3FORMS_KEY);
    Object.entries(fields).forEach(([k, v]) => body.append(k, v));
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(WEB3FORMS_URL, { method: "POST", body, headers: { Accept: "application/json" }, signal: ctrl.signal });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error(data.message || `Request failed (${res.status})`);
      return data;
    } finally {
      clearTimeout(timer);
    }
  };

  const setLoading = (btn, loading) => {
    if (!btn) return;
    btn.classList.toggle("is-loading", loading);
    btn.disabled = loading;
    btn.setAttribute("aria-busy", String(loading));
  };

  /* Contact form */
  const contact = $("#contact-form");
  if (contact) {
    const summary = $("#form-errors", contact);
    const failure = $("#form-failure", contact);
    const failureDetail = $("[data-failure-detail]", contact);
    const failureDefault = failureDetail ? failureDetail.textContent : "";
    const success = $("#form-success");
    const submitBtn = $("button[type='submit']", contact);

    const rules = {
      name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
      email: (v) => (!v.trim() ? "Please enter your email address." : EMAIL_RE.test(v.trim()) ? "" : "Please enter a valid email address, e.g. name@company.com."),
      subject: (v) => (v.trim().length >= 3 ? "" : "Please add a short subject for your enquiry."),
      message: (v) => (v.trim().length >= 20 ? "" : "Please tell us a little more about your project (at least 20 characters)."),
      phone: (v) => (!v.trim() || /^[+()\d\s-]{7,20}$/.test(v.trim()) ? "" : "Please enter a valid phone number, or leave this blank."),
    };

    const validateField = (input) => {
      const rule = rules[input.name];
      if (!rule) return "";
      const msg = rule(input.value);
      const field = input.closest(".field");
      const err = field && $(".field__error span", field);
      if (field) field.classList.toggle("has-error", !!msg);
      if (err) err.textContent = msg;
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      return msg;
    };

    Object.keys(rules).forEach((name) => {
      const input = contact.elements[name];
      if (!input) return;
      input.addEventListener("blur", () => { if (input.value || input.dataset.touched) validateField(input); input.dataset.touched = "1"; });
      input.addEventListener("input", () => { if (input.closest(".field").classList.contains("has-error")) validateField(input); });
    });

    const showSuccess = () => {
      contact.hidden = true;
      success.classList.add("is-visible");
      const h = $("h2, h3", success);
      if (h) { h.tabIndex = -1; h.focus(); }
    };

    contact.addEventListener("submit", async (e) => {
      e.preventDefault();
      failure.classList.remove("is-visible");
      const errors = Object.keys(rules)
        .map((name) => contact.elements[name])
        .filter(Boolean)
        .map((input) => ({ input, msg: validateField(input) }))
        .filter((x) => x.msg);

      if (errors.length) {
        const list = $("ul", summary);
        list.innerHTML = "";
        errors.forEach(({ input, msg }) => {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = `#${input.id}`;
          a.textContent = msg;
          a.addEventListener("click", (ev) => { ev.preventDefault(); input.focus(); });
          li.appendChild(a);
          list.appendChild(li);
        });
        summary.classList.add("is-visible");
        summary.focus();
        return;
      }
      summary.classList.remove("is-visible");

      // Honeypot: bots tick the hidden box. Accept silently without sending.
      if (contact.elements.botcheck && contact.elements.botcheck.checked) { showSuccess(); return; }

      const f = contact.elements;
      const v = (name) => (f[name] ? f[name].value.trim() : "");
      const service = v("service");
      const subject = service ? `[${service}] ${v("subject")}` : v("subject");
      // Web3Forms takes name, email, subject and message. Every field the form
      // collects is also carried inside the message as XML style tags.
      const message = xmlBlock("enquiry", [
        ["name", v("name")],
        ["email", v("email")],
        ["phone", v("phone")],
        ["company", v("company")],
        ["service", service],
        ["subject", v("subject")],
        ["message", v("message")],
        ["page", location.href],
        ["submitted_at", new Date().toISOString()],
      ]);
      const fields = {
        name: v("name"),
        email: v("email"),
        subject: `Website enquiry: ${subject}`,
        from_name: "Ayzenn Website",
        message,
      };

      setLoading(submitBtn, true);
      try {
        await submitForm(fields);
        contact.reset();
        if (failureDetail) failureDetail.textContent = failureDefault;
        showSuccess();
      } catch (err) {
        // Offer a pre filled email as a fallback so the enquiry is never lost.
        const mailto = $("#form-mailto", contact);
        if (mailto) {
          mailto.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
        }
        if (failureDetail) {
          const reason = err && err.name !== "AbortError" && err.message && !/fetch|network|request failed/i.test(err.message) ? ` (${err.message})` : "";
          failureDetail.textContent = `${failureDefault}${reason}`;
        }
        failure.classList.add("is-visible");
        failure.focus();
      } finally {
        setLoading(submitBtn, false);
      }
    });

    const again = $("[data-form-again]");
    if (again) again.addEventListener("click", () => {
      success.classList.remove("is-visible");
      contact.hidden = false;
      contact.elements.name.focus();
    });
  }

  /* Newsletter forms */
  $$("[data-newsletter]").forEach((form) => {
    const input = $("input[type='email']", form);
    const msg = form.parentElement.querySelector(".newsletter-msg");
    const btn = $("button", form);
    const say = (text, ok) => {
      if (!msg) return;
      msg.textContent = text;
      msg.classList.toggle("is-ok", !!ok);
      msg.classList.toggle("is-err", !ok);
    };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!EMAIL_RE.test(email)) {
        say("Please enter a valid email address.", false);
        input.setAttribute("aria-invalid", "true");
        input.focus();
        return;
      }
      input.setAttribute("aria-invalid", "false");
      setLoading(btn, true);
      say("", true);
      try {
        await submitForm({
          name: "Newsletter subscriber",
          email,
          subject: "Website newsletter subscription",
          from_name: "Ayzenn Website",
          message: xmlBlock("subscription", [["email", email], ["page", location.href], ["submitted_at", new Date().toISOString()]]),
        });
        form.reset();
        say("Thanks, you're subscribed to Ayzenn updates.", true);
      } catch (err) {
        say(`We couldn't subscribe you right now. Please try again or email ${CONTACT_EMAIL}.`, false);
      } finally {
        setLoading(btn, false);
      }
    });
  });
})();
