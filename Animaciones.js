document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll('[class*="animate-"]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  elements.forEach(el => observer.observe(el));
});


/* ---------- Menú desplegable (móvil y tablet) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const boton = document.querySelector(".menu-toggle");
  const overlay = document.querySelector(".menu-overlay");
  if (!header || !boton) return;

  function abrir(abierto) {
    header.classList.toggle("menu-abierto", abierto);
    document.body.classList.toggle("menu-bloqueado", abierto);
    boton.setAttribute("aria-expanded", abierto ? "true" : "false");
  }

  boton.addEventListener("click", () => abrir(!header.classList.contains("menu-abierto")));
  overlay?.addEventListener("click", () => abrir(false));
  document.addEventListener("keydown", e => { if (e.key === "Escape") abrir(false); });
  header.querySelectorAll(".menu-panel a").forEach(a => a.addEventListener("click", () => abrir(false)));
  window.matchMedia("(min-width: 1181px)").addEventListener("change", e => { if (e.matches) abrir(false); });
});


/* ---------- Submenú "About Us" ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const menus = document.querySelectorAll(".dropdown");
  if (!menus.length) return;

  function cerrar(menu) {
    menu.classList.remove("abierto");
    menu.querySelector(".dropdown-toggle")?.setAttribute("aria-expanded", "false");
  }

  menus.forEach(menu => {
    const boton = menu.querySelector(".dropdown-toggle");
    boton?.addEventListener("click", e => {
      e.stopPropagation();
      const abierto = !menu.classList.contains("abierto");
      menus.forEach(cerrar);
      menu.classList.toggle("abierto", abierto);
      boton.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
  });

  // Cerrar al pulsar fuera o con Escape
  document.addEventListener("click", e => {
    menus.forEach(menu => { if (!menu.contains(e.target)) cerrar(menu); });
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") menus.forEach(cerrar); });
});
