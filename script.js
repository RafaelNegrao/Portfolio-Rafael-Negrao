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
      en: "Rafael Negrão de Souza · Junior Software Engineer",
      pt: "Rafael Negrão de Souza · Engenheiro de Software Jr.",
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
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      this.elements.forEach((el) => observer.observe(el));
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

      this.lastFocused = document.activeElement;
      this.modal.classList.add("is-open");
      document.body.style.overflow = "hidden";

      const closeBtn = this.modal.querySelector(".modal__close");
      if (closeBtn) closeBtn.focus();
    }

    close() {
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

  /* ---------------------------------------------------
   * App initialization
   * --------------------------------------------------- */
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

  const i18nController = new I18nController(
    document.getElementById("langToggle"),
    (lang) => {
      themeController.apply(themeController.currentTheme, lang);
      navController.updateAriaLabel(lang);
      counterAnimator.refreshAll(lang);
    }
  );

  const getLang = () => i18nController.getLang();

  themeController.init(getLang);
  navController.init(getLang);
  counterAnimator.init(getLang);
  revealObserver.init();
  modalController.init();
  carouselController.init();
  i18nController.init();
})();
