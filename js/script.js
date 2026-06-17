
"use strict";

document.addEventListener("DOMContentLoaded", () => {

   initMenu();
   initSearch();
   initSliders();
});





function initMenu() {
   const html = document.documentElement;
   const body = document.body;
   const icon = document.querySelector(".icon-menu");

   if (!icon) return;

   const openMenu = () => {
      html.classList.add("open-menu");
      body.classList.add("scroll-lock");
   };

   const closeMenu = () => {
      html.classList.remove("open-menu");
      body.classList.remove("scroll-lock");
   };

   const toggleMenu = () => {
      html.classList.contains("open-menu") ? closeMenu() : openMenu();
   };

   icon.addEventListener("click", toggleMenu);

   document.addEventListener("click", (e) => {
      const isInsideMenu = e.target.closest(".menu");
      const isBurger = e.target.closest(".icon-menu");

      if (!isInsideMenu && !isBurger) {
         closeMenu();
      }
   });

   document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
   });

   document.addEventListener("click", (e) => {
      const link = e.target.closest(".menu a[href^='#']");
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      closeMenu();
   });
}


function initSearch() {
   const searches = document.querySelectorAll(".search-actions-header");
   if (!searches.length) return;

   const mq = window.matchMedia("(max-width: 768px)");
   const isMobile = () => mq.matches;

   searches.forEach((search) => {
      const toggle = search.querySelector(".search-actions-header__toggle");
      const input = search.querySelector(".search-actions-header__input");

      if (!toggle || !input) return;

      const close = () => {
         search.classList.remove("active");
         toggle.setAttribute("aria-expanded", "false");
      };

      const open = () => {
         search.classList.add("active");
         toggle.setAttribute("aria-expanded", "true");
         input.focus();
      };

      const applyMode = () => {
         if (isMobile()) {
            search.classList.add("active");
            toggle.setAttribute("aria-expanded", "true");
         } else {
            close();
         }
      };

      applyMode();

      toggle.addEventListener("click", (e) => {
         if (isMobile()) return;

         e.stopPropagation();
         search.classList.contains("active") ? close() : open();
      });

      document.addEventListener("click", (e) => {
         if (isMobile()) return;
         if (!search.contains(e.target)) close();
      });

      document.addEventListener("keydown", (e) => {
         if (isMobile()) return;
         if (e.key === "Escape") close();
      });

      mq.addEventListener("change", applyMode);
   });
}



function initSliders() {
   if (document.querySelector('.slider-reviews')) {
      const sliderReviews = new Swiper('.slider-reviews', {
         loop: true,
         speed: 800,
         spaceBetween: 24,

         breakpoints: {
            320: {
               slidesPerView: 1.1,
               spaceBetween: 15,
            },
         },

         on: {
            init: updateCounters,
            slideChange: updateCounters,
         },
      });
   }
}

function updateCounters(swiperReviewsCounter) {
   swiperReviewsCounter.slides.forEach((slide) => {
      const counter = slide.querySelector(".item-reviews__counter");
      if (!counter) return;

      const index = slide.dataset.swiperSlideIndex;
      if (index === undefined) return;

      counter.textContent = String(Number(index) + 1).padStart(2, "0");
   });
}