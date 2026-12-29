
document.addEventListener("DOMContentLoaded", () => {

  // ==============================
  // MOBILE NAVBAR
  // ==============================

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  function closeMenu() {
    if (!menuToggle || !mainNav) return;

    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );
    });

    document.addEventListener("click", (event) => {
      if (
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

  }


  // ==============================
  // PAGE NAVIGATION
  // ==============================

  const pages = document.querySelectorAll(".page-view");
  const pageLinks = document.querySelectorAll("[data-page-target]");

  function showPage(pageName, updateHash = false) {

    let targetPage = document.querySelector(
      `[data-page="${pageName}"]`
    );

    if (!targetPage) {
      pageName = "home";

      targetPage = document.querySelector(
        '[data-page="home"]'
      );
    }

    pages.forEach((page) => {
      page.classList.remove("active");
    });

    if (targetPage) {
      targetPage.classList.add("active");
    }

    closeMenu();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    if (updateHash && window.location.hash !== `#${pageName}`) {
      window.location.hash = pageName;
    }
  }


  pageLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

      event.preventDefault();

      const pageName = link.dataset.pageTarget;
      const href = link.getAttribute("href");

      showPage(pageName, true);

      if (href === "#contact") {

        setTimeout(() => {

          const contactSection = document.querySelector("#contact");

          if (contactSection) {
            contactSection.scrollIntoView({
              behavior: "smooth",
              block: "start"
            });
          }

        }, 150);

      }

    });

  });


  // Browser Back / Forward

  window.addEventListener("hashchange", () => {

    const pageName = window.location.hash.substring(1) || "home";

    showPage(pageName, false);

  });


  // Initial Page

  const initialPage = window.location.hash.substring(1) || "home";

  showPage(initialPage, false);


  // ==============================
  // SMOOTH SCROLL
  // ==============================

  const scrollLinks = document.querySelectorAll(
    'a[href^="#"]:not([data-page-target])'
  );

  scrollLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {

        event.preventDefault();

        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        closeMenu();

      }

    });

  });


  // ==============================
  // REVIEWS SLIDER
  // ==============================

  const track = document.querySelector(".review-track");
  const reviewWindow = document.querySelector(".review-window");
  const images = document.querySelectorAll(".review-track img");

  const prevButton = document.querySelector(".slider-arrow.prev");
  const nextButton = document.querySelector(".slider-arrow.next");
  const dotsBox = document.querySelector(".slider-dots");

  if (
    track &&
    reviewWindow &&
    images.length > 0 &&
    prevButton &&
    nextButton &&
    dotsBox
  ) {

    let currentReview = 0;

    // Create Dots

    dotsBox.innerHTML = "";

    images.forEach((img, index) => {

      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "slider-dot";

      dot.setAttribute(
        "aria-label",
        `Review ${index + 1}`
      );

      dot.addEventListener("click", () => {
        showReview(index);
      });

      dotsBox.appendChild(dot);

    });


    const dots = dotsBox.querySelectorAll(".slider-dot");


    // Show Review

    function showReview(index) {

      currentReview =
        (index + images.length) % images.length;

      const slideWidth = reviewWindow.clientWidth;

      track.style.transform =
        `translate3d(-${currentReview * slideWidth}px, 0, 0)`;

      dots.forEach((dot, i) => {

        dot.classList.toggle(
          "active",
          i === currentReview
        );

      });

    }


    // Previous Button

    prevButton.addEventListener("click", () => {

      showReview(currentReview - 1);

    });


    // Next Button

    nextButton.addEventListener("click", () => {

      showReview(currentReview + 1);

    });


    // Resize

    window.addEventListener("resize", () => {

      showReview(currentReview);

    });


    // First Review

    showReview(0);

  } else {

    console.warn("Reviews slider: Some elements are missing.");

  }


  // ==============================
  // FOOTER YEAR
  // ==============================

  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
