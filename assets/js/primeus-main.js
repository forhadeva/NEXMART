/* Local main helper script for primeusllc (replaces blocked external main.js) */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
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
