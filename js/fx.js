/* DII v5 — interactions: expandable cards, hero spotlight/parallax, magnetic CTA, cursor ring */
(function () {
  "use strict";
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  function ready(f) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", f); else f(); }

  ready(function () {
    /* 1. Expandable cards */
    document.querySelectorAll(".card").forEach(function (card) {
      var list = card.querySelector(".card__list");
      var target = null;
      if (list) target = list;
      else if (page === "advisory.html" && card.querySelector("p") && card.parentElement.className.indexOf("grid") > -1) target = card.querySelector("p");
      if (!target || card.classList.contains("xp")) return;
      var wrap = document.createElement("div"); wrap.className = "xp__body";
      target.parentNode.insertBefore(wrap, target); wrap.appendChild(target);
      card.classList.add("xp"); card.setAttribute("tabindex", "0"); card.setAttribute("role", "button"); card.setAttribute("aria-expanded", "false");
      var ind = document.createElement("span"); ind.className = "xp__ind"; ind.setAttribute("aria-hidden", "true"); ind.textContent = "+";
      card.appendChild(ind);
      function toggle() { var o = card.classList.toggle("is-open"); card.setAttribute("aria-expanded", o ? "true" : "false"); }
      card.addEventListener("click", function (e) { if (e.target.closest("a")) return; toggle(); });
      card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
    });

    /* 2. Hero spotlight + parallax */
    [".hero", ".page-hero"].forEach(function (sel) {
      var h = document.querySelector(sel); if (!h) return;
      var s = document.createElement("div"); s.className = "fx-spot"; s.setAttribute("aria-hidden", "true"); h.insertBefore(s, h.firstChild);
      var art = h.querySelector(".hero-art svg, .page-hero__art svg");
      h.addEventListener("mousemove", function (e) {
        var r = h.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        h.style.setProperty("--hx", (x * 100) + "%"); h.style.setProperty("--hy", (y * 100) + "%");
        if (art) art.style.transform = "translate(" + ((0.5 - x) * 28) + "px," + ((0.5 - y) * 20) + "px)";
      });
      h.addEventListener("mouseleave", function () { if (art) art.style.transform = ""; });
    });

    /* 3. Magnetic CTA buttons */
    document.querySelectorAll(".btn--gold").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.12) + "px," + ((e.clientY - r.top - r.height / 2) * 0.2) + "px)";
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    });

    /* 4. Journey: static (no animation requested) */
    /* 5. Sector chips: click to reveal a short explanation inside the rectangle */
    var SD = {"ar": ["تمويل رأس المال العامل والتوسع بحسب حجم النشاط وتدفقاته النقدية.", "هياكل تمويلية متعددة المراحل للتوسع والاستحواذ والمشاريع الكبيرة.", "حلول تراعي حوكمة الشركة العائلية وخطط الاستدامة والتوسع.", "حلول مرنة لمرحلة النمو، لتمويل التشغيل والتوسع.", "تمويل المشاريع والمستخلصات والعقود، وخطابات الضمان.", "تمويل المعدات ومواد البناء والمشاريع الإنشائية طويلة الأجل.", "تمويل التطوير والأصول العقارية وإعادة هيكلة الالتزامات.", "تمويل التشغيل والتطوير والتجهيز للفنادق والمنشآت السياحية.", "تمويل المنشآت الصحية والأجهزة الطبية ورأس المال العامل.", "تمويل الاستيراد والتصدير والمخزون والاعتمادات المستندية.", "تمويل خطوط الإنتاج والمعدات والمواد الخام.", "تمويل الأساطيل والمستودعات وسلاسل الإمداد.", "تمويل التشغيل والتوسع لمنشآت الخدمات.", "تمويل النمو والتطوير والبنية التقنية لشركات التقنية.", "حلول مرنة لشركات الاستشارات والخدمات المهنية.", "إن لم يكن قطاعك مذكوراً، نقيّم احتياجاتك التمويلية بحسب طبيعة نشاطك."], "en": ["Working-capital and expansion financing matched to your activity and cash flows.", "Multi-stage financing structures for expansion, acquisitions and large projects.", "Solutions that respect family-business governance, continuity and growth plans.", "Flexible solutions for the growth stage: operations and expansion funding.", "Project, progress-billing and contract financing, plus letters of guarantee.", "Equipment, building-materials and long-term construction project financing.", "Development and real-estate asset financing, and obligation restructuring.", "Operating, development and fit-out financing for hotels and tourism venues.", "Financing for healthcare facilities, medical equipment and working capital.", "Import, export, inventory and documentary-credit (LC) financing.", "Production-line, equipment and raw-material financing.", "Fleet, warehouse and supply-chain financing.", "Operating and expansion financing for service businesses.", "Growth, development and technology-infrastructure financing for tech companies.", "Flexible solutions for consultancies and professional-services firms.", "If your sector is not listed, we assess your financing needs by the nature of your activity."]};
    document.querySelectorAll("#sectors .tags li").forEach(function (li, i) {
      var lang = li.closest("[data-lang-block]").getAttribute("data-lang-block");
      var txt = (SD[lang] || [])[Array.prototype.indexOf.call(li.parentNode.children, li)]; if (!txt) return;
      var t = document.createElement("span"); t.className = "chip-t"; t.textContent = li.textContent;
      var d = document.createElement("div"); d.className = "chip-d";
      var inner = document.createElement("div"); inner.className = "chip-d__in";
      var p = document.createElement("p"); p.textContent = txt;
      var a = document.createElement("a"); a.href = "contact.html#assessment"; a.className = "link"; a.textContent = lang === "ar" ? "اطلب تقييماً" : "Request an assessment";
      inner.appendChild(p); inner.appendChild(a); d.appendChild(inner);
      li.textContent = ""; li.appendChild(t); li.appendChild(d);
      li.classList.add("chip-x"); li.setAttribute("tabindex", "0"); li.setAttribute("role", "button"); li.setAttribute("aria-expanded", "false");
      function tg(e) {
        if (e && e.target.closest("a")) return;
        var open = !li.classList.contains("is-open");
        li.parentNode.querySelectorAll(".is-open").forEach(function (o) { o.classList.remove("is-open"); o.setAttribute("aria-expanded", "false"); });
        if (open) { li.classList.add("is-open"); li.setAttribute("aria-expanded", "true"); }
      }
      li.addEventListener("click", tg);
      li.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tg(); } });
    });
  });
})();
