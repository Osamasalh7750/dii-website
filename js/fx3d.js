/* DII — light 3D financial scenes (no libraries): bar chart + coins + globe, drawn on <canvas> */
(function () {
  "use strict";
  var GOLD = [197, 164, 109], GOLDL = [228, 205, 159], BLUE = [143, 169, 207], BLUED = [79, 111, 159];
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rgba(c, a, k) { k = k == null ? 1 : k; return "rgba(" + Math.min(255, c[0] * k | 0) + "," + Math.min(255, c[1] * k | 0) + "," + Math.min(255, c[2] * k | 0) + "," + a + ")"; }
  function rnd(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

  function Scene(canvas, opt) {
    var ctx = canvas.getContext("2d"), W = 0, H = 0, dpr = Math.min(2, window.devicePixelRatio || 1);
    var R = rnd(opt.seed || 7), mx = 0, my = 0, tmx = 0, tmy = 0, t0 = performance.now(), running = false, vis = true;
    var rtl = document.documentElement.getAttribute("dir") === "rtl";
    var bars = [], coins = [], parts = [], nodes = [], i;

    if (opt.kind === "chart") {
      var hs = [0.9, 1.5, 1.2, 2.1, 1.8, 2.7, 2.4, 3.4, 3.0, 4.1];
      for (i = 0; i < hs.length; i++) bars.push({ x: (i - (hs.length - 1) / 2) * 0.82, z: ((i % 2) ? 0.35 : -0.35), w: 0.5, d: 0.5, h: hs[i], c: i % 3 === 2 ? BLUE : GOLD });
      for (i = 0; i < 7; i++) coins.push({ a: R() * 6.28, r: 3.2 + R() * 1.6, y: 0.8 + R() * 3.4, s: 0.12 + R() * 0.12, v: 0.25 + R() * 0.35 });
    } else {
      for (i = 0; i < 46; i++) { var u = R() * 2 - 1, th = R() * 6.28, q = Math.sqrt(1 - u * u); nodes.push([q * Math.cos(th), u, q * Math.sin(th)]); }
      for (i = 0; i < 6; i++) coins.push({ a: R() * 6.28, r: 2.4 + R() * 0.9, y: (R() - 0.5) * 2.2, s: 0.13 + R() * 0.1, v: 0.3 + R() * 0.3 });
    }
    for (i = 0; i < 70; i++) parts.push({ x: (R() - 0.5) * 11, y: R() * 5, z: (R() - 0.5) * 8, s: 0.2 + R() * 0.8 });

    function size() {
      var r = canvas.getBoundingClientRect(); W = Math.max(10, r.width); H = Math.max(10, r.height);
      canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      var t = (now - t0) / 1000;
      mx += (tmx - mx) * 0.05; my += (tmy - my) * 0.05;
      ctx.clearRect(0, 0, W, H);
      var yaw = (opt.kind === "chart" ? 0.62 : 0) + Math.sin(t * 0.18) * 0.35 + mx * 0.5 + (opt.kind === "globe" ? t * 0.22 : 0);
      var pit = (opt.kind === "chart" ? 0.5 : 0.28) + my * 0.18;
      var f = Math.min(W, H * 1.25) * (opt.zoom || 1.0) * (opt.kind === 'globe' ? 1.45 : 0.74), D = 9.5;
      var cx = W * (0.5 + (opt.ox || 0) * (rtl ? -1 : 1)), cy = H * (opt.oy == null ? 0.52 : opt.oy);
      var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit);

      function rot(x, y, z) { var x1 = x * cyw - z * syw, z1 = x * syw + z * cyw, y2 = y * cp + z1 * sp, z2 = -y * sp + z1 * cp; return [x1, y2, z2]; }
      function pr(x, y, z) { var v = rot(x, y, z), k = f / (v[2] + D); return [cx + v[0] * k, cy - v[1] * k, v[2], k]; }

      var faces = [];
      function solid(verts, faceDefs, col, glow) {
        faceDefs.forEach(function (fd) {
          var n = rot(fd.n[0], fd.n[1], fd.n[2]), pts = fd.v.map(function (ix) { return pr(verts[ix][0], verts[ix][1], verts[ix][2]); });
          var cxv = 0, cyv = 0, czv = 0; fd.v.forEach(function (ix) { var v = rot(verts[ix][0], verts[ix][1], verts[ix][2]); cxv += v[0]; cyv += v[1]; czv += v[2] + D; });
          var m = fd.v.length; cxv /= m; cyv /= m; czv /= m;
          if (n[0] * cxv + n[1] * cyv + n[2] * czv >= 0) return;
          var br = 0.35 + 0.65 * Math.max(0, -(n[0] * -0.35 + n[1] * 0.75 + n[2] * -0.55));
          faces.push({ z: czv, pts: pts, col: col, br: br, glow: glow });
        });
      }
      function box(b, tk) {
        var x0 = b.x - b.w / 2, x1 = b.x + b.w / 2, z0 = b.z - b.d / 2, z1 = b.z + b.d / 2, h = b.h * (b.grow == null ? 1 : b.grow);
        var v = [[x0, 0, z0], [x1, 0, z0], [x1, 0, z1], [x0, 0, z1], [x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]];
        solid(v, [{ v: [4, 5, 6, 7], n: [0, 1, 0] }, { v: [0, 1, 5, 4], n: [0, 0, -1] }, { v: [1, 2, 6, 5], n: [1, 0, 0] }, { v: [2, 3, 7, 6], n: [0, 0, 1] }, { v: [3, 0, 4, 7], n: [-1, 0, 0] }], b.c);
      }
      function coin(c) {
        var a = c.a + t * c.v, x = Math.cos(a) * c.r, z = Math.sin(a) * c.r, y = c.y + Math.sin(t * 0.9 + c.a) * 0.18, N = 14, tk = c.s * 0.34, vs = [], fd = [], j;
        for (j = 0; j < N; j++) { var an = j / N * 6.283 + t * 1.2; vs.push([x + Math.cos(an) * c.s, y + tk, z + Math.sin(an) * c.s * 0.0 + Math.sin(an) * c.s]); }
        for (j = 0; j < N; j++) { var an2 = j / N * 6.283 + t * 1.2; vs.push([x + Math.cos(an2) * c.s, y, z + Math.sin(an2) * c.s]); }
        var top = []; for (j = 0; j < N; j++) top.push(j); fd.push({ v: top, n: [0, 1, 0] });
        for (j = 0; j < N; j++) { var k2 = (j + 1) % N, mid = (j + 0.5) / N * 6.283 + t * 1.2; fd.push({ v: [j, N + j, N + k2, k2], n: [Math.cos(mid), 0, Math.sin(mid)] }); }
        solid(vs, fd, GOLDL);
      }

      /* floor grid / globe lines are drawn first (behind) */
      ctx.lineWidth = 1;
      if (opt.kind === "chart") {
        var g, L = 6;
        for (g = -L; g <= L; g += 1) {
          var a1 = pr(g, 0, -L), a2 = pr(g, 0, L), b1 = pr(-L, 0, g), b2 = pr(L, 0, g), al = 0.22 * (1 - Math.abs(g) / (L + 1));
          ctx.strokeStyle = rgba(BLUE, al); ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.moveTo(b1[0], b1[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
        }
        var grow = reduce ? 1 : Math.min(1, t / 2.4);
        bars.forEach(function (b, ix) { b.grow = Math.max(0.02, Math.min(1, grow * 1.6 - ix * 0.08)); b.grow = b.grow * b.grow * (3 - 2 * b.grow); box(b); });
      } else {
        var S = 1.7, la, lo, p, j2;
        ctx.lineWidth = 1;
        for (la = -60; la <= 60; la += 30) {
          ctx.beginPath(); for (j2 = 0; j2 <= 48; j2++) { var ph = j2 / 48 * 6.283; p = pr(Math.cos(ph) * Math.cos(la * 0.01745) * S, Math.sin(la * 0.01745) * S, Math.sin(ph) * Math.cos(la * 0.01745) * S); j2 ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
          ctx.strokeStyle = rgba(BLUE, 0.3); ctx.stroke();
        }
        for (lo = 0; lo < 180; lo += 30) {
          ctx.beginPath(); for (j2 = 0; j2 <= 48; j2++) { var ph2 = j2 / 48 * 6.283, lx = Math.cos(ph2) * S, ly = Math.sin(ph2) * S; p = pr(lx * Math.cos(lo * 0.01745), ly, lx * Math.sin(lo * 0.01745)); j2 ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
          ctx.strokeStyle = rgba(BLUE, 0.26); ctx.stroke();
        }
        /* orbit rings */
        [[2.35, 0.35], [2.7, -0.55]].forEach(function (rg, ri) {
          ctx.beginPath();
          for (j2 = 0; j2 <= 80; j2++) { var ph3 = j2 / 80 * 6.283, ox = Math.cos(ph3) * rg[0], oz = Math.sin(ph3) * rg[0], oy = Math.sin(ph3 + ri) * rg[1] * 0.4; p = pr(ox, oy + rg[1] * Math.cos(ph3) * 0.5, oz); j2 ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
          ctx.strokeStyle = rgba(GOLD, 0.45); ctx.lineWidth = 1.4; ctx.stroke(); ctx.lineWidth = 1;
        });
        /* nodes + links */
        var pts = nodes.map(function (n) { return pr(n[0] * S, n[1] * S, n[2] * S); });
        ctx.strokeStyle = rgba(GOLD, 0.18);
        for (i = 0; i < nodes.length; i++) for (j2 = i + 1; j2 < nodes.length; j2++) {
          var dx = nodes[i][0] - nodes[j2][0], dy = nodes[i][1] - nodes[j2][1], dz = nodes[i][2] - nodes[j2][2];
          if (dx * dx + dy * dy + dz * dz < 0.32) { ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j2][0], pts[j2][1]); ctx.stroke(); }
        }
        pts.forEach(function (q, ix) { var near = Math.max(0.15, 1 - (q[2] + D - (D - S)) / (2 * S)); ctx.fillStyle = rgba(ix % 4 === 0 ? GOLDL : BLUE, 0.35 + 0.6 * near); ctx.beginPath(); ctx.arc(q[0], q[1], (1.4 + near * 2.2), 0, 6.283); ctx.fill(); });
      }

      coins.forEach(coin);
      faces.sort(function (a, b) { return b.z - a.z; });
      faces.forEach(function (fc) {
        ctx.beginPath(); fc.pts.forEach(function (q, ix) { ix ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath();
        ctx.fillStyle = rgba(fc.col, 0.93, fc.br); ctx.fill();
        ctx.strokeStyle = rgba(GOLDL, 0.35); ctx.lineWidth = 0.8; ctx.stroke();
      });

      if (opt.kind === "chart") {
        /* glowing trend line over the bars */
        var tp = bars.map(function (b) { return pr(b.x, b.h * b.grow + 0.35, b.z); });
        ctx.save(); ctx.shadowColor = rgba(GOLDL, 0.9); ctx.shadowBlur = 14; ctx.strokeStyle = rgba(GOLDL, 0.95); ctx.lineWidth = 2.4; ctx.lineJoin = "round";
        ctx.beginPath(); tp.forEach(function (q, ix) { ix ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore();
        tp.forEach(function (q) { ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(0.785); ctx.fillStyle = "#0A1322"; ctx.strokeStyle = rgba(GOLDL, 1); ctx.lineWidth = 1.6; ctx.fillRect(-3.5, -3.5, 7, 7); ctx.strokeRect(-3.5, -3.5, 7, 7); ctx.restore(); });
      }

      /* dust */
      parts.forEach(function (q) {
        var y = (q.y + t * 0.12 * q.s) % 5, pp = pr(q.x, y - 0.3, q.z);
        ctx.fillStyle = rgba(q.s > 0.6 ? GOLDL : BLUE, 0.25 + 0.5 * q.s); ctx.beginPath(); ctx.arc(pp[0], pp[1], 0.6 + q.s * 1.4, 0, 6.283); ctx.fill();
      });
    }

    function loop(now) { if (!running) return; draw(now); requestAnimationFrame(loop); }
    function start() { if (!running && vis && !reduce) { running = true; requestAnimationFrame(loop); } }
    function stop() { running = false; }

    size(); draw(performance.now() + (reduce ? 3000 : 0));
    window.addEventListener("resize", function () { size(); draw(performance.now()); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; vis ? start() : stop(); }, { threshold: 0.01 }).observe(canvas);
    else start();
    var host = canvas.parentElement;
    host.addEventListener("mousemove", function (e) { var r = host.getBoundingClientRect(); tmx = (e.clientX - r.left) / r.width - 0.5; tmy = (e.clientY - r.top) / r.height - 0.5; });
    host.addEventListener("mouseleave", function () { tmx = 0; tmy = 0; });
    start();
  }

  function mount(host, opt, cls) {
    if (host.querySelector("canvas.fx3d")) return;
    var c = document.createElement("canvas"); c.className = "fx3d " + (cls || ""); c.setAttribute("aria-hidden", "true");
    host.insertBefore(c, host.firstChild); new Scene(c, opt);
  }

  window.__dii3d = mount;
  function init() {
    var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var kinds = { "index.html": "globe", "about.html": "globe", "solutions.html": "chart", "advisory.html": "chart", "who-we-serve.html": "globe", "how-we-work.html": "chart", "insights.html": "chart", "contact.html": "globe" };
    document.querySelectorAll(".page-hero__art").forEach(function (a) { a.innerHTML = ""; a.style.width = "min(640px, 52%)"; a.style.display = "block"; mount(a, { kind: kinds[page] || "chart", seed: 11, zoom: 1.0, oy: 0.55 }, "fx3d--art"); });
    var dark = document.querySelector(".sec--dark");
    if (dark) mount(dark, { kind: "chart", seed: 5, zoom: 1.05, ox: 0.34, oy: 0.6 }, "fx3d--bg");
    var cta = document.querySelector(".ctaband__in");
    if (cta) mount(cta, { kind: page === "index.html" ? "globe" : "chart", seed: 3, zoom: 0.8, ox: 0.0, oy: 0.55 }, "fx3d--cta");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
