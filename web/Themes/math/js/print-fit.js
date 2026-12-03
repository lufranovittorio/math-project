// Printing: a formula wider than the printed column would be cut at the edge
// of the page, because on paper nothing can scroll. Before printing, the text
// is laid out at the width of the printed column (A4 with the margins of the
// @page rule in theme-math.css: 210mm - 2 x 14mm = 182mm), and every formula
// that does not fit is scaled down just enough to fit. After printing the
// page is restored. print.html calls window.mathPrintFit.fit() itself before
// opening the print dialog; on the other pages the beforeprint event does it.
(function () {
  "use strict";

  var root = document.documentElement;
  var CLASS = "math-printing";
  var shrunk = [];

  // The nearest ancestor that is laid out as a block, whose width bounds an
  // inline formula.
  function blockParent(node) {
    var el = node.parentElement;
    while (el && el !== document.body) {
      var display = window.getComputedStyle(el).display;
      if (display !== "inline" && display !== "contents") return el;
      el = el.parentElement;
    }
    return document.body;
  }

  function shrink(math, ratio) {
    var size = parseFloat(window.getComputedStyle(math).fontSize);
    if (!size || !(ratio > 0)) return;
    shrunk.push([math, math.style.fontSize]);
    math.style.fontSize = (size * ratio * 0.98) + "px";
  }

  function restore() {
    shrunk.forEach(function (entry) { entry[0].style.fontSize = entry[1]; });
    shrunk = [];
    root.classList.remove(CLASS);
  }

  function fit() {
    restore();
    root.classList.add(CLASS);
    // Displayed formulas: the display box has the column width and scrolls
    // when the formula is wider.
    Array.prototype.forEach.call(document.querySelectorAll(".main-text .MathJax_Display"), function (box) {
      var avail = box.clientWidth, need = box.scrollWidth;
      if (avail > 0 && need > avail + 1) {
        var math = box.querySelector(".MathJax");
        if (math) shrink(math, avail / need);
      }
    });
    // Formulas inside a line of text.
    Array.prototype.forEach.call(document.querySelectorAll(".main-text .MathJax"), function (math) {
      if (math.closest(".MathJax_Display")) return;
      var width = math.getBoundingClientRect().width;
      var avail = blockParent(math).clientWidth;
      if (avail > 0 && width > avail + 1) shrink(math, avail / width);
    });
  }

  window.mathPrintFit = { fit: fit, restore: restore };
  window.addEventListener("beforeprint", function () {
    if (!root.classList.contains(CLASS)) fit();
  });
  window.addEventListener("afterprint", restore);
})();
