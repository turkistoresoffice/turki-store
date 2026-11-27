// Turki Store app – add UTM tags to every shopturki.com link (static + dynamic)
(function () {
  var UTM = { utm_source: 'app', utm_medium: 'pwa', utm_campaign: 'turki_app' };

  function tag(url) {
    try {
      var u = new URL(url, location.href);
      if (!/(^|\.)shopturki\.com$/.test(u.hostname)) return url;
      for (var k in UTM) if (!u.searchParams.has(k)) u.searchParams.set(k, UTM[k]);
      return u.toString();
    } catch (e) { return url; }
  }

  function fixLinks(root) {
    (root || document).querySelectorAll('a[href*="shopturki.com"]').forEach(function (a) {
      var t = tag(a.href);
      if (t !== a.href) a.href = t;
    });
  }

  // links already on the page
  document.addEventListener('DOMContentLoaded', function () { fixLinks(); });

  // links added later (product cards, popups, "load more")
  new MutationObserver(function () { fixLinks(); })
    .observe(document.documentElement, { childList: true, subtree: true });

  // catch clicks just in case a link was created and clicked instantly
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="shopturki.com"]');
    if (a) a.href = tag(a.href);
  }, true);

  // window.open('https://shopturki.com/...')
  var _open = window.open;
  window.open = function (url) {
    arguments[0] = typeof url === 'string' ? tag(url) : url;
    return _open.apply(window, arguments);
  };
})();
