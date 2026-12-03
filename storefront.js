/* Je T’aime Fleurs — safe Ecwid storefront enhancement */
(function () {
  "use strict";
  var ROOT = ".ec-size .ec-store";
  function init() {
    if (!document.getElementById("jtf-google-fonts")) {
      var font = document.createElement("link");
      font.id = "jtf-google-fonts";
      font.rel = "stylesheet";
      font.href = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&display=swap";
      document.head.appendChild(font);
    }
    var store = document.querySelector(ROOT);
    if (store) store.classList.add("jtf-storefront");
    document.documentElement.classList.add("jtf-storefront-active");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  if ("MutationObserver" in window) {
    new MutationObserver(init).observe(document.documentElement, {childList:true, subtree:true});
  }
  // Intentionally does not intercept navigation, cart, checkout, prices or inventory.
})();
