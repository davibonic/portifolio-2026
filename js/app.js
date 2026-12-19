(() => {
  const root = document.documentElement;
  const langButton = document.querySelector(".lang-button");
  const themeButton = document.querySelector(".theme-button");
  const themeIcon = document.querySelector(".theme-icon");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  const storedLang = localStorage.getItem("lang");
  let language = storedLang === "pt" || storedLang === "en"
    ? storedLang
    : (navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en");

  function applyLanguage(nextLang) {
    language = nextLang;
    root.lang = nextLang === "pt" ? "pt-BR" : "en";
    localStorage.setItem("lang", nextLang);
    document.body.classList.add("page-changing");
    setTimeout(() => {
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;
        if (translations[nextLang][key] !== undefined) element.textContent = translations[nextLang][key];
      });
      document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        const key = element.dataset.i18nHtml;
        element.innerHTML = translations[nextLang][key];
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        const key = element.dataset.i18nAria;
        element.setAttribute("aria-label", translations[nextLang][key]);
      });
      document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const key = element.dataset.i18nAlt;
        element.setAttribute("alt", translations[nextLang][key]);
      });
      langButton.textContent = nextLang === "pt" ? "PT" : "EN";
      langButton.setAttribute("aria-label", translations[nextLang].langLabel);
      themeButton.setAttribute("aria-label", translations[nextLang].themeLabel);
      menuToggle.setAttribute("aria-label", translations[nextLang].menuOpen);
      document.querySelector(".scroll-cue").setAttribute("aria-label", translations[nextLang].scrollLabel);
      document.body.classList.remove("page-changing");
    }, 200);
  }

  langButton.addEventListener("click", () => applyLanguage(language === "pt" ? "en" : "pt"));
  applyLanguage(language);

  function applyTheme(theme) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    localStorage.setItem("theme", theme);
    themeIcon.textContent = theme === "dark" ? "☾" : "☀";
  }

  applyTheme(root.dataset.theme || "dark");
  themeButton.addEventListener("click", () => {
    themeButton.classList.add("switching");
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    setTimeout(() => themeButton.classList.remove("switching"), 350);
  });

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? translations[language].menuClose : translations[language].menuOpen);
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  document.querySelectorAll(".interactive-block").forEach((block) => {
    block.addEventListener("mousemove", (event) => {
      const rect = block.getBoundingClientRect();
      block.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      block.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll(".project-preview--featured img").forEach((image) => {
    const showPlaceholder = () => {
      image.hidden = true;
      const placeholder = image.parentElement.querySelector(".project-image-placeholder");
      if (placeholder) placeholder.hidden = false;
    };
    image.addEventListener("error", showPlaceholder);
    if (image.complete && image.naturalWidth === 0) showPlaceholder();
  });

  const navIndicator = document.querySelector(".nav-indicator");
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      const navRect = navLinks.getBoundingClientRect();
      const rect = link.getBoundingClientRect();
      navIndicator.style.opacity = "1";
      navIndicator.style.width = `${rect.width}px`;
      navIndicator.style.transform = `translateX(${rect.left - navRect.left - 10}px)`;
    });
  });
  navLinks.addEventListener("mouseleave", () => { navIndicator.style.opacity = "0"; });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:.12 });
  document.querySelectorAll(".fade-up").forEach((element,index) => {
    element.style.transitionDelay = `${(index % 4)*80}ms`;
    observer.observe(element);
  });

  document.querySelector(".contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const button = event.currentTarget.querySelector("button");
    button.firstElementChild.textContent = language === "pt" ? "Mensagem preparada ✓" : "Message prepared ✓";
  });
})();
