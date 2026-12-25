/* ==========================================================
   Zentrova Digital - Interactive Business Website
   Devixo Solutions Internship - Task 02
   Vanilla JavaScript (ES6+), no libraries or frameworks.

   Features in this file:
    1. Dark / light mode toggle (saved in localStorage)
    2. Responsive navigation menu (hamburger)
    3. Sticky header + scroll progress bar
    4. Typing animation (home hero)
    5. Animated counters
    6. Image and testimonial slider (autoplay, arrows, dots, swipe, keyboard)
    7. FAQ accordion
    8. Contact form validation (live errors + character counter)
    9. Scroll-to-top button with progress ring
   10. Portfolio filter
   11. Portfolio lightbox (keyboard + arrows)
   12. Monthly / yearly pricing toggle
   13. Scroll reveal animations
   14. Animated skill bars
   15. Newsletter form validation
   16. "Open now" office status (Karachi time) + auto footer year
   ========================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.add("js");

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const prefersReducedMotion = () =>
    typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Small helper: runs a callback once an element scrolls into view.
     Falls back to running at once when IntersectionObserver is missing. */
  function onVisible(elements, callback, options = { threshold: 0.25 }) {
    if (!elements.length) return;
    if (!("IntersectionObserver" in window)) {
      elements.forEach(callback);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          callback(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, options);
    elements.forEach((el) => observer.observe(el));
  }

  /* Toast message used by several features */
  let toastTimer;
  function showToast(message) {
    let toast = $(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------- 1. Dark / light mode ---------- */
  function initThemeToggle() {
    const toggle = $(".theme-toggle");
    if (!toggle) return;
    const update = (theme) => {
      root.setAttribute("data-theme", theme);
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
      toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    };
    update(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      update(next);
      try { localStorage.setItem("zentrova-theme", next); } catch (e) { /* storage blocked */ }
      showToast(next === "dark" ? "Dark mode on" : "Light mode on");
    });
  }

  /* ---------- 2. Responsive navigation menu ---------- */
  function initNavMenu() {
    const toggle = $(".nav-toggle");
    const menu = $(".nav-menu");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      setOpen(!menu.classList.contains("open"));
    });
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("click", (event) => {
      if (menu.classList.contains("open") && !menu.contains(event.target)) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 992) setOpen(false);
    });

    /* Mark the link of the current page for screen readers */
    const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    $$(".nav-link", menu).forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === page || (page === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------- 3. Sticky header + scroll progress bar ---------- */
  function initHeaderScroll() {
    const header = $(".site-header");
    const bar = $(".scroll-progress");
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle("is-scrolled", y > 20);
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 4. Typing animation ---------- */
  function initTyping() {
    const el = $("[data-typed]");
    if (!el) return;
    const words = (el.getAttribute("data-typed") || "").split("|").map((w) => w.trim()).filter(Boolean);
    if (!words.length) return;
    if (prefersReducedMotion()) {
      el.textContent = words[0];
      return;
    }
    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = true;
    el.textContent = words[0];

    const tick = () => {
      const word = words[wordIndex];
      if (deleting) {
        charIndex--;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          return setTimeout(tick, 350);
        }
        return setTimeout(tick, 45);
      }
      const next = words[wordIndex];
      charIndex++;
      el.textContent = next.slice(0, charIndex);
      if (charIndex === next.length) {
        deleting = true;
        return setTimeout(tick, 1800);
      }
      return setTimeout(tick, 85);
    };
    setTimeout(tick, 2200);
  }

  /* ---------- 5. Animated counters ---------- */
  function initCounters() {
    const counters = $$("[data-count]");
    counters.forEach((el) => { el.textContent = "0"; });
    onVisible(counters, (el) => {
      const target = parseFloat(el.getAttribute("data-count")) || 0;
      const decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
      const duration = prefersReducedMotion() ? 0 : 1800;
      const start = performance.now();
      const step = (now) => {
        const progress = duration ? Math.min((now - start) / duration, 1) : 1;
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(decimals);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
  }

  /* ---------- 6. Slider (image slider + testimonials) ---------- */
  function initSliders() {
    $$("[data-slider]").forEach((slider) => {
      const track = $(".slider-track", slider);
      const slides = $$(".slide", slider);
      const dotsWrap = $(".slider-dots", slider);
      const prev = $("[data-prev]", slider);
      const next = $("[data-next]", slider);
      const counter = $(".slider-counter", slider);
      if (!track || slides.length < 2) return;

      const delay = parseInt(slider.getAttribute("data-autoplay"), 10) || 0;
      let index = 0;
      let timer = null;

      const dots = slides.map((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot";
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => { goTo(i); restart(); });
        if (dotsWrap) dotsWrap.appendChild(dot);
        return dot;
      });

      function goTo(i) {
        index = (i + slides.length) % slides.length;
        track.style.transform = `translateX(-${index * 100}%)`;
        slides.forEach((slide, n) => slide.setAttribute("aria-hidden", String(n !== index)));
        dots.forEach((dot, n) => {
          dot.classList.toggle("active", n === index);
          dot.setAttribute("aria-current", n === index ? "true" : "false");
        });
        if (counter) counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      }
      const stop = () => { clearInterval(timer); timer = null; };
      const play = () => {
        if (!delay || prefersReducedMotion()) return;
        stop();
        timer = setInterval(() => goTo(index + 1), delay);
      };
      const restart = () => { if (timer) play(); };

      if (prev) prev.addEventListener("click", () => { goTo(index - 1); restart(); });
      if (next) next.addEventListener("click", () => { goTo(index + 1); restart(); });

      slider.addEventListener("mouseenter", stop);
      slider.addEventListener("mouseleave", play);
      slider.addEventListener("focusin", stop);
      slider.addEventListener("focusout", play);
      slider.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") { goTo(index - 1); }
        if (event.key === "ArrowRight") { goTo(index + 1); }
      });

      /* Touch swipe */
      let startX = null;
      slider.addEventListener("touchstart", (event) => { startX = event.touches[0].clientX; stop(); }, { passive: true });
      slider.addEventListener("touchend", (event) => {
        if (startX === null) return;
        const diff = event.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 45) goTo(diff < 0 ? index + 1 : index - 1);
        startX = null;
        play();
      });

      /* Pause when the browser tab is hidden */
      document.addEventListener("visibilitychange", () => (document.hidden ? stop() : play()));

      goTo(0);
      play();
    });
  }

  /* ---------- 7. FAQ accordion ---------- */
  function initAccordion() {
    $$("[data-accordion]").forEach((accordion) => {
      const items = $$(".faq-item", accordion);
      const setItem = (item, open) => {
        const button = $(".faq-question", item);
        const answer = $(".faq-answer", item);
        item.classList.toggle("open", open);
        button.setAttribute("aria-expanded", String(open));
        answer.style.height = open ? `${answer.scrollHeight}px` : "0px";
      };
      items.forEach((item) => {
        setItem(item, item.classList.contains("open"));
        $(".faq-question", item).addEventListener("click", () => {
          const willOpen = !item.classList.contains("open");
          items.forEach((other) => { if (other !== item) setItem(other, false); });
          setItem(item, willOpen);
        });
      });
      window.addEventListener("resize", () => {
        items.filter((i) => i.classList.contains("open")).forEach((i) => setItem(i, true));
      });
    });
  }

  /* ---------- 8. Contact form validation ---------- */
  const validators = {
    name: (v) => {
      if (!v) return "Please enter your full name.";
      if (v.length < 3) return "Name must be at least 3 characters.";
      if (!/^[A-Za-z\u00C0-\u024F\s.'-]+$/.test(v)) return "Name can only contain letters and spaces.";
      return "";
    },
    email: (v) => {
      if (!v) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v)) return "Please enter a valid email, like name@example.com.";
      return "";
    },
    phone: (v) => {
      if (!v) return ""; /* optional */
      const digits = v.replace(/\D/g, "");
      if (!/^[+\d\s()-]+$/.test(v) || digits.length < 10 || digits.length > 15) return "Please enter a valid phone number (10 to 15 digits).";
      return "";
    },
    service: (v) => (v ? "" : "Please choose a service."),
    message: (v) => {
      if (!v) return "Please tell us about your project.";
      if (v.length < 20) return `Message is too short (${v.length}/20 characters minimum).`;
      return "";
    },
    consent: (v, el) => (el.checked ? "" : "Please agree before sending the form.")
  };

  function validateField(field) {
    const rule = validators[field.name];
    if (!rule) return true;
    const wrapper = field.closest(".field");
    const errorEl = wrapper ? $(".error-msg", wrapper) : null;
    const message = rule(field.value.trim(), field);
    if (wrapper) {
      wrapper.classList.toggle("has-error", Boolean(message));
      wrapper.classList.toggle("is-valid", !message && field.type !== "checkbox" && field.value.trim() !== "");
    }
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (errorEl) errorEl.textContent = message;
    return !message;
  }

  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const fields = $$("input, select, textarea", form).filter((f) => validators[f.name]);
    const status = $(".form-status", form);
    const submit = $("button[type='submit']", form);
    const message = $("#message", form);
    const counter = $(".char-count", form);

    /* Character counter */
    if (message && counter) {
      const max = parseInt(message.getAttribute("maxlength"), 10) || 500;
      const update = () => {
        counter.textContent = `${message.value.length} / ${max}`;
        counter.classList.toggle("near", message.value.length > max * 0.9);
      };
      message.addEventListener("input", update);
      update();
    }

    fields.forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        const wrapper = field.closest(".field");
        if (wrapper && wrapper.classList.contains("has-error")) validateField(field);
      });
      field.addEventListener("change", () => validateField(field));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const results = fields.map(validateField);
      const firstInvalid = fields[results.indexOf(false)];
      if (firstInvalid) {
        status.className = "form-status error";
        status.textContent = "Please fix the highlighted fields and try again.";
        firstInvalid.focus();
        return;
      }
      /* No backend in this task: show a loading state, then a success message. */
      submit.classList.add("is-loading");
      submit.disabled = true;
      status.className = "form-status";
      setTimeout(() => {
        const name = form.elements.name.value.trim().split(" ")[0];
        submit.classList.remove("is-loading");
        submit.disabled = false;
        status.className = "form-status success";
        status.textContent = `Thanks ${name}! Your message has been received. We usually reply within one working day.`;
        form.reset();
        fields.forEach((f) => {
          const w = f.closest(".field");
          if (w) w.classList.remove("is-valid", "has-error");
          f.removeAttribute("aria-invalid");
        });
        if (message && counter) message.dispatchEvent(new Event("input"));
      }, 1200);
    });
  }

  /* ---------- 9. Scroll-to-top button ---------- */
  function initScrollTop() {
    const button = $(".to-top");
    if (!button) return;
    const ring = $(".ring .fg", button);
    const length = 150.8;
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      button.classList.toggle("show", y > 400);
      if (ring) ring.style.strokeDashoffset = String(length - length * (max > 0 ? Math.min(y / max, 1) : 0));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    });
    onScroll();
  }

  /* ---------- 10. Portfolio filter ---------- */
  function initPortfolioFilter() {
    const buttons = $$(".filter-btn");
    const cards = $$(".work-card");
    const empty = $(".empty-state");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((button) => {
      const filter = button.getAttribute("data-filter");
      const count = filter === "all" ? cards.length : cards.filter((c) => c.dataset.category === filter).length;
      const badge = $(".count", button);
      if (badge) badge.textContent = `(${count})`;

      button.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.toggle("active", b === button);
          b.setAttribute("aria-pressed", String(b === button));
        });
        let shown = 0;
        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
          card.classList.remove("is-entering");
          if (match) {
            void card.offsetWidth; /* restart the CSS animation */
            card.classList.add("is-entering");
            shown++;
          }
        });
        if (empty) empty.style.display = shown ? "none" : "block";
      });
    });
  }

  /* ---------- 11. Portfolio lightbox ---------- */
  function initLightbox() {
    const box = $(".lightbox");
    const triggers = $$(".work-thumb");
    if (!box || !triggers.length) return;
    const img = $("img", box);
    const title = $(".lb-title", box);
    const meta = $(".lb-meta", box);
    const closeBtn = $(".lb-close", box);
    let current = 0;
    let lastFocus = null;

    const visible = () => triggers.filter((t) => !t.closest(".work-card").classList.contains("is-hidden"));
    const show = (trigger) => {
      const card = trigger.closest(".work-card");
      img.src = trigger.getAttribute("href");
      img.alt = $("img", trigger).alt;
      title.textContent = $("h3", card).textContent;
      meta.textContent = `${$(".cat", card).textContent} | ${$("p", card).textContent}`;
    };
    const open = (trigger) => {
      lastFocus = document.activeElement;
      current = visible().indexOf(trigger);
      show(trigger);
      box.classList.add("open");
      box.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      closeBtn.focus();
    };
    const close = () => {
      box.classList.remove("open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocus) lastFocus.focus();
    };
    const move = (step) => {
      const list = visible();
      if (!list.length) return;
      current = (current + step + list.length) % list.length;
      show(list[current]);
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        open(trigger);
      });
    });
    closeBtn.addEventListener("click", close);
    $(".lb-prev", box).addEventListener("click", () => move(-1));
    $(".lb-next", box).addEventListener("click", () => move(1));
    box.addEventListener("click", (event) => { if (event.target === box) close(); });
    document.addEventListener("keydown", (event) => {
      if (!box.classList.contains("open")) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    });
  }

  /* ---------- 12. Pricing toggle (monthly / yearly) ---------- */
  function initPricingToggle() {
    const toggle = $(".switch");
    const prices = $$("[data-monthly]");
    if (!toggle || !prices.length) return;
    const labels = $$(".billing-label");
    const set = (yearly) => {
      toggle.setAttribute("aria-checked", String(yearly));
      labels.forEach((l) => l.classList.toggle("is-active", (l.dataset.period === "yearly") === yearly));
      prices.forEach((p) => {
        const amount = p.getAttribute(yearly ? "data-yearly" : "data-monthly");
        $(".amount", p).textContent = Number(amount).toLocaleString("en-US");
      });
      $$(".billed").forEach((b) => { b.textContent = yearly ? "Billed yearly, you save 20%" : "Billed monthly"; });
    };
    toggle.addEventListener("click", () => set(toggle.getAttribute("aria-checked") !== "true"));
    labels.forEach((l) => l.addEventListener("click", () => set(l.dataset.period === "yearly")));
    set(false);
  }

  /* ---------- 13. Scroll reveal ---------- */
  function initReveal() {
    const items = $$(".reveal");
    if (prefersReducedMotion()) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    onVisible(items, (el) => el.classList.add("visible"), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }

  /* ---------- 14. Animated skill bars ---------- */
  function initSkillBars() {
    onVisible($$(".skill-fill"), (el) => el.classList.add("filled"), { threshold: 0.4 });
  }

  /* ---------- 15. Newsletter form ---------- */
  function initNewsletter() {
    $$(".newsletter").forEach((form) => {
      const input = $("input", form);
      const msg = form.parentElement.querySelector(".newsletter-msg");
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const error = validators.email(input.value.trim());
        if (msg) {
          msg.textContent = error || "You're subscribed. Welcome aboard!";
          msg.className = `newsletter-msg ${error ? "err" : "ok"}`;
        }
        if (!error) form.reset();
        else input.focus();
      });
    });
  }

  /* ---------- 16. Office "open now" status + footer year ---------- */
  function initOfficeStatus() {
    const badge = $(".open-now");
    if (badge) {
      /* Office hours in Karachi time: Mon-Fri 10:00-19:00, Sat 11:00-16:00, Sun closed */
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Karachi", weekday: "short", hour: "numeric", minute: "numeric", hour12: false
      }).formatToParts(new Date());
      const get = (type) => (parts.find((p) => p.type === type) || {}).value;
      const day = get("weekday");
      const minutes = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
      let open = false;
      if (["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day)) open = minutes >= 600 && minutes < 1140;
      if (day === "Sat") open = minutes >= 660 && minutes < 960;
      badge.classList.toggle("is-open", open);
      $(".label", badge).textContent = open ? "Open now in Karachi" : "Closed now, we reply next working day";
    }
    $$("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
  }

  /* ---------- Start everything ---------- */
  function init() {
    initThemeToggle();
    initNavMenu();
    initHeaderScroll();
    initTyping();
    initCounters();
    initSliders();
    initAccordion();
    initContactForm();
    initScrollTop();
    initPortfolioFilter();
    initLightbox();
    initPricingToggle();
    initReveal();
    initSkillBars();
    initNewsletter();
    initOfficeStatus();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
