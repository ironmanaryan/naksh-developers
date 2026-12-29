/* Naqsh Developers — interactions: mouse shine, tilt, reveal, counters, form→WhatsApp */
(function () {
  "use strict";
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ── Year ── */
  $("#year").textContent = new Date().getFullYear();

  /* ── Cursor glow follows mouse (desktop only) ── */
  const glow = $("#cursorGlow");
  if (matchMedia("(hover:hover)").matches && glow) {
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy;
    addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    (function glowLoop() {
      gx += (tx - gx) * 0.08; gy += (ty - gy) * 0.08;
      glow.style.transform = `translate(${gx - 240}px,${gy - 240}px)`;
      requestAnimationFrame(glowLoop);
    })();
  }

  /* ── Mouse shine: track --mx / --my on every .shine-card ── */
  $$(".shine-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  });

  /* ── Hero spotlight + parallax ── */
  const hero = $(".hero"), heroBg = $(".hero-bg"), heroGlowEl = $("#heroGlow");
  if (hero) {
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      heroGlowEl.style.setProperty("--hx", ((e.clientX - r.left) / r.width * 100) + "%");
      heroGlowEl.style.setProperty("--hy", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  }
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      if (heroBg && matchMedia("(hover:hover)").matches && y < innerHeight * 1.2) {
        heroBg.style.transform = `translateY(${y * 0.12}px)`;
      }
      /* progress bar */
      const h = document.documentElement.scrollHeight - innerHeight;
      $("#scrollProgress").style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
      /* nav shadow */
      $("#nav").classList.toggle("scrolled", y > 30);
      ticking = false;
    });
  }, { passive: true });

  /* ── 3D tilt on [data-tilt] ── */
  if (matchMedia("(hover:hover)").matches) {
    $$("[data-tilt]").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add("tilting");
        el.style.transition = "transform .08s ease-out";
        el.style.transform = `perspective(900px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px) scale(1.02)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transition = "transform .5s cubic-bezier(.2,.7,.3,1)";
        el.style.transform = "";
        setTimeout(() => el.classList.remove("tilting"), 350);
      });
    });
  }

  /* ── Scroll reveal ── */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        /* animate mini progress bars inside revealed cards */
        $$(".mini-bar i", en.target).forEach((bar) => { bar.style.width = bar.style.getPropertyValue("--w") || "70%"; });
        revealObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => revealObs.observe(el));

  /* ── Animated counters ── */
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, target = +el.dataset.count, dur = 1200, t0 = performance.now();
      (function tick(t) {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$(".count").forEach((el) => countObs.observe(el));

  /* ── Mobile nav ── */
  const burger = $("#burger"), navLinks = $("#navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      burger.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open);
    });
    $$("a", navLinks).forEach((a) => a.addEventListener("click", () => {
      navLinks.classList.remove("open"); burger.classList.remove("open");
    }));
  }

  /* ── FAQ accordion ── */
  $$(".faq-item").forEach((item) => {
    const btn = $(".faq-q", item), panel = $(".faq-a", item);
    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      $$(".faq-item.open").forEach((o) => { o.classList.remove("open"); $(".faq-a", o).style.maxHeight = null; });
      if (!isOpen) { item.classList.add("open"); panel.style.maxHeight = panel.scrollHeight + "px"; }
    });
  });

  /* ── Gallery lightbox ── */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  if (lb && lbImg) {
    $$(".g-item, .broch-page").forEach((btn) => btn.addEventListener("click", () => {
      lbImg.src = btn.dataset.full; lb.hidden = false; document.body.style.overflow = "hidden";
    }));
    const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
    const lbClose = $("#lbClose");
    if (lbClose) lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  /* ── Enquiry form → WhatsApp (9867439449) ── */
  let selectedConfig = "1 BHK";
  $$(".pill").forEach((pill) => pill.addEventListener("click", () => {
    $$(".pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedConfig = pill.dataset.config;
  }));
  /* Restore config chosen on another page (multi-page site) */
  try {
    const saved = sessionStorage.getItem("naqsh-config");
    if (saved) {
      selectedConfig = saved;
      $$(".pill").forEach((p) => p.classList.toggle("active", p.dataset.config === saved));
      sessionStorage.removeItem("naqsh-config");
    }
  } catch (err) { /* storage unavailable */ }
  /* Flat-card buttons: scroll to form here, or go to contact page */
  $$(".btn-enquire").forEach((b) => b.addEventListener("click", () => {
    selectedConfig = b.dataset.config;
    if ($("#enquiryForm")) {
      $$(".pill").forEach((p) => p.classList.toggle("active", p.dataset.config === selectedConfig));
      $("#enquiryForm").scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => { const f = $("#fName"); if (f) f.focus({ preventScroll: true }); }, 700);
    } else {
      try { sessionStorage.setItem("naqsh-config", selectedConfig); } catch (err) {}
      location.href = "contact.html";
    }
  }));

  const enquiryForm = $("#enquiryForm");
  if (enquiryForm) enquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName").value.trim();
    const phone = $("#fPhone").value.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
    const msg = $("#fMsg").value.trim();
    const err = $("#formError");
    if (name.length < 2 || phone.length !== 10) { err.hidden = false; err.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    err.hidden = true;
    const text =
      `Hello Naqsh Developers, I am ${name}.\n` +
      `I would like details about your ${selectedConfig} flat in Karjat (Patil Ali, opp. Hanuman Mandir) and to book a site visit.\n` +
      `My mobile: ${phone}` + (msg ? `\nMessage: ${msg}` : "");
    open(`https://wa.me/919867439449?text=${encodeURIComponent(text)}`, "_blank");
  });
  /* live-clear error */
  if (enquiryForm) ["fName", "fPhone"].forEach((id) => {
    const el = $("#" + id);
    if (el) el.addEventListener("input", () => { const er = $("#formError"); if (er) er.hidden = true; });
  });
})();
