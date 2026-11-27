// Turki Store app – Meta Pixel (same dataset the campaigns use: 1400423407816024)
// Sends: PageView on open + custom events when someone taps "order on site" / "order on WhatsApp".
// It does NOT send Purchase / InitiateCheckout, so it won't mix with the store's real conversion events.
(function () {
  var PIXEL_ID = '1400423407816024';

  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
    n.queue = []; t = b.createElement(e); t.async = !0;
    t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

  fbq('init', PIXEL_ID);
  fbq('track', 'PageView');

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.href || '';
    if (/shopturki\.com\/product\//.test(href)) {
      var slug = href.split('/product/')[1].split(/[?#]/)[0];
      fbq('trackCustom', 'AppOrderOnSite', { content_ids: [slug], source: 'app' });
    } else if (/wa\.me\//.test(href)) {
      fbq('trackCustom', 'AppOrderWhatsApp', { source: 'app' });
    }
  }, true);
})();
