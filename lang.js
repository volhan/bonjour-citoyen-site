(function () {
  var STORAGE_KEY = "bc_lang";
  var params = new URLSearchParams(window.location.search);
  var urlLang = params.get("lang");
  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
  var initial = (urlLang === "en" || urlLang === "fr")
    ? urlLang
    : (saved === "en" || saved === "fr")
      ? saved
      : "fr";

  function applyLang(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  applyLang(initial);

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(document.documentElement.getAttribute("data-lang") || initial);
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-set-lang"));
      });
    });
  });
})();
