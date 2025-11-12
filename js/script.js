document.addEventListener("DOMContentLoaded", function () {
  // gsap animation
  gsap.registerPlugin(ScrollTrigger);

  // loading screen
  let loadingScreen = document.querySelector(".ls");
  document.body.style.overflow = "hidden";

  setTimeout(function () {
    loadingScreen.style.display = "none";
    document.body.style.overflow = "unset";
    runAnimation();
  }, 1000);

  // hamburger menu function
  const hamg = document.querySelector(".btn-menu");
  const hamgClose = document.querySelector(".btn-close");
  const navLinks = document.querySelector(".nav-links");

  hamg.addEventListener("click", () => {
    navLinks.style.top = "4rem";
  });

  hamgClose.addEventListener("click", () => {
    navLinks.style.top = "-100%";
  });

  // accordion functions
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((accordion) => {
    accordion.addEventListener("click", (e) => {
      e.stopPropagation();

      // reset
      resetAccordion();

      const body = accordion.querySelector(".body");
      const title = accordion.querySelector(".title");
      const icon = accordion.querySelector(".title > img");

      body.classList.add("active");
      icon.style.transform = "rotate(180deg)";
      icon.style.filter = "invert(1)";
      title.classList.add("active");
    });
  });

  document.addEventListener("click", resetAccordion);

  function resetAccordion() {
    accordionItems.forEach((item) => {
      const body = item.querySelector(".body");
      const title = item.querySelector(".title");
      const icon = item.querySelector(".title > img");

      body.classList.remove("active");
      title.classList.remove("active");
      icon.style.transform = "rotate(0deg)";
      icon.style.filter = "invert(0)";
    });
  }

  // hide and show navbar on scrolling
  let prevScrollPos = window.scrollY;
  const navbar = document.querySelector(".nav");

  window.onscroll = function () {
    let currentScrollPos = window.scrollY;

    if (prevScrollPos > currentScrollPos) {
      navbar.style.top = "0";
    } else {
      navbar.style.top = "-100px";
      navLinks.style.top = "-100%";
    }

    prevScrollPos = currentScrollPos;
  };

  // opan and hide sublink in navbar
  const subLink = document.querySelector(".sub-link");
  const subMenu = subLink.querySelector(".sub-menu");

  subLink.addEventListener("click", function (event) {
    event.stopPropagation(); // prevent bubbling to document
    subMenu.classList.toggle("active");
  });

  document.addEventListener("click", function (event) {
    if (!subLink.contains(event.target)) {
      subMenu.classList.remove("active");
    }
  });

  // apply owl carousel based on screen width
  const scrWidth = screen.width;

  if (scrWidth >= 1024) {
    const x = document.querySelector(".gallery");
    x.classList.remove("owl-carousel");
    x.classList.remove("owl-theme");
  }

  // owl carousel script
  $(document).ready(function () {
    $(".owl-carousel").owlCarousel({
      loop: true,
      margin: 10,
      responsive: {
        0: {
          items: 2,
        },
        768: {
          items: 4,
        },
      },
    });
  });

  // update pricing list
  const slider = document.getElementById("slider-range");
  const tooltip = document.getElementById("slider-tooltip");
  const budgetInput = document.querySelector(".form-control");
  const maxViews = document.querySelector(".max-views span");

  const VIEWS_PER_PESO = 2; // adjust this value based on your actual conversion rate

  slider.addEventListener("input", updateTooltipPosition);
  window.addEventListener("load", updateTooltipPosition);

  budgetInput.addEventListener("input", () => {
    let raw = budgetInput.value.replace(/[^\d]/g, "");
    let parsed = parseInt(raw, 10);

    if (!isNaN(parsed) && parsed >= +slider.min) {
      if (parsed > +slider.max) parsed = +slider.max;

      slider.value = parsed;
      updateTooltipPosition();
    }
  });

  // play video
  const video = document.getElementById("smlVideo");
  const playButton = document.getElementById("btn-play");

  playButton.addEventListener("click", function () {
    video.play();
    playButton.style.display = "none";
  });

  // functions
  function updateTooltipPosition() {
    const sliderWidth = slider.offsetWidth;
    const min = +slider.min;
    const max = +slider.max;

    // Round to the nearest 1000
    let value = +slider.value;
    value = Math.round(value / 1000) * 1000;

    const percent = (value - min) / (max - min);
    const thumbWidth = 16;
    const tooltipLeft = percent * (sliderWidth - thumbWidth) + thumbWidth / 1;

    const formattedValue = value.toLocaleString("en-PH");

    tooltip.style.left = `${tooltipLeft}px`;
    tooltip.textContent = "₱ " + formattedValue;

    if (document.activeElement !== budgetInput) {
      budgetInput.value = formattedValue;
    }

    // update Max Views
    const views = Math.floor(value * VIEWS_PER_PESO);
    maxViews.textContent = views.toLocaleString("en-PH");
  }

  function revealBottomAnimation(
    triggerEl,
    animateEl,
    delayValue = 0,
    stagger = 0
  ) {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        start: "100 center",
        //markers: true,
      },
    });

    tl.fromTo(
      animateEl,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 2,
        ease: "elastic.out(1,0.4)",
        delay: delayValue,
        stagger: stagger,
      }
    );
  }

  function fadeInAnimation(triggerEl, animateEl, delayValue = 0, stagger = 0) {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerEl,
        start: "100 center",
        //markers: true,
      },
    });

    tl.fromTo(
      animateEl,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        delay: delayValue,
        stagger: stagger,
      }
    );
  }

  // customizable animation
  function runAnimation() {
    // hero animation
    fadeInAnimation(".hr", ".hr-container", 0.5, 0.3);
    fadeInAnimation(".hr", ".hr-container > .header > *", 0.8, 0.3);
    fadeInAnimation(".hr", ".hr-container > .image > *", 1.1, 0.3);
    fadeInAnimation(".hr", ".hr-cover", 1.4, 0.4);

    // features animation
    fadeInAnimation(".frs", ".frs-container > .header > *", 0.5, 0.3);
    revealBottomAnimation(".frs", ".frs-container > .cards > .card", 0.8, 0.3);

    // simulation animation
    fadeInAnimation(".sml", ".sml", 0.5, 0.3);
    fadeInAnimation(".sml", ".sml-container > .video-wrapper", 0.8, 0.3);
    revealBottomAnimation(".sml", ".sml-container > .video-desc > *", 1.1, 0.3);

    // mobile UI animation
    fadeInAnimation(".mui", ".mui-container", 0.5, 0.3);
    fadeInAnimation(".mui", ".mui-container > .header > *", 0.8, 0.3);
    revealBottomAnimation(".mui", ".mui-container > .gallery > *", 1.1, 0.2);

    // price calculation
    fadeInAnimation(".prc", ".prc", 0.5, 0.3);
    fadeInAnimation(".prc", ".prc-calculation > *", 0.8, 0.3);
    fadeInAnimation(".prc", ".prc-image > *", 1.1, 0.3);

    // FAQs animation
    fadeInAnimation(".fqs", ".fqs-container > .header > *", 0.5, 0.3);
    revealBottomAnimation(
      ".fqs",
      ".fqs-container > .accordion > .accordion-item",
      0.8,
      0.3
    );
    fadeInAnimation(".fqs", ".fqs-container > .link", 1.1, 0.3);

    // rent routers animation
    fadeInAnimation(".rcr", ".rcr-container", 0.5, 0.3);
    fadeInAnimation(".rcr", ".rcr-container > .header > *", 0.5, 0.3);
    fadeInAnimation(".rcr", ".rcr-container > .image > *", 0.8, 0.3);

    // pinoy trends animation
    fadeInAnimation(".ypt", ".ypt-container", 0.3, 0.3);
    fadeInAnimation(".ypt", ".ypt-container > .header > *", 0.5, 0.3);
    fadeInAnimation(".ypt", ".ypt-container > .btn", 0.8, 0.3);
  }
});
