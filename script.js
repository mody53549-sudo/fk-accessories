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

    // لو الصفحة مش موجودة نرجع للرئيسية
    if (!targetPage) {
      pageName = "home";

      targetPage = document.querySelector(
        '[data-page="home"]'
      );
    }

    // إظهار الصفحة المطلوبة وإخفاء الباقي
    pages.forEach((page) => {
      page.classList.remove("active");
    });

    if (targetPage) {
      targetPage.classList.add("active");
    }

    // إغلاق قائمة الموبايل
    closeMenu();

    // الرجوع لأعلى الصفحة
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    // تحديث رابط الصفحة
    if (updateHash && window.location.hash !== `#${pageName}`) {
      window.location.hash = pageName;
    }
  }


  // الضغط على روابط الصفحات
  pageLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

      event.preventDefault();

      const pageName = link.dataset.pageTarget;
      const href = link.getAttribute("href");

      showPage(pageName, true);

      // زر Call Us يرجع للرئيسية وينزل لقسم التواصل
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


  // دعم أزرار الرجوع والتقدم في المتصفح
  window.addEventListener("hashchange", () => {

    const pageName = window.location.hash.substring(1) || "home";

    showPage(pageName, false);

  });


  // تحديد الصفحة عند فتح الموقع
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


 
/* ========================================
   REVIEWS SLIDER
======================================== */

function initReviewsSlider() {

  const track = document.querySelector(".review-track");
  const windowBox = document.querySelector(".review-window");
  const images = document.querySelectorAll(".review-track img");

  const prev = document.querySelector(".slider-arrow.prev");
  const next = document.querySelector(".slider-arrow.next");
  const dotsBox = document.querySelector(".slider-dots");

  if (!track || !windowBox || images.length === 0) {
    console.error("Reviews slider elements not found");
    return;
  }

  let current = 0;

  // Create dots
  dotsBox.innerHTML = "";

  images.forEach((img, index) => {

    const dot = document.createElement("button");

    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Review ${index + 1}`);

    dot.addEventListener("click", () => {
      showReview(index);
    });

    dotsBox.appendChild(dot);

  });

  const dots = dotsBox.querySelectorAll(".slider-dot");

  // Show review
  function showReview(index) {

    current = (index + images.length) % images.length;

    const width = windowBox.getBoundingClientRect().width;

    track.style.transform = `translate3d(-${current * width}px, 0, 0)`;

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });

  }

  // Previous
  prev.addEventListener("click", () => {
    showReview(current - 1);
  });

  // Next
  next.addEventListener("click", () => {
    showReview(current + 1);
  });

  // Resize
  window.addEventListener("resize", () => {
    showReview(current);
  });

  showReview(0);
}

document.addEventListener("DOMContentLoaded", initReviewsSlider);


  // ==============================
  // FOOTER YEAR
  // ==============================

  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
