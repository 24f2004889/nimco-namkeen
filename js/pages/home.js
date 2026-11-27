/* Home page: hero, ticker, featured carousel, category sections. */
(function () {
  "use strict";
  const { CFG, Data, Links, I, esc, $, reduceMotion, observeReveals } = window.Nimcos;

  function renderHero() {
    const hero = CFG.hero;
    const media = $("#hero-media");
    const img = `<img class="hero-img" src="${hero.image}" alt="${esc(hero.imageAlt)}" width="760" height="760" fetchpriority="high">`;

    if (hero.mediaType === "video" && hero.video && !reduceMotion) {
      // image sits underneath, so a slow or broken video never shows an empty box
      media.innerHTML = `${img}<video class="hero-video" muted autoplay loop playsinline preload="metadata" poster="${hero.image}" aria-hidden="true">
          <source src="${hero.video}" type="video/mp4"></video>`;
      const v = media.querySelector("video");
      const fail = () => v.remove();
      v.addEventListener("error", fail, true);
      v.querySelector("source").addEventListener("error", fail);
      v.addEventListener("playing", () => v.classList.add("is-playing"));
      const p = v.play && v.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      media.innerHTML = img;
    }

    const packs = hero.featuredPacks.map(Data.product).filter(Boolean);
    $("#hero-packs").innerHTML = packs
      .map(
        (p, i) => `<a class="hero-pack hp-${i + 1}" href="${Links.product(p)}" aria-label="${esc(p.name)}">
          <img src="${p.image}" alt="${esc(p.name)} pack" width="900" height="1100" ${i === 0 ? 'fetchpriority="high"' : ""}></a>`
      )
      .join("");

    // split headline words for the staggered entrance
    const h = $("#hero-title");
    h.innerHTML = CFG.brand.tagline
      .split(" ")
      .map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`)
      .join(" ");

    $("#hero-count").textContent = `${Data.products.length} snacks`;
    $("#hero-regions").textContent = listJoin(CFG.contact.supplyRegions);
    requestAnimationFrame(() => document.querySelector(".hero").classList.add("is-on"));
  }

  function listJoin(arr) {
    if (arr.length < 2) return arr.join("");
    return `${arr.slice(0, -1).join(", ")} and ${arr[arr.length - 1]}`;
  }

  function renderTicker() {
    const t = $("#ticker-track");
    const names = Data.products.map((p) => `<span>${esc(p.name)}</span><i aria-hidden="true"></i>`).join("");
    t.innerHTML = `<div class="ticker-run">${names}</div><div class="ticker-run" aria-hidden="true">${names}</div>`;
  }

  function renderFeatured() {
    const items = Data.featured();
    new window.Coverflow($("#featured-cf"), items, { label: "Featured snacks", start: 0 });
  }

  function renderCategories() {
    const host = $("#category-sections");
    host.innerHTML = Data.categories
      .map((c, idx) => {
        const items = Data.byCategory(c.id);
        if (!items.length) return "";
        const n = String(idx + 1).padStart(2, "0");
        return `
        <section class="cat-section accent-${c.accent} ${idx % 2 ? "flip" : ""}" aria-labelledby="cat-${c.id}">
          <div class="container cat-grid">
            <div class="cat-copy" data-reveal>
              <span class="cat-num" aria-hidden="true">${n}</span>
              <h2 class="cat-title" id="cat-${c.id}">${esc(c.name)}</h2>
              <p class="cat-desc">${esc(c.description || "")}</p>
              <ul class="cat-names">${items.map((p) => `<li><a href="${Links.product(p)}">${esc(p.name)}</a></li>`).join("")}</ul>
              <a class="btn btn-dark" href="${Links.category(c)}">View all ${items.length} ${I.arrow}</a>
            </div>
            <div class="cat-carousel" data-reveal style="--d:1"><div class="cf-mini" data-cat="${c.id}"></div></div>
          </div>
        </section>`;
      })
      .join("");

    host.querySelectorAll(".cf-mini").forEach((el) => {
      const all = Data.byCategory(el.dataset.cat);
      const featured = all.filter((p) => p.featured);
      const items = (featured.length ? featured : all).slice(0, 3);
      new window.Coverflow(el, items, { label: `${Data.category(el.dataset.cat).name} products`, caption: true, start: items.length > 2 ? 1 : 0 });
    });
  }

  function renderRegions() {
    $("#region-list").innerHTML = CFG.contact.supplyRegions
      .map((r, i) => `<li data-reveal style="--d:${i}">${I.pin}<span>${esc(r)}</span></li>`)
      .join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHero();
    renderTicker();
    renderFeatured();
    renderCategories();
    renderRegions();
    document.querySelectorAll("[data-wa-general]").forEach((a) => (a.href = Links.whatsapp()));
    observeReveals();
  });
})();
