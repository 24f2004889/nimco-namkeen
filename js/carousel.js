/*
 * Centre-focus product carousel ("coverflow").
 * Usage: new Coverflow(element, products, { label: "Featured snacks", caption: true })
 * Supports arrows, swipe/drag, keyboard (left/right), dots and click-to-focus.
 */
(function () {
  "use strict";
  const { Data, Links, I, esc } = window.Nimcos;

  class Coverflow {
    constructor(root, items, opts = {}) {
      this.root = root;
      this.items = items;
      this.opts = Object.assign({ label: "Products", caption: true, start: 0 }, opts);
      this.n = items.length;
      this.active = Math.min(this.opts.start, this.n - 1);
      if (!this.n) return;
      this.build();
      this.layout();
      this.bind();
    }

    build() {
      const { label } = this.opts;
      this.root.classList.add("cf");
      this.root.setAttribute("role", "region");
      this.root.setAttribute("aria-roledescription", "carousel");
      this.root.setAttribute("aria-label", label);
      this.root.innerHTML = `
        <div class="cf-stage" tabindex="0" aria-label="${esc(label)}. Use left and right arrow keys to browse.">
          ${this.items
            .map(
              (p, i) => `
            <a class="cf-slide" href="${Links.product(p)}" data-i="${i}" aria-label="${esc(p.name)}" draggable="false">
              <img src="${p.image}" alt="${esc(p.name)} pack" width="900" height="1100" draggable="false" ${i === this.active ? "" : 'loading="lazy"'}>
            </a>`
            )
            .join("")}
        </div>
        ${this.n > 1 ? `
        <button class="cf-arrow cf-prev" type="button" aria-label="Previous product">${I.chevronLeft}</button>
        <button class="cf-arrow cf-next" type="button" aria-label="Next product">${I.chevronRight}</button>` : ""}
        ${this.opts.caption ? `<div class="cf-caption" aria-live="polite"></div>` : ""}
        ${this.n > 1 ? `<div class="cf-dots" role="group" aria-label="Choose product">${this.items
          .map((p, i) => `<button type="button" class="cf-dot" aria-label="Show ${esc(p.name)}" data-i="${i}"></button>`)
          .join("")}</div>` : ""}`;
      this.stage = this.root.querySelector(".cf-stage");
      this.slides = [...this.root.querySelectorAll(".cf-slide")];
      this.dots = [...this.root.querySelectorAll(".cf-dot")];
      this.caption = this.root.querySelector(".cf-caption");
    }

    offset(i) {
      let o = (((i - this.active) % this.n) + this.n) % this.n;
      if (o > this.n / 2) o -= this.n;
      // with an even count, keep the item exactly opposite on the right
      if (this.n % 2 === 0 && o === -this.n / 2) o = this.n / 2;
      return o;
    }

    layout(dragPx = 0) {
      const w = this.stage.clientWidth;
      const narrow = w < 560;
      const slideW = this.slides[0].offsetWidth || 280;
      const gap = narrow ? slideW * 0.62 : Math.min(slideW * 0.78, w * 0.28);
      const dragShift = dragPx / gap;

      this.slides.forEach((s, i) => {
        const o = this.offset(i) + dragShift;
        const a = Math.abs(o);
        const scale = Math.max(0.5, 1 - a * 0.24);
        const x = o * gap;
        const opacity = a > 2.2 ? 0 : a > 1.2 ? Math.max(0, 1 - (a - 1) * 0.75) : 1 - a * 0.25;
        const blur = narrow ? 0 : Math.min(a * 2.2, 5);
        s.style.transform = `translate(-50%, -50%) translateX(${x}px) scale(${scale})`;
        s.style.opacity = opacity;
        s.style.filter = blur ? `blur(${blur}px) saturate(${1 - Math.min(a, 1) * 0.15})` : "none";
        s.style.zIndex = String(100 - Math.round(a * 10));
        const isActive = Math.round(this.offset(i)) === 0;
        s.classList.toggle("is-active", isActive);
        s.tabIndex = isActive ? 0 : -1;
        s.setAttribute("aria-hidden", isActive ? "false" : "true");
        s.style.pointerEvents = a > 1.5 ? "none" : "auto";
      });
      this.dots.forEach((d, i) => d.setAttribute("aria-current", i === this.active ? "true" : "false"));
      if (!dragPx) this.renderCaption();
    }

    renderCaption() {
      if (!this.caption) return;
      const p = this.items[this.active];
      if (this._captionFor === p.slug) return;
      this._captionFor = p.slug;
      const cat = Data.category(p.category);
      this.caption.innerHTML = `
        <div class="cf-cap-inner">
          <p class="cf-cap-cat">${cat ? esc(cat.name) : ""}${p.mrp ? ` · ${esc(p.mrp)} pack` : ""}</p>
          <h3 class="cf-cap-name"><a href="${Links.product(p)}">${esc(p.name)}</a></h3>
          <p class="cf-cap-desc">${esc(p.description)}</p>
          <div class="cf-cap-actions">
            <a class="btn btn-wa btn-sm" href="${Links.whatsappProduct(p)}" target="_blank" rel="noopener">${I.whatsapp} Enquire on WhatsApp</a>
            <a class="link-more" href="${Links.product(p)}">View details ${I.arrow}</a>
          </div>
        </div>`;
      this.caption.classList.remove("swap");
      void this.caption.offsetWidth;
      this.caption.classList.add("swap");
    }

    go(i) {
      this.active = ((i % this.n) + this.n) % this.n;
      this.layout();
    }

    bind() {
      if (this.n < 2) { this.slides[0].style.transform = "translate(-50%,-50%)"; return; }
      this.root.querySelector(".cf-prev").addEventListener("click", () => this.go(this.active - 1));
      this.root.querySelector(".cf-next").addEventListener("click", () => this.go(this.active + 1));
      this.dots.forEach((d) => d.addEventListener("click", () => this.go(+d.dataset.i)));
      this.stage.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); this.go(this.active - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); this.go(this.active + 1); }
      });

      // click a side product to bring it to the centre
      this.slides.forEach((s) =>
        s.addEventListener("click", (e) => {
          if (this.dragged) { e.preventDefault(); return; }
          const i = +s.dataset.i;
          if (i !== this.active) { e.preventDefault(); this.go(i); }
        })
      );

      // swipe / drag
      let startX = 0, startY = 0, dx = 0, tracking = false, decided = false, horizontal = false, pid = null;
      this.stage.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        tracking = true; decided = false; horizontal = false; dx = 0; this.dragged = false;
        startX = e.clientX; startY = e.clientY; pid = e.pointerId;
      });
      this.stage.addEventListener("pointermove", (e) => {
        if (!tracking || e.pointerId !== pid) return;
        const mx = e.clientX - startX, my = e.clientY - startY;
        if (!decided && (Math.abs(mx) > 8 || Math.abs(my) > 8)) {
          decided = true;
          horizontal = Math.abs(mx) > Math.abs(my);
          if (horizontal) { this.root.classList.add("is-dragging"); try { this.stage.setPointerCapture(pid); } catch (_) {} }
          else tracking = false;
        }
        if (horizontal) { dx = mx; this.dragged = Math.abs(dx) > 6; this.layout(dx); }
      });
      const end = () => {
        if (!tracking) return;
        tracking = false;
        this.root.classList.remove("is-dragging");
        if (horizontal) {
          const slideW = this.slides[0].offsetWidth || 280;
          const steps = Math.abs(dx) > 40 ? Math.max(1, Math.round(Math.abs(dx) / (slideW * 0.7))) : 0;
          if (steps) this.go(this.active + (dx < 0 ? steps : -steps));
          else this.layout();
        }
        setTimeout(() => (this.dragged = false), 0);
      };
      this.stage.addEventListener("pointerup", end);
      this.stage.addEventListener("pointercancel", end);
      this.stage.addEventListener("lostpointercapture", end);

      let rt;
      window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => this.layout(), 80); });
      // images may change slide width once loaded
      this.slides.forEach((s) => s.querySelector("img").addEventListener("load", () => this.layout(), { once: true }));
    }
  }

  window.Coverflow = Coverflow;
})();
