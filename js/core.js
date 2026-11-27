/*
 * Shared helpers: data lookups, links, icons, header, footer,
 * floating WhatsApp button, scroll reveals and page transitions.
 * Page-specific code lives in js/pages/.
 */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- data ---------- */
  const categories = [...window.CATEGORIES].sort((a, b) => a.order - b.order);
  const products = window.PRODUCTS;

  const Data = {
    categories,
    products,
    category: (id) => categories.find((c) => c.id === id || c.slug === id),
    product: (slug) => products.find((p) => p.slug === slug),
    byCategory: (id) => products.filter((p) => p.category === id),
    featured: () => products.filter((p) => p.featured),
    thumb: (p) => p.thumb || p.image
  };

  /* ---------- links ---------- */
  const Links = {
    product: (p) => `product.html?p=${encodeURIComponent(p.slug)}`,
    category: (c) => `products.html?cat=${encodeURIComponent(c.slug)}`,
    enquiryForm: (p) => `contact.html${p ? `?product=${encodeURIComponent(p.slug)}` : ""}#enquiry`,
    tel: () => `tel:+91${CFG.contact.customerCare}`,
    mail: (subject, body) =>
      `mailto:${CFG.contact.email}?subject=${encodeURIComponent(subject || "Enquiry from website")}` +
      (body ? `&body=${encodeURIComponent(body)}` : ""),
    whatsapp: (text) => `${CFG.contact.whatsappUrl}?text=${encodeURIComponent(text || CFG.enquiry.defaultMessage)}`,
    whatsappProduct: (p) =>
      Links.whatsapp(
        `Hello Nimcos Foods, I would like to enquire about ${p.name}${p.mrp ? ` (${p.mrp} pack)` : ""}. Please share details.`
      )
  };

  /* ---------- utils ---------- */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const params = () => new URLSearchParams(location.search);

  /* ---------- icons ---------- */
  const I = {
    whatsapp:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.06 0 1.22.89 2.39 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.29Z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.55V4.47A21 21 0 0 0 14.3 4.3c-2.25 0-3.8 1.37-3.8 3.9v2.3H8v3h2.5V21h3Z"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/></svg>',
    chevronDown:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/></svg>',
    chevronLeft:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m15 5-7 7 7 7"/></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="m9 5 7 7-7 7"/></svg>',
    search:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="m16 16 4 4"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M6 6l12 12M18 6 6 18"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 21s-6.5-6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  };

  /* ---------- header ---------- */
  function currentPage() {
    const f = location.pathname.split("/").pop() || "index.html";
    return f === "" ? "index.html" : f;
  }

  function renderHeader() {
    const host = $("#site-header");
    if (!host) return;
    const page = currentPage();
    const activeCat = page === "products.html" ? params().get("cat") : null;
    const is = (f) => (page === f ? ' aria-current="page"' : "");

    const catItems = categories
      .map((c) => {
        const items = Data.byCategory(c.id);
        const img = items[0] ? Data.thumb(items[0]) : "";
        const active = activeCat === c.slug;
        return `<li role="none"><a role="menuitem" class="dd-item${active ? " is-active" : ""}" href="${Links.category(c)}"${active ? ' aria-current="true"' : ""}>
            <span class="dd-thumb accent-${c.accent}">${img ? `<img src="${img}" alt="" loading="lazy" width="48" height="60">` : ""}</span>
            <span class="dd-text"><span class="dd-name">${esc(c.name)}</span><span class="dd-count">${items.length} ${items.length === 1 ? "product" : "products"}</span></span>
          </a></li>`;
      })
      .join("");

    host.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <div class="header-inner container">
        <a class="brand" href="index.html" aria-label="${esc(CFG.brand.name)} home">
          <img src="${CFG.brand.logo}" alt="${esc(CFG.brand.name)}" width="150" height="88" onerror="this.onerror=null;this.src='${CFG.brand.logoFallback}'">
        </a>
        <nav class="main-nav" aria-label="Main">
          <ul class="nav-list">
            <li><a class="nav-link" href="index.html"${is("index.html")}>Home</a></li>
            <li><a class="nav-link" href="about.html"${is("about.html")}>About us</a></li>
            <li class="has-dd">
              <button class="nav-link dd-toggle" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="dd-products"${page === "products.html" || page === "product.html" ? ' data-current="true"' : ""}>
                Our products <span class="chev">${I.chevronDown}</span>
              </button>
              <div class="dropdown" id="dd-products">
                <ul class="dd-list" role="menu" aria-label="Product categories">
                  ${catItems}
                </ul>
                <a class="dd-all${page === "products.html" && !activeCat ? " is-active" : ""}" href="products.html">See all ${products.length} products ${I.arrow}</a>
              </div>
            </li>
            <li><a class="nav-link" href="contact.html"${is("contact.html")}>Contact</a></li>
          </ul>
        </nav>
        <div class="header-actions">
          <a class="btn btn-red btn-sm header-cta" href="contact.html#enquiry">Enquire now</a>
          <button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div class="mobile-menu" id="mobile-menu" hidden>
        <nav aria-label="Mobile">
          <a class="m-link" href="index.html"${is("index.html")}>Home</a>
          <a class="m-link" href="about.html"${is("about.html")}>About us</a>
          <button class="m-link m-acc" type="button" aria-expanded="${page === "products.html" || page === "product.html"}" aria-controls="m-products">Our products ${I.chevronDown}</button>
          <div class="m-sub" id="m-products"${page === "products.html" || page === "product.html" ? "" : " hidden"}>
            <a href="products.html"${page === "products.html" && !activeCat ? ' class="is-active"' : ""}>All products <span>${products.length}</span></a>
            ${categories
              .map(
                (c) =>
                  `<a href="${Links.category(c)}"${activeCat === c.slug ? ' class="is-active"' : ""}>${esc(c.name)} <span>${Data.byCategory(c.id).length}</span></a>`
              )
              .join("")}
          </div>
          <a class="m-link" href="contact.html"${is("contact.html")}>Contact</a>
        </nav>
        <div class="m-foot">
          <a class="btn btn-red" href="contact.html#enquiry">Send an enquiry</a>
          <a class="btn btn-ghost" href="${Links.tel()}">${I.phone} Call ${esc(CFG.contact.customerCareDisplay)}</a>
        </div>
      </div>`;

    setupDropdown(host);
    setupMobileMenu(host);

    const onScroll = () => host.classList.toggle("is-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function setupDropdown(host) {
    const li = $(".has-dd", host);
    const btn = $(".dd-toggle", host);
    const items = () => [...$$(".dd-item", host), $(".dd-all", host)];
    let hoverTimer;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const open = (focusFirst) => {
      li.classList.add("is-open");
      btn.setAttribute("aria-expanded", "true");
      if (focusFirst) items()[0].focus();
    };
    const close = (returnFocus) => {
      li.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      if (returnFocus) btn.focus();
    };

    btn.addEventListener("click", () => (li.classList.contains("is-open") ? close() : open()));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); e.stopPropagation(); open(true); }
    });
    if (finePointer) {
      li.addEventListener("mouseenter", () => { clearTimeout(hoverTimer); open(); });
      li.addEventListener("mouseleave", () => { hoverTimer = setTimeout(() => close(), 180); });
    }
    li.addEventListener("keydown", (e) => {
      const list = items();
      const i = list.indexOf(document.activeElement);
      if (e.key === "Escape") { close(true); }
      else if (e.key === "ArrowDown" && i > -1) { e.preventDefault(); list[(i + 1) % list.length].focus(); }
      else if (e.key === "ArrowUp" && i > -1) { e.preventDefault(); list[(i - 1 + list.length) % list.length].focus(); }
      else if (e.key === "Tab" && i === list.length - 1 && !e.shiftKey) { close(); }
    });
    document.addEventListener("click", (e) => { if (!li.contains(e.target)) close(); });
    li.addEventListener("focusout", (e) => { if (!li.contains(e.relatedTarget)) close(); });
  }

  function setupMobileMenu(host) {
    const btn = $(".menu-btn", host);
    const menu = $("#mobile-menu", host);
    const acc = $(".m-acc", host);
    const sub = $("#m-products", host);

    const set = (openIt) => {
      btn.setAttribute("aria-expanded", String(openIt));
      btn.setAttribute("aria-label", openIt ? "Close menu" : "Open menu");
      host.classList.toggle("menu-open", openIt);
      document.documentElement.classList.toggle("no-scroll", openIt);
      if (openIt) {
        menu.hidden = false;
        requestAnimationFrame(() => menu.classList.add("is-open"));
      } else {
        menu.classList.remove("is-open");
        setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, reduceMotion ? 0 : 320);
      }
    };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    acc.addEventListener("click", () => {
      const o = acc.getAttribute("aria-expanded") === "true";
      acc.setAttribute("aria-expanded", String(!o));
      sub.hidden = o;
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && host.classList.contains("menu-open")) { set(false); btn.focus(); } });
    window.addEventListener("resize", () => { if (window.innerWidth > 980 && host.classList.contains("menu-open")) set(false); });
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    const host = $("#site-footer");
    if (!host) return;
    const c = CFG.contact;
    host.innerHTML = `
      <div class="footer-top container">
        <div class="f-brand">
          <img src="${CFG.brand.logo}" alt="${esc(CFG.brand.name)}" width="140" height="82" loading="lazy" onerror="this.onerror=null;this.src='${CFG.brand.logoFallback}'">
          <p class="f-tag">${esc(CFG.brand.tagline)}</p>
          <p class="f-line">${esc(CFG.brand.footerLine)}</p>
          <div class="f-social">
            <a href="${c.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.instagram}</a>
            <a href="${c.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.facebook}</a>
            <a href="${Links.whatsapp()}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.whatsapp}</a>
          </div>
        </div>
        <div class="f-col">
          <h2 class="f-h">Explore</h2>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="about.html">About us</a></li>
            <li><a href="products.html">All products</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="f-col">
          <h2 class="f-h">Products</h2>
          <ul>${categories.map((cat) => `<li><a href="${Links.category(cat)}">${esc(cat.name)}</a></li>`).join("")}</ul>
        </div>
        <div class="f-col f-contact">
          <h2 class="f-h">Get in touch</h2>
          <ul>
            <li><span class="f-label">Customer care</span><a href="${Links.tel()}">${esc(c.customerCareDisplay)}</a></li>
            <li><span class="f-label">WhatsApp</span><a href="${Links.whatsapp()}" target="_blank" rel="noopener">${esc(c.whatsappDisplay)}</a></li>
            <li><span class="f-label">Email</span><a href="${Links.mail()}">${esc(c.email)}</a></li>
            <li><span class="f-label">We supply in</span><span>${c.supplyRegions.map(esc).join(", ")}</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom container">
        <p>© ${new Date().getFullYear()} ${esc(CFG.brand.name)}. All rights reserved.</p>
        <p>Pack images are for representation.</p>
      </div>`;
  }

  /* ---------- floating whatsapp ---------- */
  function renderFloatingWhatsApp() {
    if (document.body.dataset.noFloat !== undefined) return;
    const a = document.createElement("a");
    a.className = "wa-float";
    a.href = Links.whatsapp();
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Chat with Nimcos Foods on WhatsApp");
    a.innerHTML = `${I.whatsapp}<span class="wa-tip">Chat on WhatsApp</span>`;
    document.body.appendChild(a);
  }

  /* ---------- reveal on scroll ---------- */
  let revealObserver;
  function observeReveals(root = document) {
    const els = $$("[data-reveal]:not(.is-in)", root);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              revealObserver.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- page transitions ---------- */
  function setupPageTransitions() {
    document.documentElement.classList.add("js");
    requestAnimationFrame(() => document.body.classList.add("page-ready"));
    if (reduceMotion) return;
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto|tel|https?):/i.test(href)) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      e.preventDefault();
      document.body.classList.add("page-leave");
      setTimeout(() => (location.href = a.href), 200);
    });
    window.addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("page-leave"); });
  }

  /* ---------- product card (shared) ---------- */
  function productCard(p, opts = {}) {
    const cat = Data.category(p.category);
    return `
      <article class="p-card accent-${cat ? cat.accent : "mango"}" ${opts.reveal !== false ? `data-reveal style="--d:${(opts.index || 0) % 4}"` : ""}>
        <a class="p-card-media" href="${Links.product(p)}" aria-label="${esc(p.name)}, view details">
          <img src="${Data.thumb(p)}" alt="${esc(p.name)} pack" loading="lazy" width="420" height="520">
        </a>
        <div class="p-card-body">
          <p class="p-card-cat">${cat ? esc(cat.name) : ""}</p>
          <h3 class="p-card-name"><a href="${Links.product(p)}">${esc(p.name)}</a></h3>
          <p class="p-card-meta">${p.mrp ? `<span class="mrp">${esc(p.mrp)} pack</span>` : ""}${p.packSize ? `<span>${esc(p.packSize)}</span>` : ""}</p>
          <div class="p-card-actions">
            <a class="btn btn-wa btn-sm" href="${Links.whatsappProduct(p)}" target="_blank" rel="noopener">${I.whatsapp} Enquire</a>
            <a class="link-more" href="${Links.product(p)}">Details ${I.arrow}</a>
          </div>
        </div>
      </article>`;
  }

  /* ---------- boot ---------- */
  window.Nimcos = { CFG, Data, Links, I, esc, $, $$, params, reduceMotion, observeReveals, productCard };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderFloatingWhatsApp();
    setupPageTransitions();
    observeReveals();
  });
})();
