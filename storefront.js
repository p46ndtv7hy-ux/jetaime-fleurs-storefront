/* Je T’aime Fleurs — Ecwid storefront enhancement v2
   Visual-only layer. Does not alter Ecwid products, prices, variants, stock,
   navigation, cart, checkout, payments, or order data.
*/
(function () {
  "use strict";

  var ROOT = ".ec-size .ec-store";
  var FONT_ID = "jtf-google-fonts";
  var STYLE_ID = "jtf-storefront-runtime";

  function addFont() {
    if (document.getElementById(FONT_ID)) return;
    var link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
  }

  function markStore() {
    var store = document.querySelector(ROOT);
    if (store) {
      store.classList.add("jtf-storefront");
      document.documentElement.classList.add("jtf-storefront-active");
    }
  }

  function addRuntimeStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      .jtf-storefront { --jtf-ready: 1; }
      .jtf-storefront .grid__categories { scroll-behavior:smooth; }
    `;
    document.head.appendChild(style);
  }

  function init() {
    addFont();
    addRuntimeStyle();
    markStore();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

  /* Ecwid can redraw store content during internal navigation. Re-apply only
     the marker; no event interception and no mutation of store data. */
  if ("MutationObserver" in window && document.documentElement) {
    var scheduled = false;
    new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(function () {
        scheduled = false;
        markStore();
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
