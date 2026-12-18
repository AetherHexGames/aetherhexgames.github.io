/* =========================================================
   Aether Hex Games — Vanilla JS (ES6+)
   Language switching, mobile nav, galleries, reveals
   ========================================================= */

const translations = {
  en: {
    "meta.title": "Aether Hex Games | Indie Game Studio",
    "meta.title.games": "Ducky Clicker & Mech Spa | Aether Hex Games",
    "meta.title.about": "About the Studio | Aether Hex Games",
    "meta.description":
      "Aether Hex Games is a tiny indie studio making playful games. From Ducky Clicker, a cozy idle clicker, to Mech Spa, a pixel-art management sim.",
    "meta.description.games":
      "Ducky Clicker and Mech Spa: Screenshots, platforms and details for both Aether Hex Games titles. A cozy idle clicker and a pixel-art sim.",
    "meta.description.about":
      "Meet Aether Hex Games, the tiny independent studio behind Ducky Clicker and Mech Spa. Who we are, what we believe, and how to reach us.",
    "skip.link": "Skip to content",

    "nav.home": "Home",
    "nav.games": "Games",
    "nav.about": "About",
    "nav.label": "Main navigation",
    "nav.footer": "Footer navigation",
    "nav.toggle": "Toggle menu",
    "lang.label": "Language",

    "alt.logo": "Aether Hex Games logo",
    "alt.ducky.icon": "Ducky Clicker app icon showing a sailor duck",
    "alt.mech.icon": "Mech Spa app icon showing a red pixel-art mech",
    "alt.ducky.feature": "Ducky Clicker feature graphic",
    "alt.mech.feature": "Mech Spa feature graphic",

    "hero.title": "Every game with a spark of <em>aether</em>.",
    "hero.lede":
      "Aether Hex Games is a small indie studio building playful worlds, from cozy idle clickers to quirky pixel-art sims.",
    "hero.cta.games": "Explore our games",
    "hero.cta.about": "Meet the studio",
    "hero.float.ducky": "Ducky Clicker",
    "hero.float.mech": "Mech Spa",

    "featured.title": "Our games",
    "featured.lede":
      "Two titles, two very different vibes. Both made with the same obsession for feel and fun.",

    "game.ducky.name": "Ducky Clicker",
    "game.ducky.tag": "Idle Clicker",
    "game.ducky.platform.tag": "Android",
    "game.ducky.blurb":
      "Tap, customize, and collect your way through the coziest bath time on mobile. Unlock clothes, fill your bathtub of ducks, and gather a whole flock of quacky rewards.",
    "game.ducky.desc1":
      "Ducky Clicker is a chill idle clicker about raising the world's most pampered duck. Tap to earn, unlock silly hats, and fill your Duck Center with upgrades.",
    "game.ducky.desc2":
      "Every session brings new unlockables to chase. No pressure, no timers, just bubbles and quacks.",
    "game.ducky.fact.genre": "Genre",
    "game.ducky.fact.genre.value": "Idle Clicker",
    "game.ducky.fact.platform": "Platform",
    "game.ducky.fact.platform.value": "Android",
    "game.ducky.fact.price": "Price",
    "game.ducky.fact.price.value": "Free to play",
    "game.ducky.cta": "Release: Q1 2027",

    "game.mech.name": "Mech Spa",
    "game.mech.tag": "Management / Pixel art",
    "game.mech.platform.tag": "Steam",
    "game.mech.blurb":
      "Run a relaxing spa for hardworking mechs. Swap oils, refresh facemasks, and customize every hangar so clients keep coming back.",
    "game.mech.desc1":
      "Mech Spa is a pixel-art management game where battle-worn mechs come to unwind. Perform oil changes, facemasks, and other minigames to keep them gleaming.",
    "game.mech.desc2":
      "Customize the hangar, serve a colorful clientele, and grow your reputation one shiny mech at a time.",
    "game.mech.fact.genre": "Genre",
    "game.mech.fact.genre.value": "Management sim",
    "game.mech.fact.platform": "Platform",
    "game.mech.fact.platform.value": "Steam",
    "game.mech.fact.price": "Price",
    "game.mech.fact.price.value": "Premium",
    "game.mech.cta": "Buy on Steam",

    "card.cta": "View details",

    "about.title": "Built by a tiny team",
    "about.text":
      "We're a small studio that believes big fun doesn't need a big budget. Every pixel, sound, and mechanic is crafted with players in mind.",
    "about.cta": "Our story",

    "games.title": "Our games",
    "games.lede":
      "Dive into our titles. Screenshots, details, and everything that makes each title tick.",

    "gallery.title": "Screenshots",
    "gallery.prev": "Previous screenshot",
    "gallery.next": "Next screenshot",

    "alt.ducky.screen1": "Ducky Clicker customization screen",
    "alt.ducky.screen2": "Ducky Clicker unlockables screen",
    "alt.ducky.screen3": "Ducky Clicker Duck Center screen",
    "alt.ducky.screen4": "Ducky Clicker gameplay screen",
    "alt.ducky.screen5": "Ducky Clicker upgrade screen",
    "alt.mech.lobby": "Mech Spa client lobby",
    "alt.mech.facemask": "Mech Spa facemask minigame",
    "alt.mech.hangar1": "Mech Spa hangar customization",
    "alt.mech.hangar2": "Mech Spa hangar customization detail",
    "alt.mech.oil": "Mech Spa oil change minigame",

    "about.hero.title": "About the studio",
    "about.hero.lede": "Who we are, what we believe, and how to reach us.",
    "story.title": "Who we are",
    "story.p1":
      "Aether Hex Games is an independent game studio with a simple mission: make the games we'd want to play ourselves.",
    "story.p2":
      "Our name mixes the endless energy of aether with the electrifying hex. Imagination held together by careful craft.",
    "story.p3":
      "Our mission? Immerse young adult players into imaginative worlds and intriguing, thrilling lore through videogames made using engaging mechanics, high-quality artwork, and thoughtful, exciting narratives.",
    "values.title": "What we believe",
    "value1.title": "Players first",
    "value1.text":
      "Every decision starts with one question: does this make the game more fun?",
    "value2.title": "Handcrafted",
    "value2.text":
      "We'd rather ship ten great levels than a hundred forgettable ones.",
    "value3.title": "Small & focused",
    "value3.text":
      "Small team, short loops, honest scope. That's how we finish what we start.",
    "contact.title": "Say hello",
    "contact.text":
      "Questions, feedback, or just want to say hi? We read every message.",

    "cta.title": "Want to work together?",
    "cta.text":
      "Collaborations, press kits, or a friendly hello. Drop us a line and we'll get back to you.",
    "cta.button": "Get in touch",

    "footer.tagline.home": "We fill the cauldron with magic.",
    "footer.tagline.studio": "A hexing spark of human creativity.",
    "footer.contact": "Contact",
    "footer.privacy": "Privacy policy",
    "footer.rights": "All rights reserved.",

    "privacy.title": "Privacy Policy — Ducky Clicker | Aether Hex Games"
  },

  es: {
    "meta.title": "Aether Hex Games | Estudio de videojuegos indie",
    "meta.title.games": "Ducky Clicker y Mech Spa | Aether Hex Games",
    "meta.title.about": "Sobre el estudio | Aether Hex Games",
    "meta.description":
      "Aether Hex Games es un pequeño estudio indie que crea juegos divertidos: desde Ducky Clicker, un clicker idle acogedor, hasta Mech Spa, un simulador en pixel art.",
    "meta.description.games":
      "Ducky Clicker y Mech Spa: capturas, plataformas y detalles de los dos títulos de Aether Hex Games. Un clicker idle y un simulador en pixel art.",
    "meta.description.about":
      "Conoce Aether Hex Games, el pequeño estudio independiente detrás de Ducky Clicker y Mech Spa. Quiénes somos, en qué creemos y cómo contactarnos.",
    "skip.link": "Saltar al contenido",

    "nav.home": "Inicio",
    "nav.games": "Juegos",
    "nav.about": "Nosotros",
    "nav.label": "Navegación principal",
    "nav.footer": "Navegación del pie de página",
    "nav.toggle": "Abrir menú",
    "lang.label": "Idioma",

    "alt.logo": "Logotipo de Aether Hex Games",
    "alt.ducky.icon": "Ícono de Ducky Clicker con un pato marinero",
    "alt.mech.icon": "Ícono de Mech Spa con un mech rojo en pixel art",
    "alt.ducky.feature": "Gráfico promocional de Ducky Clicker",
    "alt.mech.feature": "Gráfico promocional de Mech Spa",

    "hero.title": "Juegos con una chispa de <em>éter</em>.",
    "hero.lede":
      "Aether Hex Games es un pequeño estudio indie que crea mundos juguetones, desde clickers idle acogedores hasta sims pixel art con mucha personalidad.",
    "hero.cta.games": "Explora nuestros juegos",
    "hero.cta.about": "Conoce el estudio",
    "hero.float.ducky": "Ducky Clicker",
    "hero.float.mech": "Mech Spa",

    "featured.title": "Nuestros juegos",
    "featured.lede":
      "Dos títulos, dos ambientes muy distintos, creados con la misma obsesión por el tacto y la diversión.",

    "game.ducky.name": "Ducky Clicker",
    "game.ducky.tag": "Clicker idle",
    "game.ducky.platform.tag": "Android",
    "game.ducky.blurb":
      "Toca, personaliza y colecciona durante la hora de baño más acogedora del móvil. Desbloquea atuendos, llena la bañera de patos y junta toda una bandada de recompensas.",
    "game.ducky.desc1":
      "Ducky Clicker es un clicker idle relajante sobre criar al pato más consentido del mundo. Toca para ganar, desbloquea gorros graciosos y llena tu Centro del Pato de mejoras.",
    "game.ducky.desc2":
      "Cada partida trae nuevos desbloqueos que perseguir. Sin presión, sin relojes, sólo burbujas y graznidos.",
    "game.ducky.fact.genre": "Género",
    "game.ducky.fact.genre.value": "Clicker idle",
    "game.ducky.fact.platform": "Plataforma",
    "game.ducky.fact.platform.value": "Android",
    "game.ducky.fact.price": "Precio",
    "game.ducky.fact.price.value": "Gratis",
    "game.ducky.cta": "Lanzamiento: Q1 2027",

    "game.mech.name": "Mech Spa",
    "game.mech.tag": "Gestión · Pixel art",
    "game.mech.platform.tag": "Steam",
    "game.mech.blurb":
      "Gestiona un spa relajante para mechs trabajadores. Cambia aceites, renueva mascarillas y personaliza cada hangar para que los clientes sigan volviendo.",
    "game.mech.desc1":
      "Mech Spa es un juego de gestión en pixel art donde los mechs gastados por la batalla vienen a relajarse. Haz cambios de aceite, mascarillas y otros minijuegos para dejarlos relucientes.",
    "game.mech.desc2":
      "Personaliza el hangar, atiende a una clientela colorida y haz crecer tu reputación mech a mech reluciente.",
    "game.mech.fact.genre": "Género",
    "game.mech.fact.genre.value": "Simulador de gestión",
    "game.mech.fact.platform": "Plataforma",
    "game.mech.fact.platform.value": "Steam",
    "game.mech.fact.price": "Precio",
    "game.mech.fact.price.value": "Premium",
    "game.mech.cta": "Comprar en Steam",

    "card.cta": "Ver detalles",

    "about.title": "Hecho por un equipo diminuto",
    "about.text":
      "Somos un pequeño estudio que cree que la gran diversión no necesita un gran presupuesto. Cada píxel, sonido y mecánica está pensado para los jugadores.",
    "about.cta": "Nuestra historia",

    "games.title": "Nuestros juegos",
    "games.lede":
      "Sumérgete en nuestros títulos. Capturas, detalles y todo lo que hace que cada título funcione.",

    "gallery.title": "Capturas de pantalla",
    "gallery.prev": "Captura anterior",
    "gallery.next": "Captura siguiente",

    "alt.ducky.screen1": "Pantalla de personalización de Ducky Clicker",
    "alt.ducky.screen2": "Pantalla de desbloqueos de Ducky Clicker",
    "alt.ducky.screen3": "Pantalla del Centro del Pato de Ducky Clicker",
    "alt.ducky.screen4": "Pantalla de juego de Ducky Clicker",
    "alt.ducky.screen5": "Pantalla de mejoras de Ducky Clicker",
    "alt.mech.lobby": "Lobby de clientes de Mech Spa",
    "alt.mech.facemask": "Minijuego de mascarilla de Mech Spa",
    "alt.mech.hangar1": "Personalización de hangar de Mech Spa",
    "alt.mech.hangar2": "Detalle de personalización de hangar de Mech Spa",
    "alt.mech.oil": "Minijuego de cambio de aceite de Mech Spa",

    "about.hero.title": "Sobre el estudio",
    "about.hero.lede": "Quiénes somos, en qué creemos y cómo contactarnos.",
    "story.title": "Quiénes somos",
    "story.p1":
      "Aether Hex Games es un estudio de videojuegos independiente con una misión sencilla: Hacer los juegos que nosotros querríamos jugar.",
    "story.p2":
      "Nuestro nombre mezcla la energía infinita del éter con un hechizo electrificante: Imaginación unida por una cuidadosa artesanía.",
    "story.p3":
      "Nuestra misión es envolver a jugadores jóvenes y adultos en mundos intrigantes e imaginativos, historias apasionantes a través de videogames hechos con mecánicas atractivas y arte de alta calidad.",
    "values.title": "En qué creemos",
    "value1.title": "Primero los jugadores",
    "value1.text":
      "Cada decisión empieza con una pregunta: ¿esto hace el juego más divertido?",
    "value2.title": "Hecho a mano",
    "value2.text":
      "Preferimos lanzar diez niveles geniales que cien olvidables.",
    "value3.title": "Pequeño y enfocado",
    "value3.text":
      "Equipo pequeño, ciclos cortos, alcance honesto. Así terminamos lo que empezamos.",
    "contact.title": "Salúdanos",
    "contact.text":
      "¿Preguntas, comentarios o solo quieres saludar? Leemos todos los mensajes.",

    "cta.title": "¿Quieres trabajar con nosotros?",
    "cta.text":
      "Colaboraciones, kits de prensa o un simple hola. Escríbenos y te responderemos.",
    "cta.button": "Contáctanos",

    "footer.tagline.home": "Llenamos el caldero con magia.",
    "footer.tagline.studio": "Una chispa hechizante de creatividad humana.",
    "footer.contact": "Contacto",
    "footer.privacy": "Política de privacidad",
    "footer.rights": "Todos los derechos reservados.",

    "privacy.title": "Política de Privacidad - Ducky Clicker | Aether Hex Games"
  }
};

(() => {
  "use strict";

  document.documentElement.classList.add("js");

  const STORAGE_KEY = "ahg-lang";
  const SUPPORTED = ["en", "es"];

  // Pages authored in a single language are never swapped (see data-lang-locked).
  const isLangLocked = document.documentElement.hasAttribute("data-lang-locked");

  const getInitialLang = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(stored)) return stored;
    return navigator.language && navigator.language.toLowerCase().startsWith("es")
      ? "es"
      : "en";
  };

  let currentLang = getInitialLang();

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    currentLang = SUPPORTED.includes(lang) ? lang : "en";

    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll("[data-i18n-content]").forEach((el) => {
      const key = el.getAttribute("data-i18n-content");
      if (dict[key] !== undefined) el.setAttribute("content", dict[key]);
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang__btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll(".gallery").forEach(updateGalleryButtons);
  };

  /* ---------- Language switch ---------- */
  const initLanguage = () => {
    document.querySelectorAll(".lang__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!lang || lang === currentLang) return;
        localStorage.setItem(STORAGE_KEY, lang);
        applyLanguage(lang);
      });
    });

    applyLanguage(currentLang);
  };

  /* ---------- Mobile navigation ---------- */
  const initNav = () => {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector("#site-nav");
    if (!toggle || !nav) return;

    const setOpen = (open, returnFocus = false) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      if (open) {
        // Move focus into the opened menu.
        const firstLink = nav.querySelector(".nav__link");
        if (firstLink) firstLink.focus();
      } else if (returnFocus) {
        // Return focus to the toggle when the menu is dismissed.
        toggle.focus();
      }
    };

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      setOpen(open, !open);
    });

    nav.addEventListener("click", (event) => {
      // Navigation in progress: close without stealing focus.
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) setOpen(false);
    });
  };

  /* ---------- Sticky header state ---------- */
  const initHeader = () => {
    const header = document.querySelector(".header");
    if (!header) return;

    let ticking = false;
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    update();
  };

  /* ---------- Screenshot galleries ---------- */
  const updateGalleryButtons = (gallery) => {
    const track = gallery.querySelector(".gallery__track");
    const prev = gallery.querySelector('[data-gallery="prev"]');
    const next = gallery.querySelector('[data-gallery="next"]');
    if (!track || !prev || !next) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 4;
    next.disabled = track.scrollLeft >= maxScroll - 4;
  };

  const initGalleries = () => {
    document.querySelectorAll(".gallery").forEach((gallery) => {
      const track = gallery.querySelector(".gallery__track");
      const prev = gallery.querySelector('[data-gallery="prev"]');
      const next = gallery.querySelector('[data-gallery="next"]');
      if (!track || !prev || !next) return;

      const scrollByAmount = (direction) => {
        const amount = Math.max(track.clientWidth * 0.8, 240);
        track.scrollBy({ left: direction * amount, behavior: "smooth" });
      };

      prev.addEventListener("click", () => scrollByAmount(-1));
      next.addEventListener("click", () => scrollByAmount(1));

      track.addEventListener(
        "scroll",
        () => updateGalleryButtons(gallery),
        { passive: true }
      );

      window.addEventListener("resize", () => updateGalleryButtons(gallery));

      updateGalleryButtons(gallery);
    });
  };

  /* ---------- Hero background video ---------- */
  const initHeroVideo = () => {
    const video = document.querySelector(".hero__video");
    if (!video) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const saveData =
      navigator.connection && navigator.connection.saveData === true;

    if (!reduceMotion && !saveData) return;

    // Keep the poster, drop the video payload entirely.
    video.removeAttribute("autoplay");
    video.pause();
    video.querySelectorAll("source").forEach((source) => source.remove());
    video.load();
  };

  /* ---------- Reveal on scroll ---------- */
  const initReveal = () => {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        let batch = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger siblings revealed together, capped per DESIGN.md (<= 240ms).
            entry.target.style.transitionDelay = Math.min(batch * 80, 240) + "ms";
            batch += 1;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  };

  /* ---------- Current year ---------- */
  const initYear = () => {
    document
      .querySelectorAll("[data-year]")
      .forEach((el) => (el.textContent = String(new Date().getFullYear())));
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (!isLangLocked) initLanguage();
    initHeroVideo();
    initNav();
    initHeader();
    initGalleries();
    initReveal();
    initYear();
  });
})();
