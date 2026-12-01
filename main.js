// PouchQuittr site: mobile menu, header shadow, savings estimate.
(() => {
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const btn = document.querySelector(".menu-btn"), links = document.getElementById("nav-links");
  if (btn && links) {
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (e) => {
      if (e.target.closest("a")) { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }

  const spend = document.getElementById("spend");
  if (spend) {
    const fmt = (n) => "$" + Math.round(n).toLocaleString("en-US");
    const update = () => {
      const m = Number(spend.value);
      document.getElementById("spend-out").textContent = fmt(m) + (m >= 500 ? "+" : "");
      document.getElementById("year").textContent = fmt(m * 12);
      document.getElementById("five").textContent = fmt(m * 60);
      document.getElementById("ten").textContent = fmt(m * 120);
    };
    spend.addEventListener("input", update); update();
  }

})();
