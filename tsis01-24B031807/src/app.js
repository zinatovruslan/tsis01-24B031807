(function () {
  if (!window.I18N) { return; } // texts file failed to load: keep the English text from the HTML
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-lang]");

  function setLang(lang) {
    var texts = window.I18N[lang] || window.I18N.en;
    root.lang = lang in window.I18N ? lang : "en";
    document.title = texts["meta.title"];
    document.querySelector('meta[name="description"]').content = texts["meta.desc"];
    document.querySelector("nav").setAttribute("aria-label", texts["nav.label"]);
    document.querySelector(".lang").setAttribute("aria-label", texts["lang.label"]);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var text = texts[el.dataset.i18n] || window.I18N.en[el.dataset.i18n];
      if (text) { el.textContent = text; }
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === root.lang));
    });
    try { localStorage.setItem("lang", root.lang); } catch (e) { /* storage may be blocked */ }
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  var saved = "en";
  try { saved = localStorage.getItem("lang") || "en"; } catch (e) { /* ignore */ }
  setLang(saved);
})();
