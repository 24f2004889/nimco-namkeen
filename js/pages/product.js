/* Product detail page: product.html?p=<slug> */
(function () {
  "use strict";
  const { CFG, Data, Links, I, esc, $, params, observeReveals, productCard } = window.Nimcos;

  function notFound() {
    $("#product-root").innerHTML = `
      <section class="container notfound">
        <h1 class="page-title">We couldn't find that snack</h1>
        <p class="page-lede">The link may be old. Have a look at the full range instead.</p>
        <a class="btn btn-red" href="products.html">See all products ${I.arrow}</a>
      </section>`;
    document.title = "Product not found | Nimcos Foods";
  }

  function render(p) {
    const cat = Data.category(p.category);
    const siblings = Data.byCategory(p.category);
    const idx = siblings.indexOf(p);
    const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
    const next = siblings[(idx + 1) % siblings.length];

    document.title = `${p.name} | Nimcos Foods`;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", `${p.name} by Nimco's. ${p.description} Enquire on WhatsApp.`);

    const facts = [
      cat && ["Category", `<a href="${Links.category(cat)}">${esc(cat.name)}</a>`],
      p.mrp && ["MRP", `${esc(p.mrp)} <small>(as printed on pack)</small>`],
      p.packSize && ["Pack size", esc(p.packSize)],
      p.packNote && ["On the pack", `“${esc(p.packNote)}”`]
    ].filter(Boolean);

    $("#product-root").innerHTML = `
      <section class="pd accent-${cat ? cat.accent : "mango"}">
        <div class="container">
          <nav class="crumbs" aria-label="Breadcrumb">
            <a href="index.html">Home</a><span aria-hidden="true">/</span>
            <a href="products.html">Products</a><span aria-hidden="true">/</span>
            ${cat ? `<a href="${Links.category(cat)}">${esc(cat.name)}</a><span aria-hidden="true">/</span>` : ""}
            <span aria-current="page">${esc(p.name)}</span>
          </nav>
          <div class="pd-grid">
            <div class="pd-media">
              <div class="pd-stage">
                <img src="${p.image}" alt="${esc(p.name)} pack, front" width="900" height="1100">
              </div>
              ${siblings.length > 1 ? `
              <div class="pd-switch">
                <a href="${Links.product(prev)}" aria-label="Previous: ${esc(prev.name)}">${I.chevronLeft}</a>
                <span>${idx + 1} / ${siblings.length} in ${cat ? esc(cat.name) : "range"}</span>
                <a href="${Links.product(next)}" aria-label="Next: ${esc(next.name)}">${I.chevronRight}</a>
              </div>` : ""}
            </div>
            <div class="pd-info">
              <p class="eyebrow">${cat ? esc(cat.name) : ""}</p>
              <h1 class="pd-name">${esc(p.name)}</h1>
              ${p.description ? `<p class="pd-desc">${esc(p.description)}</p>` : ""}
              <dl class="pd-facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
              <div class="pd-actions">
                <a class="btn btn-wa btn-lg" href="${Links.whatsappProduct(p)}" target="_blank" rel="noopener">${I.whatsapp} Enquire about this product</a>
                <a class="btn btn-ghost btn-lg" href="${Links.enquiryForm(p)}">Use the enquiry form</a>
              </div>
              <p class="pd-call">Prefer to talk? Call customer care on <a href="${Links.tel()}">${esc(CFG.contact.customerCareDisplay)}</a>.</p>
            </div>
          </div>
        </div>
      </section>`;

    const others = siblings.filter((x) => x !== p);
    const fill = others.length >= 3 ? others : others.concat(Data.products.filter((x) => x.category !== p.category).slice(0, 4 - others.length));
    if (fill.length) {
      $("#related").hidden = false;
      $("#related-title").textContent = others.length ? `More ${cat ? cat.name.toLowerCase() : "snacks"}` : "You might also like";
      $("#related-all").href = cat ? Links.category(cat) : "products.html";
      $("#related-all").innerHTML = `View all ${I.arrow}`;
      $("#related-grid").innerHTML = fill.slice(0, 4).map((x, i) => productCard(x, { index: i })).join("");
    }
    observeReveals();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const p = Data.product(params().get("p") || "");
    p ? render(p) : notFound();
  });
})();
