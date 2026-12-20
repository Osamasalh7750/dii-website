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

    /* 6. v6: hero wordmark, roadmap journey, expanding panels */
    var heroEl = document.querySelector(".hero");
    if (heroEl && !heroEl.querySelector(".hero-word")) { var hw = document.createElement("div"); hw.className = "hero-word"; hw.setAttribute("aria-hidden", "true"); hw.innerHTML = "<span>DII</span>"; heroEl.insertBefore(hw, heroEl.firstChild); }

    var jr = document.querySelector(".journey");
    if (jr && !jr.classList.contains("rm")) {
      jr.classList.add("rm");
      var items2 = jr.querySelectorAll("li"), N = items2.length;
      var X = [125, 375, 625, 875], Y = [150, 70, 135, 45];
      var P = [[0, 205]].concat(X.map(function (x, i) { return [x, Y[i]]; }), [[1000, 8]]);
      var d = "M" + P[0][0] + " " + P[0][1];
      for (var k = 0; k < P.length - 1; k++) {
        var p0 = P[k - 1] || P[k], p1 = P[k], p2 = P[k + 1], p3 = P[k + 2] || p2;
        d += " C" + (p1[0] + (p2[0] - p0[0]) / 6) + " " + (p1[1] + (p2[1] - p0[1]) / 6) + "," + (p2[0] - (p3[0] - p1[0]) / 6) + " " + (p2[1] - (p3[1] - p1[1]) / 6) + "," + p2[0] + " " + p2[1];
      }
      var NS = "http://www.w3.org/2000/svg";
      var svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "rm__svg"); svg.setAttribute("viewBox", "0 0 1000 250"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = '<defs><linearGradient id="rmg" x1="0" x2="1"><stop offset="0" stop-color="#C5A46D"/><stop offset="1" stop-color="#8FA9CF"/></linearGradient></defs><path class="rm__ahead" d="' + d + '"/><path class="rm__trail" d="' + d + '"/>';
      jr.insertBefore(svg, jr.firstChild);
      var trail = svg.querySelector(".rm__trail"), L = trail.getTotalLength();
      trail.style.strokeDasharray = L; trail.style.strokeDashoffset = L;
      items2.forEach(function (li, i) { li.style.insetInlineStart = (X[i] / 10) + "%"; li.style.top = Y[i] + "px"; });
      var ship = document.createElement("div"); ship.className = "rm__ship"; ship.setAttribute("aria-hidden", "true");
      ship.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 11.5L21 3l-6.5 18-3.2-7.3z" fill="#E4CD9F" stroke="#0A1322" stroke-width="1.4" stroke-linejoin="round"/></svg>';
      jr.appendChild(ship);
      var rtl = function () { return document.documentElement.getAttribute("dir") === "rtl"; };
      var cur = 0, tgt = 0, raf = 0;
      function target() { var r = jr.getBoundingClientRect(), vh = window.innerHeight; tgt = Math.max(0, Math.min(1, (vh * 0.88 - r.top) / (vh * 0.5))); if (!raf) raf = requestAnimationFrame(step); }
      function step() {
        raf = 0; cur += (tgt - cur) * 0.12; if (Math.abs(tgt - cur) < 0.001) cur = tgt;
        var w = jr.clientWidth, pt = trail.getPointAtLength(L * cur), pt2 = trail.getPointAtLength(Math.min(L, L * cur + 2));
        var dx = (pt2.x - pt.x) * w / 1000, dy = pt2.y - pt.y, ang = Math.atan2(dy, rtl() ? -dx : dx) * 180 / Math.PI;
        var px = rtl() ? w - pt.x * w / 1000 : pt.x * w / 1000;
        ship.style.transform = "translate(" + px + "px," + pt.y + "px) rotate(" + ang + "deg)";
        ship.style.opacity = cur > 0.005 ? 1 : 0;
        trail.style.strokeDashoffset = L * (1 - cur);
        items2.forEach(function (li, i) { li.classList.toggle("is-on", i === 0 ? cur > 0.02 : sectionPassed(i)); });
        if (cur !== tgt) raf = requestAnimationFrame(step);
      }
      /* node i is on when the ship has travelled past its x position */
      function sectionPassed(i) { var w = jr.clientWidth, pt = trail.getPointAtLength(L * cur); return pt.x >= X[i] - 6; }
      window.addEventListener("scroll", target, { passive: true }); window.addEventListener("resize", target); target();
    }

    var sr = document.querySelectorAll(".solidx .solrow");
    if (sr.length) {
      var cont = sr[0].parentNode, CATS = ["corp", "trade", "asset", "growth", "restr", "indiv"];
      var CP = (window.__DII_CATPH) || {};
      cont.classList.add("panels"); cont.closest(".solidx").classList.add("panels-on");
      sr.forEach(function (a, i) {
        var u = CP[CATS[i]]; if (u) a.style.setProperty("--photo", "url('" + new URL(u, document.baseURI).href + "')");
        a.addEventListener("mouseenter", function () { sr.forEach(function (o) { o.classList.remove("is-active"); }); a.classList.add("is-active"); });
        a.addEventListener("focus", function () { sr.forEach(function (o) { o.classList.remove("is-active"); }); a.classList.add("is-active"); });
      });
      sr[0].classList.add("is-active");
    }

    /* 7. v6 on inner pages: page-hero wordmark + sector ticker before the footer */
    var ph = document.querySelector(".page-hero");
    if (ph && !ph.querySelector(".hero-word")) { var w2 = document.createElement("div"); w2.className = "hero-word"; w2.setAttribute("aria-hidden", "true"); w2.innerHTML = "<span>DII</span>"; ph.insertBefore(w2, ph.firstChild); }

    /* 8. v8 motions: dark sections drop down like a curtain as they enter; headline mask-reveal is CSS */
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var drops = [].slice.call(document.querySelectorAll(".sec--dark, .sec--midnight"));
    if (drops.length && !reduce) {
      var tk = false;
      var run = function () {
        tk = false; var vh = window.innerHeight;
        drops.forEach(function (el) {
          var r = el.getBoundingClientRect();
          var p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.7)));
          if (el.previousElementSibling && /sec--(dark|midnight)/.test(el.previousElementSibling.className)) p = 1;
          if (p >= 1) el.style.removeProperty("clip-path");
          else el.style.setProperty("clip-path", "inset(0 0 " + ((1 - p) * 100) + "% 0 round 0 0 60px 60px)", "important");
        });
      };
      window.addEventListener("scroll", function () { if (!tk) { tk = true; requestAnimationFrame(run); } }, { passive: true });
      window.addEventListener("resize", run); run();
    }

    /* 9. soft blur patches behind text (graded ellipses, no hard box) */
    var hosts = [].slice.call(document.querySelectorAll(".hero__in > div:first-child, .page-hero .wrap, .footer__grid > div, .panels .solrow__t"));
    hosts.forEach(function (h) {
      if (h.querySelector(":scope > .bl")) return;
      h.classList.add("bl-host"); if (h.matches(".page-hero .wrap")) h.classList.add("bl-ph");
      for (var k = 1; k <= 3; k++) { var b = document.createElement("span"); b.className = "bl bl" + k; b.setAttribute("aria-hidden", "true"); h.insertBefore(b, h.firstChild); }
    });

    /* 10. timeline track ends exactly at node 06 (no line below the last step) */
    (function () {
      var tl = document.getElementById("howTimeline"); if (!tl) return;
      var tr = tl.querySelector(".timeline__track"); if (!tr) return;
      function fit() {
        var nodes = tl.querySelectorAll(".tl-node"); if (nodes.length < 2) return;
        var t0 = tl.getBoundingClientRect().top, a = nodes[0].getBoundingClientRect(), z = nodes[nodes.length - 1].getBoundingClientRect();
        var top = a.top + a.height / 2 - t0, bot = z.top + z.height / 2 - t0;
        tr.style.top = top + "px"; tr.style.bottom = "auto"; tr.style.height = Math.max(0, bot - top) + "px";
      }
      fit(); window.addEventListener("load", fit); window.addEventListener("resize", fit); setTimeout(fit, 400);
      if (window.ResizeObserver) new ResizeObserver(fit).observe(tl);
    })();
  });
})();
