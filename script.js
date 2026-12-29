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


  // ==============================
  // REVIEWS SLIDER
  // ==============================

  const reviewsTrack = document.querySelector(".reviews-track");
  const reviewCards = document.querySelectorAll(".review-card");
  const prevButton = document.querySelector(".reviews-prev");
  const nextButton = document.querySelector(".reviews-next");
  const dotsContainer = document.querySelector(".reviews-dots");

  let currentReview = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  if (reviewsTrack && reviewCards.length > 0) {

    // إنشاء النقاط
    if (dotsContainer) {

      dotsContainer.innerHTML = "";

      reviewCards.forEach((_, index) => {

        const dot = document.createElement("button");

        dot.classList.add("review-dot");
        dot.setAttribute("aria-label", `Review ${index + 1}`);

        dot.addEventListener("click", () => {
          showReview(index);
        });

        dotsContainer.appendChild(dot);

      });

    }

    const dots = dotsContainer
      ? dotsContainer.querySelectorAll(".review-dot")
      : [];

    function showReview(index) {

      currentReview =
        (index + reviewCards.length) % reviewCards.length;

      reviewsTrack.style.transform =
        `translateX(${currentReview * 100}%)`;

      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle(
          "active",
          dotIndex === currentReview
        );
      });

    }

    // السابق
    if (prevButton) {
      prevButton.addEventListener("click", () => {
        showReview(currentReview - 1);
      });
    }

    // التالي
    if (nextButton) {
      nextButton.addEventListener("click", () => {
        showReview(currentReview + 1);
      });
    }

    // السحب على الموبايل
    reviewsTrack.addEventListener("touchstart", (event) => {

      touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });

    reviewsTrack.addEventListener("touchend", (event) => {

      touchEndX = event.changedTouches[0].screenX;

      const difference = touchStartX - touchEndX;

      if (Math.abs(difference) > 50) {

        if (difference > 0) {
          showReview(currentReview + 1);
        } else {
          showReview(currentReview - 1);
        }

      }

    }, { passive: true });

    showReview(0);

  }


  // ==============================
  // FOOTER YEAR
  // ==============================

  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});