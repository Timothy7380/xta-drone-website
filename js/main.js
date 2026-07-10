// XTA Drones — shared interactions
document.addEventListener("DOMContentLoaded", () => {
  // Categories dropdown (desktop)
  const catLink = document.querySelector("[data-dropdown-toggle]");
  const panel = document.querySelector(".dropdown-panel");
  if (catLink && panel) {
    catLink.addEventListener("click", (e) => {
      e.preventDefault();
      panel.classList.toggle("open");
    });
    document.addEventListener("click", (e) => {
      if (!panel.contains(e.target) && e.target !== catLink) {
        panel.classList.remove("open");
      }
    });
  }

  // Mobile menu
  const burger = document.querySelector(".hamburger");
  const menu = document.querySelector(".mobile-menu");
  const closeBtn = document.querySelector(".mm-close");
  if (burger && menu) {
    burger.addEventListener("click", () => {
      menu.classList.add("open");
      burger.classList.add("open");
      document.body.style.overflow = "hidden";
    });
    const close = () => {
      menu.classList.remove("open");
      burger.classList.remove("open");
      document.body.style.overflow = "";
    };
    if (closeBtn) closeBtn.addEventListener("click", close);
    menu.querySelectorAll("nav a").forEach((a) => a.addEventListener("click", close));
  }

  // Explore filter pills
  const pills = document.querySelectorAll(".pill[data-filter]");
  const cards = document.querySelectorAll(".product-card[data-cat]");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const f = pill.dataset.filter;
      cards.forEach((c) => {
        c.style.display = f === "all" || c.dataset.cat === f ? "" : "none";
      });
    });
  });

  // Contact form (demo)
  const form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const btn = form.querySelector("button[type=submit]");
      btn.textContent = "Message Sent ✓";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = "Send Message";
        btn.disabled = false;
        form.reset();
      }, 2500);
    });
  }
});
