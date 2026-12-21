/* DII v4 — generated finance illustrations (no photographs).
   Pure inline SVG: charts, coins, accounts, bank — decorative only. */
(function () {
  "use strict";
  var uid = 0;
  var E = "#C5A46D", EL = "#E4CD9F", G = "#8FA9CF", GL = "#B5C7E2", S = "#6E8DB8", W = "#FFFFFF";

  function defs(p) {
    return '<defs>' +
      '<linearGradient id="' + p + 'e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + EL + '"/><stop offset="1" stop-color="' + E + '"/></linearGradient>' +
      '<linearGradient id="' + p + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + GL + '"/><stop offset="1" stop-color="' + G + '"/></linearGradient>' +
      '<linearGradient id="' + p + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + E + '" stop-opacity=".45"/><stop offset="1" stop-color="' + E + '" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="' + p + 'p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>' +
      '</defs>';
  }
  function panel(x, y, w, h, p, r) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 26) + '" fill="url(#' + p + 'p)" stroke="#fff" stroke-opacity=".22"/>';
  }
  function gridlines(x, y, w, h, n) {
    var s = "";
    for (var i = 0; i <= n; i++) {
      var yy = y + (h / n) * i;
      s += '<line x1="' + x + '" y1="' + yy + '" x2="' + (x + w) + '" y2="' + yy + '" stroke="#fff" stroke-opacity=".12" stroke-dasharray="4 6"/>';
    }
    return s;
  }
  function coin(cx, cy, r, p) {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 8) + '" rx="' + r + '" ry="' + (r * 0.42) + '" fill="#8C6B35"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r + '" ry="' + (r * 0.42) + '" fill="url(#' + p + 'e)"/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.62) + '" ry="' + (r * 0.24) + '" fill="none" stroke="#8C6B35" stroke-opacity=".55" stroke-width="2"/>';
  }
  function coinStack(cx, cy, r, n, p) {
    var s = "";
    for (var i = 0; i < n; i++) s += coin(cx, cy - i * 14, r, p);
    return s;
  }
  function bars(x, y, w, h, vals, p, gold) {
    var n = vals.length, bw = w / (n * 1.6), gap = (w - bw * n) / (n - 1), s = "";
    for (var i = 0; i < n; i++) {
      var bh = h * vals[i], bx = x + i * (bw + gap);
      s += '<rect class="bar" style="animation-delay:' + (0.15 * i + 0.3) + 's" x="' + bx + '" y="' + (y + h - bh) + '" width="' + bw + '" height="' + bh + '" rx="' + (bw / 2.6) + '" fill="url(#' + p + (gold && i === n - 1 ? 'g' : 'e') + ')"/>';
    }
    return s;
  }
  function donut(cx, cy, r, p) {
    var c = 2 * Math.PI * r;
    function seg(frac, off, col) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="20" stroke-linecap="round" stroke-dasharray="' + (c * frac - 8) + ' ' + c + '" stroke-dashoffset="' + (-c * off) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="20"/>' +
      seg(0.5, 0, E) + seg(0.28, 0.5, G) + seg(0.16, 0.78, S);
  }
  function line(pts, p, cls) {
    var d = "M" + pts.map(function (a) { return a[0] + " " + a[1]; }).join(" L");
    return '<path class="' + (cls || "dl") + '" d="' + d + '" fill="none" stroke="' + EL + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function area(pts, base, p) {
    var d = "M" + pts[0][0] + " " + base + " L" + pts.map(function (a) { return a[0] + " " + a[1]; }).join(" L") + " L" + pts[pts.length - 1][0] + " " + base + " Z";
    return '<path d="' + d + '" fill="url(#' + p + 'a)"/>';
  }
  function dots(pts, col) {
    return pts.map(function (a) { return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="#0A1322" stroke="' + col + '" stroke-width="4"/>'; }).join("");
  }
  function arrowBadge(cx, cy, p) {
    return '<g><circle cx="' + cx + '" cy="' + cy + '" r="34" fill="url(#' + p + 'e)"/><path d="M' + (cx - 12) + ' ' + (cy + 10) + 'L' + (cx + 12) + ' ' + (cy - 10) + 'M' + (cx + 1) + ' ' + (cy - 11) + 'H' + (cx + 13) + 'V' + (cy + 1) + '" fill="none" stroke="#0A1322" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function shield(cx, cy, p) {
    return '<g><path d="M' + cx + ' ' + (cy - 38) + 'l34 13v26c0 22-15 36-34 42-19-6-34-20-34-42v-26z" fill="url(#' + p + 'e)"/><path d="M' + (cx - 16) + ' ' + cy + 'l11 11 22-24" fill="none" stroke="#0A1322" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  function candles(x, y, w, h, p) {
    var data = [[.55, .3, .62, .22], [.48, .22, .5, .3], [.6, .35, .68, .28], [.5, .3, .52, .38], [.66, .4, .74, .34], [.58, .32, .62, .44], [.72, .46, .8, .4], [.66, .38, .7, .5], [.8, .54, .88, .48], [.74, .5, .78, .58], [.88, .6, .94, .54], [.82, .56, .86, .66]];
    var n = data.length, cw = w / (n * 1.9), gap = (w - cw * n) / (n - 1), s = "";
    for (var i = 0; i < n; i++) {
      var d = data[i], cx = x + i * (cw + gap) + cw / 2, up = i % 3 !== 1, col = up ? E : G;
      var top = y + h - d[2] * h, bot = y + h - d[3] * h, bt = y + h - Math.max(d[0], d[1]) * h, bb = y + h - Math.min(d[0], d[1]) * h;
      s += '<line x1="' + cx + '" y1="' + top + '" x2="' + cx + '" y2="' + bot + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect class="bar" style="animation-delay:' + (i * 0.1 + 0.3) + 's" x="' + (cx - cw / 2) + '" y="' + bt + '" width="' + cw + '" height="' + Math.max(8, bb - bt) + '" rx="4" fill="' + col + '"/>';
    }
    return s;
  }

  /* ---- Composite illustrations ---- */
  var ill = {};

  ill.hero = function () {
    var p = "h" + (++uid);
    var pts = [[270, 420], [350, 388], [430, 402], [510, 330], [590, 350], [670, 262], [750, 210]];
    return '<svg viewBox="0 0 900 700" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + defs(p) +
      '<g class="fl3">' + panel(210, 130, 610, 400, p, 34) + gridlines(250, 190, 530, 280, 5) +
      area(pts, 470, p) + line(pts, p) + dots([pts[3], pts[6]], EL) +
      bars(262, 400, 190, 70, [0.5, 0.75, 0.4, 0.9, 0.6, 1], p, true) +
      '<circle cx="262" cy="166" r="9" fill="' + E + '"/><rect x="284" y="159" width="96" height="14" rx="7" fill="#fff" fill-opacity=".28"/><rect x="640" y="159" width="124" height="14" rx="7" fill="#fff" fill-opacity=".16"/>' +
      '</g>' +
      '<g class="fl2">' + panel(70, 360, 240, 250, p, 30) + donut(190, 470, 56, p) +
      '<rect x="112" y="548" width="76" height="12" rx="6" fill="#fff" fill-opacity=".3"/><rect x="112" y="570" width="120" height="10" rx="5" fill="#fff" fill-opacity=".16"/></g>' +
      '<g class="fl">' + panel(650, 40, 190, 92, p, 26) + '<path d="M676 100l24-26 20 16 34-38" fill="none" stroke="' + GL + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="742" y="66" width="70" height="10" rx="5" fill="#fff" fill-opacity=".35"/><rect x="742" y="88" width="48" height="8" rx="4" fill="#fff" fill-opacity=".2"/></g>' +
      '<g class="fl2">' + coinStack(742, 640, 62, 5, p) + '</g>' +
      '<g class="fl">' + coin(560, 600, 40, p) + coin(560, 584, 40, p) + '</g>' +
      '<g class="fl3">' + shield(120, 250, p) + '</g>' +
      '<g class="fl">' + arrowBadge(836, 330, p) + '</g>' +
      '<circle class="pls" cx="880" cy="500" r="9" fill="' + S + '"/><circle class="pls" cx="40" cy="170" r="7" fill="' + G + '"/><circle class="pls" cx="430" cy="70" r="6" fill="' + E + '"/>' +
      '</svg>';
  };

  ill.growth = function () {
    var p = "g" + (++uid);
    var pts = [[70, 280], [150, 250], [230, 262], [310, 196], [390, 214], [470, 130], [540, 92]];
    return '<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + defs(p) +
      panel(30, 30, 540, 330, p, 28) + gridlines(60, 70, 480, 240, 4) +
      bars(70, 150, 400, 160, [0.35, 0.5, 0.42, 0.66, 0.58, 0.82, 1], p, true) +
      area(pts, 310, p) + line(pts, p) + dots([pts[3], pts[6]], EL) +
      '<g class="fl">' + arrowBadge(520, 70, p) + '</g><g class="fl2">' + coinStack(500, 370, 44, 4, p) + '</g></svg>';
  };

  ill.ledger = function () {
    var p = "l" + (++uid), rows = "";
    for (var i = 0; i < 4; i++) {
      var y = 118 + i * 58, col = i % 2 ? G : E;
      rows += '<circle cx="82" cy="' + (y + 16) + '" r="16" fill="' + col + '" fill-opacity=".9"/><rect x="112" y="' + (y + 6) + '" width="' + (120 + (i * 31) % 70) + '" height="11" rx="5.5" fill="#fff" fill-opacity=".34"/><rect x="112" y="' + (y + 24) + '" width="' + (80 + (i * 23) % 40) + '" height="8" rx="4" fill="#fff" fill-opacity=".16"/><rect x="290" y="' + (y + 10) + '" width="60" height="12" rx="6" fill="' + col + '" fill-opacity=".85"/>';
    }
    return '<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + defs(p) +
      panel(30, 40, 390, 320, p, 28) + '<rect x="62" y="68" width="110" height="16" rx="8" fill="' + E + '"/><rect x="300" y="68" width="90" height="16" rx="8" fill="#fff" fill-opacity=".25"/>' + rows +
      '<g class="fl2">' + panel(380, 120, 200, 220, p, 28) + donut(480, 220, 46, p) + '<rect x="430" y="292" width="100" height="10" rx="5" fill="#fff" fill-opacity=".3"/></g>' +
      '<g class="fl">' + coinStack(100, 400, 40, 3, p) + '</g><g class="fl3">' + shield(520, 70, p) + '</g></svg>';
  };

  ill.bank = function () {
    var p = "b" + (++uid), cols = "";
    for (var i = 0; i < 5; i++) cols += '<rect x="' + (150 + i * 64) + '" y="170" width="34" height="130" rx="8" fill="url(#' + p + 'e)" fill-opacity=".92"/>';
    return '<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + defs(p) +
      panel(40, 50, 520, 320, p, 30) +
      '<path d="M120 170L300 84 480 170z" fill="url(#' + p + 'g)"/><rect x="120" y="170" width="360" height="12" rx="6" fill="#fff" fill-opacity=".4"/>' + cols +
      '<rect x="110" y="306" width="380" height="20" rx="10" fill="#fff" fill-opacity=".38"/><rect x="90" y="330" width="420" height="16" rx="8" fill="#fff" fill-opacity=".2"/>' +
      '<g class="fl">' + coin(70, 130, 32, p) + coin(70, 116, 32, p) + '</g><g class="fl2">' + arrowBadge(540, 110, p) + '</g><g class="fl3">' + coinStack(540, 390, 36, 3, p) + '</g></svg>';
  };

  ill.candles = function () {
    var p = "c" + (++uid);
    var pts = [[70, 270], [160, 232], [250, 246], [340, 190], [430, 170], [520, 110]];
    return '<svg viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + defs(p) +
      panel(30, 40, 540, 330, p, 28) + gridlines(60, 80, 480, 240, 4) + candles(66, 90, 468, 220, p) +
      '<path class="dl" d="M' + pts.map(function (a) { return a.join(" "); }).join(" L") + '" fill="none" stroke="' + S + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"/>' +
      '<g class="fl2">' + arrowBadge(510, 64, p) + '</g><g class="fl">' + coinStack(70, 392, 38, 3, p) + '</g></svg>';
  };

  var icons = [
    '<path d="M4 19V5M4 19h16M8 15l3-4 3 2 4-6"/>',
    '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.3 9.6c0-1.1 1.2-1.7 2.7-1.7s2.7.7 2.7 1.8-1.2 1.6-2.7 1.8-2.7.7-2.7 1.8 1.2 1.8 2.7 1.8 2.7-.7 2.7-1.8"/>',
    '<path d="M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18"/>',
    '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4"/>',
    '<path d="M3 7h15a3 3 0 013 3v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7zM3 7l12-3v3M16 14h3"/>',
    '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'
  ];
  function icon(i) {
    return '<span class="card__ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + icons[i % icons.length] + '</svg></span>';
  }


  /* RTL: use horizontally mirrored copies (*-rtl.jpg) of the photographs in Arabic */
  var __RT = document.documentElement.dir === "rtl";
  function mir(p) { return (__RT && /^assets\/(images|photos)\/[^\/]+\.jpg$/.test(p) && !/-rtl\.jpg$/.test(p)) ? p.replace(/\.jpg$/, "-rtl.jpg") : p; }
  document.querySelectorAll('img[src^="assets/images/"],img[src^="assets/photos/"]').forEach(function (im) { var u = im.getAttribute("src"), m = mir(u); if (m !== u) im.setAttribute("src", m); });
  var PH = {"riyadh": "assets/images/riyadh.jpg", "trading": "assets/images/trading.jpg", "calc": "assets/images/calc.jpg", "team": "assets/images/team.jpg", "sign": "assets/images/sign.jpg", "atrium": "assets/images/about-atrium.jpg", "boardroom": "assets/images/advisory-boardroom.jpg", "process": "assets/images/process-strategy.jpg", "arch": "assets/images/solutions-architecture.jpg", "hero": "assets/images/hero-riyadh.jpg"};
  var PMAP = {"index.html": "riyadh", "about.html": "assets/photos/bg/n22.jpg", "solutions.html": "assets/photos/bg/n20.jpg", "advisory.html": "assets/photos/bg/n17.jpg", "who-we-serve.html": "assets/photos/bg/n10.jpg", "how-we-work.html": "assets/photos/bg/n01.jpg", "insights.html": "assets/photos/bg/n16.jpg", "contact.html": "assets/photos/bg/n21.jpg", "legal.html": "assets/photos/bg/n18.jpg", "privacy.html": "assets/photos/bg/n11.jpg", "terms.html": "assets/photos/bg/n19.jpg", "disclosures.html": "assets/photos/bg/n05.jpg"};
  function photo(name) { return "url('" + mir(PH[name] || name) + "')"; }
  function addPhoto(host, name) {
    if (!host || host.querySelector(".hero-photo")) return;
    var d = document.createElement("div");
    d.className = "hero-photo"; d.setAttribute("aria-hidden", "true");
    d.style.backgroundImage = photo(name);
    host.insertBefore(d, host.firstChild);
  }

  var CATPH = {"corp":"assets/photos/corp.jpg","trade":"assets/photos/trade.jpg","asset":"assets/photos/asset.jpg","restr":"assets/photos/restr.jpg","growth":"assets/photos/growth.jpg","indiv":"assets/photos/indiv.jpg"};
  Object.keys(CATPH).forEach(function (k) { CATPH[k] = mir(CATPH[k]); });
  window.__DII_CATPH = CATPH;
  var PCPH = {"home":["assets/photos/corp.jpg","assets/photos/advisory.jpg","assets/photos/indiv.jpg"],"who":["assets/photos/corp.jpg","assets/photos/advisory.jpg","assets/photos/indiv.jpg"]};
  Object.keys(PCPH).forEach(function (k) { PCPH[k] = PCPH[k].map(mir); });
  function cardPhoto(url) {
    var d = document.createElement("div");
    d.className = "card__photo"; d.setAttribute("aria-hidden", "true");
    d.style.backgroundImage = "url('" + url + "')";
    return d;
  }


  var CTAPH = {"index.html":["n03","50% 50%"],"solutions.html":["n04","50% 45%"],"about.html":["n12","50% 50%"],"advisory.html":["n08","50% 40%"],"contact.html":["n14","50% 50%"],"disclosures.html":["n13","50% 50%"],"how-we-work.html":["n06","50% 55%"],"insights.html":["n07","50% 50%"],"legal.html":["n15","50% 50%"],"privacy.html":["n09","50% 50%"],"terms.html":["n02","50% 50%"],"who-we-serve.html":["n03","50% 80%"]};
  var SECPH = {"index.html":{".sec--dark":"n05",".sec--midnight":"n21"},"how-we-work.html":{".sec--midnight":"n11"}};
  function bgLayer(cls, name, pos) {
    var d = document.createElement("div");
    d.className = cls; d.setAttribute("aria-hidden", "true");
    d.style.backgroundImage = "url('assets/photos/bg/" + name + ".jpg')";
    if (pos) d.style.backgroundPosition = pos;
    return d;
  }
  var WM = ["n11","n01","n21","n10","n05","n16","n17","n20","n22","n18","n03","n12","n04","n08"];
  function addBg(page) {
    document.querySelectorAll(".sec:not(.sec--dark):not(.sec--midnight)").forEach(function (el, i) {
      if (!el.querySelector(".sec-wm")) el.insertBefore(bgLayer("sec-wm", WM[(i + page.length) % WM.length]), el.firstChild);
    });
    var c = CTAPH[page], band = document.querySelector(".ctaband__in");
    if (c && band && !band.querySelector(".cta-photo")) band.insertBefore(bgLayer("cta-photo", c[0], c[1]), band.firstChild);
    var m = SECPH[page] || {};
    Object.keys(m).forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el && !el.querySelector(".sec-photo")) { el.classList.add("has-photo"); el.insertBefore(bgLayer("sec-photo", m[sel]), el.firstChild); }
    });
  }

  function init() {
    var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var map = { "about.html": "ledger", "solutions.html": "growth", "advisory.html": "candles", "who-we-serve.html": "bank", "how-we-work.html": "growth", "insights.html": "candles", "contact.html": "ledger" };

    addBg(page);
    var pk = PMAP[page];
    if (pk) { addPhoto(document.querySelector(".hero"), pk); addPhoto(document.querySelector(".page-hero"), pk); }
    document.querySelectorAll("[data-photo]").forEach(function (f) { f.style.setProperty("--photo", photo(f.getAttribute("data-photo"))); });

    var hero = document.querySelector(".hero");
    if (hero && !hero.querySelector(".hero-art")) {
      var h = document.createElement("div");
      h.className = "hero-art"; h.setAttribute("aria-hidden", "true"); h.innerHTML = ill.hero();
      hero.insertBefore(h, hero.firstChild);
    }

    var ph = document.querySelector(".page-hero");
    if (ph && !pk && !ph.querySelector(".page-hero__art")) {
      var a = document.createElement("div");
      a.className = "page-hero__art"; a.setAttribute("aria-hidden", "true");
      a.innerHTML = ill[map[page] || "growth"]();
      ph.insertBefore(a, ph.firstChild);
    }

    document.querySelectorAll("[data-ill]").forEach(function (el) {
      var k = el.getAttribute("data-ill");
      if (ill[k]) el.innerHTML = ill[k]();
    });

    document.querySelectorAll(".card").forEach(function (card, i) {
      if (card.querySelector(".card__ic") || !card.querySelector(".card__n")) return;
      var parent = card.parentElement, idx = Array.prototype.indexOf.call(parent.children, card);
      card.insertAdjacentHTML("afterbegin", icon(idx + (parent.className.indexOf("grid") > -1 ? 0 : i)));
    });

    document.querySelectorAll(".card[data-cat]").forEach(function (c) {
      var u = CATPH[c.getAttribute("data-cat")];
      if (u && !c.querySelector(".card__photo")) c.insertBefore(cardPhoto(u), c.firstChild);
    });
    document.querySelectorAll(".pcard").forEach(function (c, i) {
      var u = PCPH[page === "index.html" ? "home" : "who"][i % 3];
      if (!c.querySelector(".card__photo")) c.insertBefore(cardPhoto(u), c.firstChild);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
