(() => {
  const header = document.querySelector(".header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav");

  const setHeaderElevation = () => {
    if (!header) return;
    header.classList.toggle("is-elevated", window.scrollY > 8);
  };
  window.addEventListener("scroll", setHeaderElevation, { passive: true });
  setHeaderElevation();

  // Mobile nav
  const closeNav = () => {
    if (!navToggle || !nav) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Ouvrir le menu");
  };

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    });

    nav.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a) closeNav();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNav();
    });

    document.addEventListener("click", (e) => {
      if (!nav.classList.contains("is-open")) return;
      if (nav.contains(e.target) || navToggle.contains(e.target)) return;
      closeNav();
    });
  }

  // Smooth scroll with fixed header offset
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const href = a.getAttribute("href");
    if (!href || href.length < 2) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const offset = (header?.offsetHeight || 0) + 10;
    const y = target.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", href);
  });

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Contact form -> mailto
  const form = document.getElementById("devisForm");
  if (form) {
    const success = document.getElementById("formSuccess");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const get = (k) => (data.get(k) || "").toString().trim();

      const nom = get("nom");
      const email = get("email");
      const tel = get("tel");
      const date = get("date");
      const lieu = get("lieu");
      const invites = get("invites");
      const format = get("format");
      const message = get("message");

      const subject = encodeURIComponent(`Demande de devis — ${nom || "Client"}`);
      const body = encodeURIComponent(
`Bonjour Amely Paris,

Je souhaite un devis pour un événement.

Nom : ${nom}
Email : ${email}
Téléphone : ${tel}
Date : ${date}
Lieu : ${lieu}
Nombre d’invités : ${invites}
Format : ${format}

Détails / contraintes :
${message}

Merci !
`
      );

      const mailto = `mailto:contact.amelyparis@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailto;

      if (success) {
        success.textContent = "Ouverture de votre messagerie…";
        success.style.display = "block";
      }
    });
  }
})();