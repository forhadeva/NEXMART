/* Local main helper script for primeusllc (replaces blocked external main.js) */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    // Initialize all Swiper containers from data-swiper-options
    if (typeof Swiper !== 'undefined') {
      document.querySelectorAll('.swiper-container').forEach(function (el) {
        if (el.swiper) return;
        var opts = {};
        var raw = el.getAttribute('data-swiper-options');
        if (raw) {
          try {
            opts = JSON.parse(raw.replace(/'/g, '"'));
          } catch (e) {
            opts = {};
          }
        }
        if (opts.nav) {
          var nextEl = el.querySelector('.swiper-button-next');
          var prevEl = el.querySelector('.swiper-button-prev');
          if (nextEl && prevEl) {
            opts.navigation = { nextEl: nextEl, prevEl: prevEl };
          }
        }
        if (opts.dots) {
          var pagEl = el.querySelector('.swiper-pagination');
          if (pagEl) {
            opts.pagination = { el: pagEl, clickable: true };
          }
        }
        try {
          new Swiper(el, opts);
        } catch (e) {}
      });
    }

    // Cart offcanvas toggle
    var cartDropdown = document.querySelector('.cart-dropdown.cart-offcanvas');
    var cartToggles = document.querySelectorAll('.cart-toggle, .fixed-add-to-cart');
    var cartCloses = document.querySelectorAll('.cart-dropdown .btn-close, .cart-dropdown .cart-overlay');

    cartToggles.forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (cartDropdown) {
          e.preventDefault();
          cartDropdown.classList.add('opened');
        }
      });
    });

    cartCloses.forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (cartDropdown) {
          e.preventDefault();
          cartDropdown.classList.remove('opened');
        }
      });
    });

    // Header "More" menu click toggle (for touch/click)
    var moreBtn = document.querySelector('.header-menu-btn > a');
    var moreWrap = document.querySelector('.header-menu-btn');
    if (moreBtn && moreWrap) {
      moreBtn.addEventListener('click', function (e) {
        e.preventDefault();
        moreWrap.classList.toggle('open');
      });
      document.addEventListener('click', function (e) {
        if (!moreWrap.contains(e.target)) {
          moreWrap.classList.remove('open');
        }
      });
    }

    // Scroll to top button
    var scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
          scrollTopBtn.classList.add('show');
        } else {
          scrollTopBtn.classList.remove('show');
        }
      });
      scrollTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });
})();
