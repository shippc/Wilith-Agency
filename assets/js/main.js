/*=============== ELEMENTOS DO DOM ===============*/

const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");
const navClose = document.getElementById("nav-close");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.getElementById("header");
const scrollUpButton = document.getElementById("scroll-up");
const sections = document.querySelectorAll("section[id]");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/*=============== MOSTRAR MOBILE MENU ===============*/

const openMenu = () => {
  if (!navMenu) return;

  navMenu.classList.add("show-menu");
  navToggle?.setAttribute("aria-expanded", "true");
};

const closeMenu = () => {
  if (!navMenu) return;

  navMenu.classList.remove("show-menu");
  navToggle?.setAttribute("aria-expanded", "false");
};

navToggle?.addEventListener("click", openMenu);
navClose?.addEventListener("click", closeMenu);

navToggle?.setAttribute(
  "aria-expanded",
  String(navMenu?.classList.contains("show-menu") ?? false),
);

/*=============== REMOVER MOBILE MENU ===============*/

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

/* Fechar menu com a tecla ESC */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu?.classList.contains("show-menu")) {
    closeMenu();
    navToggle?.focus();
  }
});

/*=============== MUDAR O ESTILO DO HEADER ===============*/

const bgHeader = () => {
  header?.classList.toggle("bg-header", window.scrollY >= 50);
};

/*=============== MOSTRAR BOTÃO DE SUBIR PRA CIMA ===============*/

const scrollUp = () => {
  scrollUpButton?.classList.toggle("show-scroll", window.scrollY >= 350);
};

/*=============== ATIVAR SEÇÕES DO LINK AO SCROLLAR ===============*/

const sectionLinks = Array.from(sections)
  .map((section) => ({
    section,
    link: Array.from(navLinks).find(
      (link) => link.getAttribute("href") === `#${section.id}`,
    ),
  }))
  .filter(({ link }) => link);

const scrollActive = () => {
  const offset = 50;

  sectionLinks.forEach(({ section, link }) => {
    const { top, bottom } = section.getBoundingClientRect();

    const isActive = top <= offset && bottom > offset;

    link.classList.toggle("active-link", isActive);
  });
};

/*=============== GERENCIAR EVENTOS DE SCROLL ===============*/

const handleScroll = () => {
  bgHeader();
  scrollUp();
  scrollActive();
};

let scrollScheduled = false;

window.addEventListener(
  "scroll",
  () => {
    if (scrollScheduled) return;

    scrollScheduled = true;

    window.requestAnimationFrame(() => {
      handleScroll();
      scrollScheduled = false;
    });
  },
  { passive: true },
);

window.addEventListener("resize", handleScroll);

/* Executar ao carregar a página */

handleScroll();

/*=============== SERVIÇOS COM SWIPER ===============*/

const servicesSwiper = document.querySelector(".services-swiper");

let swiperServices = null;

if (servicesSwiper && typeof Swiper === "function") {
  const servicesSection = servicesSwiper.closest(".services");

  const nextButton = servicesSection?.querySelector(".swiper-button-next");

  const prevButton = servicesSection?.querySelector(".swiper-button-prev");

  swiperServices = new Swiper(servicesSwiper, {
    loop: true,
    grabCursor: true,
    spaceBetween: 24,
    slidesPerView: "auto",

    speed: prefersReducedMotion ? 0 : 600,

    autoplay: prefersReducedMotion
      ? false
      : {
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },

    navigation:
      nextButton && prevButton
        ? {
            nextEl: nextButton,
            prevEl: prevButton,
          }
        : false,
  });
}

/*=============== REVELAR RECURSOS AO SCROLLAR ===============*/

if (typeof ScrollReveal === "function" && !prefersReducedMotion) {
  const sr = ScrollReveal({
    origin: "top",
    distance: "100px",
    duration: 2500,
    delay: 400,
    reset: false,
  });

  sr.reveal(
    ".home-content, .services-data, .services-swiper, .footer-container",
  );

  sr.reveal(".home-images", {
    origin: "bottom",
    delay: 1000,
  });

  sr.reveal(".about-image, .contact-img", {
    origin: "left",
  });

  sr.reveal(".about-data, .contact-data", {
    origin: "right",
  });

  sr.reveal(".projects-card", {
    interval: 100,
  });

  sr.reveal(".projects-actions", {
    origin: "bottom",
    distance: "30px",
    delay: 200,
  });
}
