const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const dots = document.querySelectorAll(".dot");
const slides = document.querySelectorAll(".testimonial-slide");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === activeSlide);
  });

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === activeSlide);
  });
}

if (slides.length && dots.length) {
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  setInterval(() => {
    showSlide(activeSlide + 1);
  }, 5200);
}

function initScrollAnimations() {
  if (window.AOS) {
    AOS.init({
      duration: 780,
      easing: "ease-out-cubic",
      once: true,
      offset: 80
    });
    return;
  }

  const animatedItems = document.querySelectorAll("[data-aos]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-animate");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16 });

  animatedItems.forEach((item) => observer.observe(item));
}

function updateParallax() {
  document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`);
}

window.addEventListener("scroll", updateParallax, { passive: true });
window.addEventListener("load", initScrollAnimations);
updateParallax();
