/* Interactive components: tabs, course explorer, glossary.
   Join / Contact forms (validation + API submit) now live in Angular:
   src/app/features/pages/join/join.ts, src/app/features/pages/contact/contact.ts
   and src/app/core/services/form-api.service.ts */

(function () {
  // ---- Tabs ----
  // Markup: an element with data-tabs that holds buttons [data-tab-target="x"]
  // and panels [data-tab-panel="x"]. Used by the course explorer.
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var buttons = box.querySelectorAll("[data-tab-target]");
    var panels = box.querySelectorAll("[data-tab-panel]");

    function show(name) {
      buttons.forEach(function (b) {
        var on = b.dataset.tabTarget === name;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on);
      });
      panels.forEach(function (p) {
        var on = p.dataset.tabPanel === name;
        p.hidden = !on;
        if (on) {
          // Restart the slide-in animation each time
          p.classList.remove("is-swapping");
          void p.offsetWidth;
          p.classList.add("is-swapping");
        }
      });
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () { show(b.dataset.tabTarget); });
    });
  });

  // ---- Glossary: filter terms as the visitor types ----
  var glossary = document.querySelector("[data-glossary]");
  if (glossary) {
    var input = glossary.querySelector("input");
    var items = glossary.querySelectorAll("dl > div");
    var empty = glossary.querySelector(".glossary-empty");

    input.addEventListener("input", function () {
      var query = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (item) {
        var match = !query || item.textContent.toLowerCase().indexOf(query) !== -1;
        item.hidden = !match;
        if (match) shown++;
      });
      empty.hidden = shown > 0;
    });
  }
})();