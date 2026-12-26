/* =====================================================
 * PORTFOLIO - Rafael Negrão de Souza
 * Modular vanilla JavaScript.
 * ===================================================== */

(function () {
  "use strict";

  const I18N = {
    theme: {
      en: { toLight: "Switch to light theme", toDark: "Switch to dark theme" },
      pt: { toLight: "Ativar tema claro", toDark: "Ativar tema escuro" },
    },
    nav: {
      en: { open: "Open navigation menu", close: "Close navigation menu" },
      pt: { open: "Abrir menu de navegação", close: "Fechar menu de navegação" },
    },
    title: {
      en: "Rafael Negrão de Souza · Junior Data Engineer",
      pt: "Rafael Negrão de Souza · Engenheiro de Dados Jr.",
    },
  };

  class StorageService {
    static get(key, fallback) {
      try {
        return localStorage.getItem(key) || fallback;
      } catch (e) {
        return fallback;
      }
    }

    static set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {
        /* Ignore unavailable storage */
      }
    }
  }

  class ThemeController {
    constructor(toggleButton) {
      this.root = document.documentElement;
      this.toggleButton = toggleButton;
      this.themeColorMeta = document.querySelector('meta[name="theme-color"]');
      this.currentTheme = StorageService.get("theme", "dark");
    }

    init(getLang) {
      this.apply(this.currentTheme, getLang());
      if (!this.toggleButton) return;

      this.toggleButton.addEventListener("click", () => {
        const nextTheme = this.currentTheme === "dark" ? "light" : "dark";
        this.apply(nextTheme, getLang());
        StorageService.set("theme", nextTheme);
      });
    }

    apply(theme, lang) {
      this.currentTheme = theme === "light" ? "light" : "dark";
      this.root.setAttribute("data-theme", this.currentTheme);

      if (this.themeColorMeta) {
        this.themeColorMeta.setAttribute(
          "content",
          this.currentTheme === "light" ? "#f6f7f4" : "#131b16"
        );
      }

      if (this.toggleButton) {
        const labels = I18N.theme[lang] || I18N.theme.en;
        this.toggleButton.setAttribute(
          "aria-label",
          this.currentTheme === "dark" ? labels.toLight : labels.toDark
        );
      }
    }
  }

  class NavigationController {
    constructor(header, toggleButton, menu) {
      this.header = header;
      this.toggleButton = toggleButton;
      this.menu = menu;
      this.links = menu ? Array.from(menu.querySelectorAll('.nav__link[href^="#"]')) : [];
      this.sections = Array.from(document.querySelectorAll("main section[id]"));
      this.isOpen = false;
      this.scrollTicking = false;
    }

    init(getLang) {
      this.bindScroll();
      this.bindMobileMenu(getLang);
      this.updateActiveSection();
    }

    bindScroll() {
      const onScroll = () => {
        if (this.scrollTicking) return;
        this.scrollTicking = true;
        requestAnimationFrame(() => {
          if (this.header) {
            this.header.classList.toggle("is-scrolled", window.scrollY > 16);
          }
          this.updateActiveSection();
          this.scrollTicking = false;
        });
      };

      if (this.header) {
        this.header.classList.toggle("is-scrolled", window.scrollY > 16);
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }

    updateActiveSection() {
      if (!this.sections.length || !this.links.length) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let activeId = "";

      if (atBottom) {
        activeId = this.sections[this.sections.length - 1].id;
      } else {
        const scrollPos = window.scrollY + 140;
        for (const section of this.sections) {
          if (scrollPos >= section.offsetTop) {
            activeId = section.id;
          }
        }
      }

      this.links.forEach((link) => {
        const targetId = link.getAttribute("href").slice(1);
        link.classList.toggle("is-active", targetId === activeId);
      });
    }

    bindMobileMenu(getLang) {
      if (!this.toggleButton || !this.menu) return;

      this.toggleButton.addEventListener("click", () => {
        this.setMenuState(!this.isOpen, getLang());
      });

      this.menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          this.setMenuState(false, getLang());
        });
      });
    }

    setMenuState(open, lang) {
      this.isOpen = open;
      this.menu.classList.toggle("is-open", open);
      this.toggleButton.classList.toggle("is-open", open);
      this.toggleButton.setAttribute("aria-expanded", String(open));
      this.updateAriaLabel(lang);
    }

    updateAriaLabel(lang) {
      if (!this.toggleButton) return;
      const labels = I18N.nav[lang] || I18N.nav.en;
      this.toggleButton.setAttribute(
        "aria-label",
        this.isOpen ? labels.close : labels.open
      );
    }
  }

  class CounterAnimator {
    constructor(elements) {
      this.elements = Array.from(elements);
      this.prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }

    init(getLang) {
      if (!this.elements.length) return;

      if (!("IntersectionObserver" in window) || this.prefersReducedMotion) {
        this.refreshAll(getLang());
        return;
      }

      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.animateElement(entry.target, getLang());
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      this.elements.forEach((el) => observer.observe(el));
    }

    refreshAll(lang) {
      this.elements.forEach((el) => {
        el.textContent = this.formatTarget(el, lang);
      });
    }

    formatTarget(el, lang, valueOverride) {
      const target = Number(el.getAttribute("data-count-to")) || 0;
      const value = valueOverride !== undefined ? valueOverride : target;
      const suffix = el.getAttribute("data-suffix") || "";
      const locale = lang === "en" ? "en-US" : "pt-BR";
      return value.toLocaleString(locale) + suffix;
    }

    animateElement(el, lang) {
      const target = Number(el.getAttribute("data-count-to")) || 0;
      const duration = 900;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = this.formatTarget(el, lang, current);

        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    }
  }

  class RevealObserver {
    constructor(elements) {
      this.elements = Array.from(elements);
    }

    init() {
      if (!this.elements.length) return;

      if (!("IntersectionObserver" in window)) {
        this.elements.forEach((el) => el.classList.add("is-visible"));
        return;
      }

      const observer = new IntersectionObserver(
        (entries, obs) => {
          const visible = entries.filter((entry) => entry.isIntersecting);
          visible.forEach((entry, index) => {
            const delay = Math.min(index * 70, 420);
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );

      this.elements.forEach((el) => observer.observe(el));
    }
  }

  class ScrollProgressController {
    constructor(barEl) {
      this.barEl = barEl;
      this.ticking = false;
    }

    init() {
      if (!this.barEl) return;
      this.update();
      window.addEventListener("scroll", () => this.requestUpdate(), { passive: true });
      window.addEventListener("resize", () => this.requestUpdate(), { passive: true });
    }

    requestUpdate() {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(() => {
        this.update();
        this.ticking = false;
      });
    }

    update() {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      this.barEl.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  }

  class SectionDotsController {
    constructor(containerEl, sections, onSelect) {
      this.containerEl = containerEl;
      this.sections = Array.from(sections);
      this.onSelect = onSelect;
      this.dots = [];
      this.ticking = false;
    }

    init() {
      if (!this.containerEl || !this.sections.length) return;
      this.renderDots();
      this.updateActive();
      window.addEventListener("scroll", () => this.requestUpdate(), { passive: true });
      window.addEventListener("resize", () => this.requestUpdate(), { passive: true });
    }

    renderDots() {
      const fragment = document.createDocumentFragment();
      this.sections.forEach((section, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "section-dots__dot";
        dot.setAttribute("aria-label", this.getSectionLabel(section));
        dot.addEventListener("click", () => this.onSelect(index));
        this.dots.push(dot);
        fragment.appendChild(dot);
      });
      this.containerEl.appendChild(fragment);
    }

    getSectionLabel(section) {
      const heading = section.querySelector(".section__title, .hero__name");
      return heading ? heading.textContent.trim() : section.id;
    }

    requestUpdate() {
      if (this.ticking) return;
      this.ticking = true;
      requestAnimationFrame(() => {
        this.updateActive();
        this.ticking = false;
      });
    }

    updateActive() {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let activeIndex = 0;

      if (atBottom) {
        activeIndex = this.sections.length - 1;
      } else {
        const mid = window.scrollY + window.innerHeight * 0.4;
        for (let i = 0; i < this.sections.length; i++) {
          if (mid >= this.sections[i].offsetTop) {
            activeIndex = i;
          }
        }
      }

      this.dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === activeIndex);
      });
    }
  }

  class ProjectsCarouselController {
    constructor(track, prevBtn, nextBtn) {
      this.track = track;
      this.prevBtn = prevBtn;
      this.nextBtn = nextBtn;
    }

    init() {
      if (!this.track || !this.prevBtn || !this.nextBtn) return;

      this.prevBtn.addEventListener("click", () => this.scrollByCard(-1));
      this.nextBtn.addEventListener("click", () => this.scrollByCard(1));
      this.track.addEventListener("scroll", () => this.updateButtons(), { passive: true });
      window.addEventListener("resize", () => this.updateButtons(), { passive: true });
      this.updateButtons();
    }

    scrollByCard(direction) {
      const card = this.track.querySelector(".card");
      const step = card ? card.offsetWidth + 20 : 340;
      this.track.scrollBy({ left: direction * step, behavior: "smooth" });
    }

    updateButtons() {
      const maxScroll = this.track.scrollWidth - this.track.clientWidth;
      this.prevBtn.disabled = this.track.scrollLeft <= 4;
      this.nextBtn.disabled = this.track.scrollLeft >= maxScroll - 4;
    }
  }

  class ModalGalleryController {
    constructor(galleryEl) {
      this.galleryEl = galleryEl;
      this.slides = Array.from(galleryEl.querySelectorAll(".media-carousel__slide"));
      this.dots = Array.from(galleryEl.querySelectorAll("[data-gallery-dot]"));
      this.prevBtn = galleryEl.querySelector("[data-gallery-prev]");
      this.nextBtn = galleryEl.querySelector("[data-gallery-next]");
      this.currentIndex = 0;
    }

    init() {
      if (this.slides.length <= 1) return;

      if (this.prevBtn) {
        this.prevBtn.addEventListener("click", () => this.goTo(this.currentIndex - 1));
      }
      if (this.nextBtn) {
        this.nextBtn.addEventListener("click", () => this.goTo(this.currentIndex + 1));
      }
      this.dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => this.goTo(idx));
      });
    }

    goTo(index) {
      const total = this.slides.length;
      this.currentIndex = ((index % total) + total) % total;

      this.pauseInactiveVideos();
      this.slides.forEach((slide, idx) => {
        slide.classList.toggle("is-active", idx === this.currentIndex);
      });
      this.dots.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === this.currentIndex);
      });
    }

    pauseInactiveVideos() {
      this.slides.forEach((slide, idx) => {
        if (idx !== this.currentIndex && slide.tagName === "VIDEO") {
          slide.pause();
        }
      });
    }
  }

  class ProjectModalController {
    constructor(modal) {
      this.modal = modal;
      this.lastFocused = null;
    }

    init() {
      if (!this.modal) return;

      const cards = document.querySelectorAll(".projects .card");
      const closeTriggers = this.modal.querySelectorAll("[data-modal-close]");

      cards.forEach((card) => {
        card.addEventListener("click", () => this.open(card));
      });

      closeTriggers.forEach((el) => {
        el.addEventListener("click", () => this.close());
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.modal.classList.contains("is-open")) {
          this.close();
        }
      });
    }

    open(card) {
      const titleEl = card.querySelector(".card__title");
      const companyEl = card.querySelector(".card__company");
      const detailsEl = card.querySelector(".card__details");

      this.modal.querySelector(".modal__title").textContent = titleEl
        ? titleEl.textContent
        : "";
      this.modal.querySelector(".modal__company").textContent = companyEl
        ? companyEl.textContent
        : "";
      this.modal.querySelector(".modal__body").innerHTML = detailsEl
        ? detailsEl.innerHTML
        : "";

      const galleryEl = this.modal.querySelector("[data-gallery]");
      if (galleryEl) {
        new ModalGalleryController(galleryEl).init();
      }

      this.lastFocused = document.activeElement;
      this.modal.classList.add("is-open");
      document.body.style.overflow = "hidden";

      const closeBtn = this.modal.querySelector(".modal__close");
      if (closeBtn) closeBtn.focus();
    }

    close() {
      this.modal.querySelectorAll("video").forEach((video) => {
        video.pause();
      });
      this.modal.classList.remove("is-open");
      document.body.style.overflow = "";
      if (this.lastFocused && typeof this.lastFocused.focus === "function") {
        this.lastFocused.focus();
      }
    }
  }

  class TextTransitionAnimator {
    constructor() {
      this.timer = null;
      this.prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }

    animate(elements, lang) {
      if (this.timer) {
        clearTimeout(this.timer);
        this.timer = null;
      }

      if (this.prefersReducedMotion) {
        this.swapContent(elements, lang);
        return;
      }

      elements.forEach((el) => el.classList.add("is-lang-switching"));

      this.timer = setTimeout(() => {
        this.swapContent(elements, lang);
        requestAnimationFrame(() => {
          elements.forEach((el) => el.classList.remove("is-lang-switching"));
        });
        this.timer = null;
      }, 150);
    }

    swapContent(elements, lang) {
      elements.forEach((el) => {
        const nextContent = el.getAttribute("data-" + lang);
        if (nextContent !== null) {
          el.innerHTML = nextContent;
        }
      });
    }
  }

  class I18nController {
    constructor(toggleButton, onLanguageChange) {
      this.toggleButton = toggleButton;
      this.onLanguageChange = onLanguageChange;
      this.elements = Array.from(document.querySelectorAll("[data-en][data-pt]"));
      this.animator = new TextTransitionAnimator();
      const saved = StorageService.get("lang", "en");
      this.currentLang = saved === "pt" ? "pt" : "en";
    }

    getLang() {
      return this.currentLang;
    }

    init() {
      this.apply(this.currentLang, false);
      if (!this.toggleButton) return;

      this.toggleButton.addEventListener("click", (e) => {
        const option = e.target.closest(".lang-toggle__opt");
        const nextLang =
          option && option.getAttribute("data-lang")
            ? option.getAttribute("data-lang")
            : this.currentLang === "en"
              ? "pt"
              : "en";

        if (nextLang === this.currentLang) return;
        this.apply(nextLang, true);
        StorageService.set("lang", nextLang);
      });
    }

    apply(lang, animateTransition) {
      this.currentLang = lang === "pt" ? "pt" : "en";
      document.documentElement.setAttribute(
        "lang",
        this.currentLang === "en" ? "en" : "pt-BR"
      );
      document.title = I18N.title[this.currentLang];

      if (animateTransition) {
        this.animator.animate(this.elements, this.currentLang);
      } else {
        this.elements.forEach((el) => {
          const text = el.getAttribute("data-" + this.currentLang);
          if (text !== null) el.innerHTML = text;
        });
      }

      if (this.toggleButton) {
        this.toggleButton
          .querySelectorAll(".lang-toggle__opt")
          .forEach((opt) => {
            opt.classList.toggle(
              "is-active",
              opt.getAttribute("data-lang") === this.currentLang
            );
          });
      }

      if (this.onLanguageChange) {
        this.onLanguageChange(this.currentLang);
      }
    }
  }

  class FullPageScrollController {
    constructor(sections, modal) {
      this.sections = Array.from(sections);
      this.modal = modal;
      this.isAnimating = false;
      this.wheelLockUntil = 0;
      this.prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }

    init() {
      if (!this.sections.length || this.prefersReducedMotion) return;

      window.addEventListener("wheel", (e) => this.onWheel(e), { passive: false });
      window.addEventListener("keydown", (e) => this.onKeyDown(e));
    }

    isEnabled() {
      const modalOpen = this.modal && this.modal.classList.contains("is-open");
      return (
        !modalOpen &&
        window.innerWidth > 860 &&
        window.innerHeight > 680
      );
    }

    getCurrentIndex() {
      const mid = window.scrollY + window.innerHeight * 0.45;
      let index = 0;
      for (let i = 0; i < this.sections.length; i++) {
        if (mid >= this.sections[i].offsetTop) {
          index = i;
        }
      }
      return index;
    }

    onWheel(e) {
      if (!this.isEnabled()) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (Math.abs(e.deltaY) < 8) return;

      e.preventDefault();

      const now = performance.now();
      if (this.isAnimating || now < this.wheelLockUntil) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const targetIndex = Math.min(
        this.sections.length - 1,
        Math.max(0, this.getCurrentIndex() + direction)
      );

      if (targetIndex === this.getCurrentIndex() && direction === 1 && targetIndex === this.sections.length - 1) {
        return;
      }

      this.scrollToSection(targetIndex);
    }

    onKeyDown(e) {
      if (!this.isEnabled() || this.isAnimating) return;

      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        const next = Math.min(this.sections.length - 1, this.getCurrentIndex() + 1);
        this.scrollToSection(next);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const prev = Math.max(0, this.getCurrentIndex() - 1);
        this.scrollToSection(prev);
      }
    }

    scrollToSection(index) {
      const targetEl = this.sections[index];
      if (!targetEl) return;

      const startY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const targetY = Math.min(maxScroll, targetEl.offsetTop);

      if (Math.abs(targetY - startY) < 2) return;

      this.isAnimating = true;
      const duration = 740;
      const startTime = performance.now();

      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeInOutCubic(progress);

        window.scrollTo({
          top: startY + (targetY - startY) * eased,
          behavior: "instant",
        });

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          this.isAnimating = false;
          this.wheelLockUntil = performance.now() + 140;
        }
      };

      requestAnimationFrame(step);
    }
  }

  class VisitCounterController {
    constructor(containerEl, countEl, apiUrl) {
      this.containerEl = containerEl;
      this.countEl = countEl;
      this.apiUrl = apiUrl;
      this.storageKey = "portfolio_unique_visit_v1";
      this.count = null;
    }

    async init(getLang) {
      if (!this.containerEl || !this.countEl || !this.apiUrl) return;

      const alreadyCounted = Boolean(StorageService.get(this.storageKey, ""));
      const method = alreadyCounted ? "GET" : "POST";

      try {
        const response = await fetch(this.apiUrl, { method });
        if (!response.ok) return;

        const data = await response.json();
        if (typeof data.count !== "number") return;

        if (!alreadyCounted) {
          StorageService.set(this.storageKey, "1");
        }

        this.count = data.count;
        this.render(getLang());
        this.containerEl.hidden = false;
      } catch (e) {
        /* Keep hidden if the counter API is unreachable */
      }
    }

    render(lang) {
      if (this.count === null || !this.countEl) return;
      const locale = lang === "en" ? "en-US" : "pt-BR";
      this.countEl.textContent = this.count.toLocaleString(locale);
    }
  }

  /* ---------------------------------------------------
   * App initialization
   * --------------------------------------------------- */
  // Cole aqui a URL da sua AWS Lambda Function URL ou API Gateway
  const VISIT_COUNTER_API_URL =
    "https://ftfw3wz54pjirm6e44jupupnuu0whorh.lambda-url.us-east-2.on.aws/";

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const themeController = new ThemeController(
    document.getElementById("themeToggle")
  );
  const navController = new NavigationController(
    document.querySelector(".site-header"),
    document.getElementById("navToggle"),
    document.getElementById("navMenu")
  );
  const counterAnimator = new CounterAnimator(
    document.querySelectorAll("[data-count-to]")
  );
  const revealObserver = new RevealObserver(
    document.querySelectorAll(".reveal")
  );
  const modalController = new ProjectModalController(
    document.getElementById("projectModal")
  );
  const carouselController = new ProjectsCarouselController(
    document.getElementById("projectsTrack"),
    document.getElementById("projPrev"),
    document.getElementById("projNext")
  );
  const mainSections = document.querySelectorAll("main section[id]");
  const fullPageScrollController = new FullPageScrollController(
    mainSections,
    document.getElementById("projectModal")
  );
  const scrollProgressController = new ScrollProgressController(
    document.getElementById("scrollProgress")
  );
  const sectionDotsController = new SectionDotsController(
    document.getElementById("sectionDots"),
    mainSections,
    (index) => {
      if (fullPageScrollController.isEnabled()) {
        fullPageScrollController.scrollToSection(index);
      } else {
        const section = mainSections[index];
        if (section) section.scrollIntoView({ behavior: "smooth" });
      }
    }
  );
  const visitCounterController = new VisitCounterController(
    document.getElementById("visitCounter"),
    document.getElementById("visitCount"),
    VISIT_COUNTER_API_URL
  );

  const i18nController = new I18nController(
    document.getElementById("langToggle"),
    (lang) => {
      themeController.apply(themeController.currentTheme, lang);
      navController.updateAriaLabel(lang);
      counterAnimator.refreshAll(lang);
      visitCounterController.render(lang);
    }
  );

  const getLang = () => i18nController.getLang();

  themeController.init(getLang);
  navController.init(getLang);
  counterAnimator.init(getLang);
  revealObserver.init();
  modalController.init();
  carouselController.init();
  fullPageScrollController.init();
  scrollProgressController.init();
  sectionDotsController.init();
  visitCounterController.init(getLang);
  i18nController.init();
})();
