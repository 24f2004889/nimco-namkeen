/* Catalogue page: search + category filter, synced to the URL (?cat=&q=). */
(function () {
  "use strict";
  const { Data, Links, I, esc, $, params, observeReveals, productCard } = window.Nimcos;

  const state = { cat: null, q: "" };

  function readUrl() {
    const p = params();
    const c = Data.category(p.get("cat") || "");
    state.cat = c ? c.id : null;
    state.q = (p.get("q") || "").trim();
  }

  function writeUrl(push) {
    const p = new URLSearchParams();
    if (state.cat) p.set("cat", Data.category(state.cat).slug);
    if (state.q) p.set("q", state.q);
    const qs = p.toString();
    history[push ? "pushState" : "replaceState"](null, "", qs ? `?${qs}` : location.pathname);
  }

  const norm = (s) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

  function matches(p) {
    if (state.cat && p.category !== state.cat) return false;
    if (!state.q) return true;
    const cat = Data.category(p.category);
    const hay = norm(`${p.name} ${cat ? cat.name : ""} ${p.description || ""}`);
    return norm(state.q).split(" ").every((t) => hay.includes(t));
  }

  function renderChips() {
    const chip = (id, label, count, accent) =>
      `<button type="button" class="chip${accent ? ` accent-${accent}` : ""}" data-cat="${id || ""}" aria-pressed="${(state.cat || "") === (id || "")}">${esc(label)} <span>${count}</span></button>`;
    $("#chips").innerHTML =
      chip(null, "All", Data.products.length) +
      Data.categories.map((c) => chip(c.id, c.name, Data.byCategory(c.id).length, c.accent)).join("");
  }

  function renderHead() {
    const c = state.cat ? Data.category(state.cat) : null;
    const hero = $("#catalogue-hero");
    hero.className = `page-hero catalogue-hero${c ? ` accent-${c.accent}` : ""}`;
    $("#catalogue-title").textContent = c ? c.name : "All products";
    $("#catalogue-lede").textContent = c ? c.description || "" : "Every Nimco's snack in one place. Search by name or pick a category.";
    $("#crumb-current").innerHTML = c ? `<a href="products.html">Products</a><span aria-hidden="true">/</span>${esc(c.name)}` : "Products";
    document.title = `${c ? c.name : "Our products"} | Nimcos Foods`;
  }

  function render() {
    const list = Data.products.filter(matches);
    $("#grid").innerHTML = list.map((p, i) => productCard(p, { index: i })).join("");
    $("#empty").hidden = list.length > 0;
    $("#grid").hidden = list.length === 0;
    const c = state.cat ? Data.category(state.cat) : null;
    $("#result-count").textContent =
      `${list.length} ${list.length === 1 ? "product" : "products"}` +
      (c ? ` in ${c.name}` : "") +
      (state.q ? ` for “${state.q}”` : "");
    $("#clear-filters").hidden = !state.cat && !state.q;
    $("#q-clear").hidden = !state.q;
    $("#empty-wa").href = Links.whatsapp(`Hello Nimcos Foods, do you have ${state.q || "this snack"}?`);
    renderChips();
    renderHead();
    syncHeaderActive();
    observeReveals($("#grid"));
  }

  // keep the header dropdown highlight in step with the filter
  function syncHeaderActive() {
    const slug = state.cat ? Data.category(state.cat).slug : null;
    document.querySelectorAll("#dd-products .dd-item, #m-products a").forEach((a) => {
      const u = new URL(a.href, location.href);
      const on = slug ? u.searchParams.get("cat") === slug : false;
      a.classList.toggle("is-active", on);
    });
    const all = document.querySelector("#dd-products .dd-all");
    if (all) all.classList.toggle("is-active", !slug);
  }

  document.addEventListener("DOMContentLoaded", () => {
    readUrl();
    const input = $("#q");
    input.value = state.q;
    $("#q-clear").innerHTML = I.close;
    $(".search-ico").innerHTML = I.search;

    let t;
    input.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => { state.q = input.value.trim(); writeUrl(); render(); }, 120);
    });
    $("#q-clear").addEventListener("click", () => { input.value = ""; state.q = ""; writeUrl(); render(); input.focus(); });
    $("#chips").addEventListener("click", (e) => {
      const b = e.target.closest(".chip");
      if (!b) return;
      state.cat = b.dataset.cat || null;
      writeUrl(true);
      render();
    });
    const reset = () => { state.cat = null; state.q = ""; input.value = ""; writeUrl(); render(); };
    $("#clear-filters").addEventListener("click", reset);
    $("#empty-reset").addEventListener("click", reset);

    // category links in the header should filter in place on this page
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="products.html"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      e.stopPropagation();
      const u = new URL(a.href, location.href);
      const c = Data.category(u.searchParams.get("cat") || "");
      state.cat = c ? c.id : null;
      state.q = "";
      input.value = "";
      writeUrl(true);
      render();
      document.querySelector(".has-dd")?.classList.remove("is-open");
      document.querySelector(".dd-toggle")?.setAttribute("aria-expanded", "false");
      const mb = document.querySelector(".menu-btn");
      if (mb && mb.getAttribute("aria-expanded") === "true") mb.click();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, true);

    window.addEventListener("popstate", () => { readUrl(); input.value = state.q; render(); });
    render();
  });
})();
