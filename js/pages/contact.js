/*
 * Contact page and enquiry form.
 * With no backend configured, the form builds a message and opens WhatsApp or email.
 * If SITE_CONFIG.enquiry.endpoint is set, it POSTs JSON there instead and only
 * reports success when the server answers OK.
 */
(function () {
  "use strict";
  const { CFG, Data, Links, I, esc, $, params } = window.Nimcos;
  const C = CFG.contact;
  const STATES = C.supplyRegions.concat(["Other"]);

  function renderCards() {
    $("#contact-cards").innerHTML = `
      <a class="c-card c-call" href="${Links.tel()}">
        <span class="c-ico">${I.phone}</span>
        <span><span class="c-label">Customer care</span><span class="c-value">${esc(C.customerCareDisplay)}</span><span class="c-hint">Tap to call</span></span>
      </a>
      <a class="c-card c-wa" href="${Links.whatsapp()}" target="_blank" rel="noopener">
        <span class="c-ico">${I.whatsapp}</span>
        <span><span class="c-label">WhatsApp</span><span class="c-value">${esc(C.whatsappDisplay)}</span><span class="c-hint">Chat with us</span></span>
      </a>
      <a class="c-card c-mail" href="${Links.mail()}">
        <span class="c-ico">${I.mail}</span>
        <span><span class="c-label">Email</span><span class="c-value c-email">${esc(C.email)}</span><span class="c-hint">Write to us any time</span></span>
      </a>
      <div class="c-card c-regions">
        <span class="c-ico">${I.pin}</span>
        <span><span class="c-label">We supply in</span>
          <span class="c-tags">${C.supplyRegions.map((r) => `<span>${esc(r)}</span>`).join("")}</span></span>
      </div>
      <div class="c-social">
        <a href="${C.instagram}" target="_blank" rel="noopener">${I.instagram} Instagram</a>
        <a href="${C.facebook}" target="_blank" rel="noopener">${I.facebook} Facebook</a>
      </div>`;
  }

  function fillSelects() {
    const pre = params().get("product");
    const opts = [`<option value="">Select a product</option>`, `<option value="General enquiry">General enquiry</option>`, `<option value="Bulk / distributor enquiry">Bulk or distributor enquiry</option>`]
      .concat(
        Data.categories.map(
          (c) =>
            `<optgroup label="${esc(c.name)}">${Data.byCategory(c.id)
              .map((p) => `<option value="${esc(p.name)}"${p.slug === pre ? " selected" : ""}>${esc(p.name)}</option>`)
              .join("")}</optgroup>`
        )
      );
    $("#f-product").innerHTML = opts.join("");
    $("#f-state").innerHTML = `<option value="">Select state</option>` + STATES.map((s) => `<option>${esc(s)}</option>`).join("");

    const p = pre && Data.product(pre);
    if (p) {
      $("#f-msg").value = `I would like to know more about ${p.name}.`;
      $("#form-intro").insertAdjacentHTML(
        "afterend",
        `<p class="prefill-note">${I.arrow} Enquiring about <strong>${esc(p.name)}</strong></p>`
      );
    }
  }

  /* ---------- validation ---------- */
  const rules = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    mobile: (v) => {
      const d = v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
      if (!d) return "Please enter your mobile number.";
      return /^[6-9]\d{9}$/.test(d) ? "" : "Enter a 10-digit mobile number, e.g. 98765 43210.";
    },
    email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "This email doesn't look right. Check it or leave it empty."),
    product: (v) => (v ? "" : "Pick a product, or choose General enquiry."),
    city: (v) => (v.trim().length >= 2 ? "" : "Please enter your city."),
    state: (v) => (v ? "" : "Please select your state."),
    message: (v) => (v.trim().length >= 5 ? "" : "Please add a short message.")
  };
  const errId = { name: "e-name", mobile: "e-mobile", email: "e-email", product: "e-product", city: "e-city", state: "e-state", message: "e-msg" };

  function check(form, name) {
    const el = form.elements[name];
    const msg = rules[name](el.value);
    const err = document.getElementById(errId[name]);
    err.textContent = msg;
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    el.closest(".field").classList.toggle("has-error", !!msg);
    return !msg;
  }

  function validate(form) {
    let firstBad = null;
    Object.keys(rules).forEach((k) => { if (!check(form, k) && !firstBad) firstBad = form.elements[k]; });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  function collect(form) {
    const f = form.elements;
    const mobile = f.mobile.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    return {
      name: f.name.value.trim(),
      mobile,
      email: f.email.value.trim(),
      product: f.product.value,
      quantity: f.quantity.value.trim(),
      city: f.city.value.trim(),
      state: f.state.value,
      message: f.message.value.trim()
    };
  }

  function asText(d) {
    return [
      "Hello Nimcos Foods, I have an enquiry.",
      "",
      `Name: ${d.name}`,
      `Mobile: +91 ${d.mobile}`,
      d.email ? `Email: ${d.email}` : null,
      `Product: ${d.product}`,
      d.quantity ? `Quantity: ${d.quantity}` : null,
      `City: ${d.city}, ${d.state}`,
      "",
      d.message
    ]
      .filter((x) => x !== null)
      .join("\n");
  }

  function status(html, kind) {
    const s = $("#form-status");
    s.className = `form-status ${kind || ""}`;
    s.innerHTML = html;
  }

  function setupForm() {
    const form = $("#enquiry-form");
    const endpoint = (CFG.enquiry.endpoint || "").trim();
    const actions = $("#form-actions");

    if (endpoint) {
      actions.innerHTML = `<button class="btn btn-red btn-lg" type="submit" data-via="server">Send enquiry</button>`;
      $("#form-intro").textContent = "Fill this in and we'll get back to you. You can also reach us on WhatsApp.";
    } else {
      actions.innerHTML = `
        <button class="btn btn-wa btn-lg" type="submit" data-via="whatsapp">${I.whatsapp} Send on WhatsApp</button>
        <button class="btn btn-ghost btn-lg" type="submit" data-via="email">${I.mail} Send by email</button>`;
    }

    // live re-validation once a field has been touched
    Object.keys(rules).forEach((k) => {
      const el = form.elements[k];
      el.addEventListener("blur", () => { if (el.value || el.getAttribute("aria-invalid")) check(form, k); });
      el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(form, k); });
      el.addEventListener("change", () => { if (el.getAttribute("aria-invalid") === "true") check(form, k); });
    });

    let via = endpoint ? "server" : "whatsapp";
    actions.addEventListener("click", (e) => { const b = e.target.closest("[data-via]"); if (b) via = b.dataset.via; });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status("");
      if (form.elements.company_website.value) return; // bot
      if (!validate(form)) {
        status("Please fix the highlighted fields.", "is-error");
        return;
      }
      const data = collect(form);
      const text = asText(data);

      if (via === "whatsapp") {
        const url = Links.whatsapp(text);
        // window.open with "noopener" always returns null, so detach the opener manually
        const w = window.open(url, "_blank");
        if (w) { try { w.opener = null; } catch (_) {} } else { location.href = url; }
        status(
          `WhatsApp is opening with your enquiry. <strong>Press send in WhatsApp</strong> to deliver it. If nothing opened, <a href="${esc(url)}" target="_blank" rel="noopener">tap here</a>.`,
          "is-info"
        );
        return;
      }

      if (via === "email") {
        const url = Links.mail(`Enquiry: ${data.product} (${data.city})`, text);
        location.href = url;
        status(
          `Your email app should open with the enquiry filled in. <strong>Press send there</strong> to deliver it. No email app? Write to <a href="mailto:${esc(C.email)}">${esc(C.email)}</a> or use WhatsApp.`,
          "is-info"
        );
        return;
      }

      // server mode
      const btn = actions.querySelector("button");
      btn.disabled = true;
      btn.classList.add("is-loading");
      btn.textContent = "Sending…";
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.assign({ source: "nimcos-website" }, data))
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        status("Thank you. Your enquiry has reached us and we'll get back to you soon.", "is-success");
      } catch (err) {
        status(
          `Sorry, we couldn't send that right now. Please <a href="${esc(Links.whatsapp(text))}" target="_blank" rel="noopener">send it on WhatsApp</a> or call ${esc(C.customerCareDisplay)}.`,
          "is-error"
        );
      } finally {
        btn.disabled = false;
        btn.classList.remove("is-loading");
        btn.textContent = "Send enquiry";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderCards();
    fillSelects();
    setupForm();
    if (location.hash === "#enquiry" && params().get("product")) {
      setTimeout(() => $("#f-name").focus({ preventScroll: true }), 400);
    }
  });
})();
