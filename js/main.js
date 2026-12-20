/* ==========================================================================
   Digital Investment Index (DII) — diiksa.sa
   Core Interactions, Presentation Transitions, Steppers, Filters & Forms
   ========================================================================== */
(function () {
  "use strict";

  const body = document.body;
  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const rail = document.getElementById("scrollRail");
  const curtain = document.getElementById("curtain");

  // 1. Page Transition Curtain (entry reveal + exit on internal navigation)
  if (curtain) { curtain.style.display = "none"; sessionStorage.removeItem("dii_nav"); }
  if (false && curtain) {
    if (sessionStorage.getItem("dii_nav") === "1") {
      curtain.classList.add("is-entering");
      curtain.style.transition = "none";
      requestAnimationFrame(() => {
        curtain.style.transition = "";
        curtain.classList.remove("is-entering");
        curtain.classList.add("is-leaving");
        sessionStorage.removeItem("dii_nav");
        setTimeout(() => curtain.classList.remove("is-leaving"), 550);
      });
    }

    document.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http")) return;
      // Same page hash navigation check
      const [targetPage] = href.split("#");
      const currentPage = location.pathname.split("/").pop() || "index.html";
      if (!targetPage || targetPage === currentPage) return;

      e.preventDefault();
      sessionStorage.setItem("dii_nav", "1");
      curtain.classList.remove("is-leaving");
      curtain.classList.add("is-entering");
      setTimeout(() => {
        window.location.href = href;
      }, 360);
    });
  }

  // 2. Sticky Header & Presentation Scroll Progress Rail
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("solid", y > 36);
    }
    if (rail) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
      rail.style.width = pct.toFixed(2) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Mobile Menu Drawer
  if (burger && header && nav) {
    burger.addEventListener("click", () => {
      header.style.setProperty("--navtop", Math.max(0, header.getBoundingClientRect().bottom) + "px");
      const open = header.classList.toggle("menu-open");
      body.classList.toggle("noscroll", open);
      burger.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("menu-open");
        body.classList.remove("noscroll");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Scroll Reveal Choreography
  const reveals = document.querySelectorAll(".reveal");
  function revealVisible() {
    const h = window.innerHeight || 900;
    reveals.forEach((el) => {
      if (el.classList.contains("in")) return;
      const r = el.getBoundingClientRect();
      if (r.top < h * 1.15) {
        el.classList.add("in");
      }
    });
  }
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = Math.min((idx % 4) * 60, 180) + "ms";
      io.observe(el);
    });
    window.addEventListener("load", revealVisible);
    window.addEventListener("hashchange", revealVisible);
    setTimeout(revealVisible, 120);
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // 5. Scroll-Driven Vertical Presentation Timeline (index.html & how-we-work.html)
  const timeline = document.getElementById("howTimeline");
  const tlFill = document.getElementById("tlFill");
  const tlItems = document.querySelectorAll(".tl-item");
  const tlLiveNum = document.getElementById("tlLiveNum");
  const tlLiveTitle = document.getElementById("tlLiveTitle");
  const tlLiveDesc = document.getElementById("tlLiveDesc");
  const tlLiveBar = document.getElementById("tlLiveBar");

  let activeStepIdx = 0;

  function setStage(idx) {
    activeStepIdx = idx;
    const lang = document.documentElement.lang === "ar" ? "ar" : "en";
    const dict = window.DII_STEPS || [];
    const item = dict[idx];
    if (!item) return;

    tlItems.forEach((el, i) => el.classList.toggle("is-current", i === idx));
    if (tlLiveNum) tlLiveNum.textContent = item.n;
    if (tlLiveTitle) tlLiveTitle.textContent = item[lang].title;
    if (tlLiveDesc) tlLiveDesc.textContent = item[lang].desc;
    if (tlLiveBar) tlLiveBar.style.width = (((idx + 1) / dict.length) * 100).toFixed(2) + "%";
  }

  function updateTimelineOnScroll() {
    if (!timeline || !tlItems.length) return;
    const vh = window.innerHeight || 900;
    const focusY = vh * 0.48;

    let closestIdx = 0;
    let minDist = Infinity;

    tlItems.forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.88) {
        el.classList.add("is-visible");
      }
      const center = rect.top + rect.height * 0.4;
      const dist = Math.abs(center - focusY);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });

    // Calculate line fill height from first node to current focus
    const firstRect = tlItems[0].getBoundingClientRect();
    const lastRect = tlItems[tlItems.length - 1].getBoundingClientRect();
    const totalSpan = Math.max(1, lastRect.top - firstRect.top);
    const progressed = Math.min(totalSpan, Math.max(0, focusY - firstRect.top));
    if (tlFill) {
      tlFill.style.height = ((progressed / totalSpan) * 100).toFixed(1) + "%";
    }

    setStage(closestIdx);
  }

  if (timeline && tlItems.length) {
    tlItems.forEach((el, idx) => {
      el.addEventListener("click", () => {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        setStage(idx);
      });
    });
    window.addEventListener("scroll", updateTimelineOnScroll, { passive: true });
    window.addEventListener("load", updateTimelineOnScroll);
    setTimeout(updateTimelineOnScroll, 100);
    window.DII_REFRESH_STEP = () => setStage(activeStepIdx);
  }

  // 6. Interactive Financing Solutions Filter (solutions.html)
  const filterBtns = document.querySelectorAll("[data-filter]");
  const filterCards = document.querySelectorAll("[data-cat]");
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        filterCards.forEach((card) => {
          const match = cat === "all" || card.getAttribute("data-cat") === cat;
          card.style.display = match ? "" : "none";
        });
      });
    });
  }

  // 7. Lead Generation Form Validation & Confirmation (contact.html)
  const form = document.getElementById("assessmentForm");
  const formSuccess = document.getElementById("formSuccess");
  if (form && formSuccess) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const isAr = document.documentElement.lang === "ar";
      const box = formSuccess;
      const say = (title, msg, ok) => {
        const t = box.querySelector("strong");
        const m = box.querySelector("p");
        t.removeAttribute("data-i18n");
        m.removeAttribute("data-i18n");
        t.textContent = title;
        m.textContent = msg;
        box.classList.toggle("is-error", !ok);
        box.classList.add("is-visible");
        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      // Set to a real form endpoint (e.g. Formspree / backend URL) before launch.
      const SUBMIT_ENDPOINT = "";
      if (!SUBMIT_ENDPOINT) {
        say(
          isAr ? "الإرسال غير مفعّل بعد" : "Submission is not enabled yet",
          isAr
            ? "لم يتم إرسال طلبك. يرجى التواصل معنا عبر البريد الإلكتروني الظاهر في هذه الصفحة."
            : "Your request was not sent. Please contact us at the email address shown on this page.",
          false
        );
        return;
      }
      fetch(SUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      })
        .then((r) => {
          if (!r.ok) throw new Error("bad status");
          form.reset();
          say(
            isAr ? "تم استلام طلبك" : "Assessment request received",
            isAr
              ? "سيتواصل معك فريقنا الاستشاري لفهم متطلباتك وتحديد الخطوات التالية المناسبة."
              : "Our advisory team will contact you to understand your requirements and determine the appropriate next steps.",
            true
          );
        })
        .catch(() =>
          say(
            isAr ? "تعذّر الإرسال" : "Could not send",
            isAr ? "حدث خطأ أثناء الإرسال. يرجى المحاولة لاحقاً أو مراسلتنا عبر البريد." : "Something went wrong. Please try again later or email us.",
            false
          )
        );
    });
  }


  // 8. Quick start form (home) -> hands the 3 fields to the full assessment form.
  // Values travel in sessionStorage (never in the URL) and nothing is sent anywhere.
  const quick = document.getElementById("quickForm");
  if (quick) {
    quick.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!quick.checkValidity()) { quick.reportValidity(); return; }
      try {
        sessionStorage.setItem("dii_quick", JSON.stringify({
          name: document.getElementById("qName").value.trim(),
          mobile: document.getElementById("qMobile").value.trim(),
          type: document.getElementById("qType").value,
        }));
      } catch (err) {}
      window.location.href = "contact.html#assessment";
    });
  }
  if (form) {
    try {
      const q = JSON.parse(sessionStorage.getItem("dii_quick") || "null");
      if (q) {
        const set = (id, v) => { const el = document.getElementById(id); if (el && v) el.value = v; };
        set("fName", q.name); set("fMobile", q.mobile); set("fType", q.type);
        sessionStorage.removeItem("dii_quick");
      }
    } catch (err) {}
  }


  // 9. Soft gold glow that follows the pointer on cards
  document.querySelectorAll(".card, .role, .pcard").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });

  // Back/forward cache: never leave the page transition curtain covering the page.
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && curtain) {
      curtain.classList.remove("is-entering", "is-leaving");
      curtain.style.transition = "";
      sessionStorage.removeItem("dii_nav");
    }
  });
})();
