(() => {
  const root = document.documentElement;
  const header = document.getElementById("header");
  const navMenu = document.getElementById("nav-menu");
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const themeToggle = document.getElementById("theme-toggle");
  const backToTop = document.getElementById("back-to-top");
  const progress = document.getElementById("scroll-progress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const savedTheme = localStorage.getItem("sarwan-portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function syncThemeButton() {
    const isLight = root.getAttribute("data-theme") === "light";
    themeToggle.innerHTML = isLight
      ? '<i class="uil uil-moon" aria-hidden="true"></i>'
      : '<i class="uil uil-sun" aria-hidden="true"></i>';
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  }

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("sarwan-portfolio-theme", nextTheme);
    syncThemeButton();
  });
  syncThemeButton();

  function closeMenu() {
    navMenu.classList.remove("show-menu");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  }
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("show-menu");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  navClose.addEventListener("click", closeMenu);
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  function updateOnScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;
    progress.style.width = progressWidth + "%";
    header.classList.toggle("is-scrolled", scrollTop > 20);
    backToTop.classList.toggle("is-visible", scrollTop > 500);

    let activeId = "home";
    sections.forEach((section) => {
      if (scrollTop + 150 >= section.offsetTop) activeId = section.id;
    });
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("active-link", isActive);
    });
  }
  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", updateOnScroll);
  updateOnScroll();


  const qualificationTabs = Array.from(document.querySelectorAll(".qualification-tab"));
  const qualificationPanels = Array.from(document.querySelectorAll(".qualification-content"));
  qualificationTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.target;
      qualificationTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-selected", String(selected));
      });
      qualificationPanels.forEach((panel) => {
        const selected = panel.id === targetId;
        panel.hidden = !selected;
        panel.classList.toggle("is-active", selected);
      });
    });
  });

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  document.getElementById("current-year").textContent = String(new Date().getFullYear());
})();