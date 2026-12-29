document.addEventListener("DOMContentLoaded", () => {
  // ================= SELECT ELEMENTS =================
  const navLinks = document.querySelectorAll(".navbar a");
  const sections = document.querySelectorAll("section");
  const header = document.querySelector(".header");
  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");

  // ================= SMOOTH SCROLL =================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const id = this.getAttribute("href");

      if (id === "#") return;

      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
        });

        // close mobile menu after click
        if (window.innerWidth <= 768 && navbar) {
          navbar.classList.remove("active");
        }
      }
    });
  });

  // ================= MOBILE MENU =================
  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      navbar.classList.toggle("active");
    });
  }

  // ================= SCROLL EFFECTS =================
  window.addEventListener("scroll", () => {
    // Sticky header
    if (header) {
      header.classList.toggle("sticky", window.scrollY > 50);
    }

    // Active link + animation
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;

      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }

      // Fade-in animation
      const top = section.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        section.classList.add("show");
      }
    });

    // Highlight nav link
    navLinks.forEach((link) => {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

  // ================= PAGE LOAD EFFECT =================
  window.addEventListener("load", () => {
    document.body.classList.add("loaded");
  });
  window.addEventListener("load", () => {
    window.dispatchEvent(new Event("scroll"));
  });
});
