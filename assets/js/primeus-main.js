/* Local main & cart script for primeusllc (replaces blocked external main.js & addToCart.js) */
(function () {
  var CART_KEY = 'primeus_cart';

  function loadCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  function parsePrice(text) {
    var m = String(text || '').replace(/,/g, '').match(/[\d.]+/);
    return m ? parseFloat(m[0]) : 0;
  }

  function extractProductFromCard(el) {
    var card = el.closest('.tp-product-card, .product.style-6, .product-wrap');
    if (!card) return null;
    var id = el.getAttribute('data-id') || '';
    var titleEl = card.querySelector('.tp-product-title, .product-name a, .product-name');
    var priceEl = card.querySelector('.disct-price, .new-price, .product-price');
    var imgEl = card.querySelector('img');
    var title = titleEl ? titleEl.textContent.trim() : 'Product';
    var price = priceEl ? parsePrice(priceEl.textContent) : 0;
    var img = imgEl ? (imgEl.getAttribute('src') || imgEl.getAttribute('data-src') || '') : '';
    if (!id) id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return { id: id, title: title, price: price, img: img };
  }

  function syncCardButtons(cart) {
    var qtyMap = {};
    cart.forEach(function (item) {
      qtyMap[item.id] = item.qty;
    });

    document.querySelectorAll('.quantity-container').forEach(function (wrap) {
      var openBtn = wrap.querySelector('.open-quantity-btn');
      var qtyBox = wrap.querySelector('.quantity-box');
      var qtySpan = wrap.querySelector('.quantity');
      if (!openBtn || !qtyBox || !qtySpan) return;
      var id = openBtn.getAttribute('data-id');
      var qty = qtyMap[id] || 0;
      qtySpan.textContent = qty;
      if (qty > 0) {
        openBtn.classList.add('hidden');
        qtyBox.classList.remove('hidden');
      } else {
        openBtn.classList.remove('hidden');
        qtyBox.classList.add('hidden');
      }
    });
  }

  function updateCartUI() {
    var cart = loadCart();
    var totalQty = 0;
    var subtotal = 0;
    cart.forEach(function (item) {
      totalQty += item.qty;
      subtotal += item.price * item.qty;
    });

    document.querySelectorAll('.cart-count').forEach(function (el) {
      el.textContent = totalQty;
    });

    var sidebarPrice = document.getElementById('sidebar_card_price');
    if (sidebarPrice) {
      sidebarPrice.textContent = '$' + subtotal.toFixed(2);
    }

    syncCardButtons(cart);

    // Render inside offcanvas dropdown-box
    var dropdownBox = document.querySelector('.cart-dropdown.cart-offcanvas .dropdown-box');
    if (!dropdownBox) return;

    var headerEl = dropdownBox.querySelector('.cart-header');
    var headerHtml = headerEl
      ? headerEl.outerHTML
      : '<div class="cart-header"><span>Shopping Cart</span><a href="#" class="btn-close">Close</a></div>';

    if (cart.length === 0) {
      dropdownBox.innerHTML =
        headerHtml +
        '<div style="display:block;width:100%;height:100%;text-align:center;position:relative;min-height:260px;">' +
        '<div style="width:100%;position:absolute;top:45%;left:50%;transform:translate(-50%,-50%);">' +
        '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom:12px;"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
        '<p style="font-size:16px;color:var(--title-color);font-weight:600;margin-top:12px;">No items in your cart!</p>' +
        '</div></div>';
    } else {
      var itemsHtml = '<div class="primeus-cart-items">';
      cart.forEach(function (item) {
        itemsHtml +=
          '<div class="primeus-cart-item" data-cart-id="' + item.id + '">' +
          '<img src="' + item.img + '" alt="" />' +
          '<div class="primeus-cart-item-info">' +
          '<div class="primeus-cart-item-title">' + item.title + '</div>' +
          '<div class="primeus-cart-item-price">$' + (item.price * item.qty).toFixed(2) + '</div>' +
          '<div class="primeus-cart-qty">' +
          '<button type="button" class="primeus-cart-dec" data-id="' + item.id + '">-</button>' +
          '<span>' + item.qty + '</span>' +
          '<button type="button" class="primeus-cart-inc" data-id="' + item.id + '">+</button>' +
          '</div>' +
          '</div>' +
          '<button type="button" class="primeus-cart-remove" data-id="' + item.id + '" title="Remove">&times;</button>' +
          '</div>';
      });
      itemsHtml += '</div>';

      var footerHtml =
        '<div class="primeus-cart-footer">' +
        '<div class="primeus-cart-subtotal"><span>Subtotal</span><span>$' + subtotal.toFixed(2) + '</span></div>' +
        '<a href="checkout.html" class="primeus-checkout-btn">Proceed to Checkout</a>' +
        '</div>';

      dropdownBox.innerHTML = headerHtml + itemsHtml + footerHtml;
    }
  }

  function addItem(product, delta) {
    if (!product) return;
    var cart = loadCart();
    var existing = cart.find(function (i) { return i.id === product.id; });
    if (existing) {
      existing.qty += delta;
      if (existing.qty <= 0) {
        cart = cart.filter(function (i) { return i.id !== product.id; });
      }
    } else if (delta > 0) {
      cart.push({ id: product.id, title: product.title, price: product.price, img: product.img, qty: delta });
    }
    saveCart(cart);
    updateCartUI();
  }

  function changeQtyById(id, delta) {
    var cart = loadCart();
    var existing = cart.find(function (i) { return i.id === id; });
    if (!existing) return;
    existing.qty += delta;
    if (existing.qty <= 0) {
      cart = cart.filter(function (i) { return i.id !== id; });
    }
    saveCart(cart);
    updateCartUI();
  }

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

    // Delegated click handlers for cart open/close and Add To Cart / + / - / Buy Now
    var cartDropdown = document.querySelector('.cart-dropdown.cart-offcanvas');

    document.addEventListener('click', function (e) {
      var openBtn = e.target.closest('.open-quantity-btn');
      if (openBtn) {
        e.preventDefault();
        addItem(extractProductFromCard(openBtn), 1);
        if (typeof toastr !== 'undefined') toastr.success('Added to cart!');
        return;
      }

      var incBtn = e.target.closest('.increase-btn');
      if (incBtn) {
        e.preventDefault();
        addItem(extractProductFromCard(incBtn), 1);
        return;
      }

      var decBtn = e.target.closest('.decrease-btn');
      if (decBtn) {
        e.preventDefault();
        addItem(extractProductFromCard(decBtn), -1);
        return;
      }

      var buyBtn = e.target.closest('.buyNow-btn');
      if (buyBtn) {
        e.preventDefault();
        addItem(extractProductFromCard(buyBtn), 1);
        window.location.href = 'checkout.html';
        return;
      }

      var cartInc = e.target.closest('.primeus-cart-inc');
      if (cartInc) {
        e.preventDefault();
        changeQtyById(cartInc.getAttribute('data-id'), 1);
        return;
      }

      var cartDec = e.target.closest('.primeus-cart-dec');
      if (cartDec) {
        e.preventDefault();
        changeQtyById(cartDec.getAttribute('data-id'), -1);
        return;
      }

      var cartRem = e.target.closest('.primeus-cart-remove');
      if (cartRem) {
        e.preventDefault();
        changeQtyById(cartRem.getAttribute('data-id'), -9999);
        return;
      }

      if (e.target.closest('.cart-toggle, .fixed-add-to-cart')) {
        e.preventDefault();
        if (cartDropdown) cartDropdown.classList.add('opened');
        return;
      }

      if (e.target.closest('.cart-dropdown .btn-close, .cart-dropdown .cart-overlay')) {
        e.preventDefault();
        if (cartDropdown) cartDropdown.classList.remove('opened');
      }
    });

    // Header "More" menu click toggle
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

    updateCartUI();
  });
})();
