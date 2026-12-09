/* Extra links that are not Drive files, such as the Google Forms for revision sheets.
   Loaded after sections-data.js and before app.js, so these items are already in the
   section lists when the page renders. Keep one entry per link. */
(function () {
  var EXTRA = [
    {
      "class": "EB2",
      "section": "Revision",
      "after": "EB2 Vocabulary Revision",
      "n": "EB2 Vocabulary Revision - Units 1 to 4 (Form)",
      "u": "https://docs.google.com/forms/d/e/1FAIpQLSeSDKKLIpaGlVQUuRCxqvCj8ckJw6GlREM2kdrv1C8plQr9Qw/viewform"
    }
  ];

  var sections = window.SECTIONS || {};

  EXTRA.forEach(function (extra) {
    var list = sections[extra["class"]] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].name !== extra.section || !list[i].items) continue;
      var items = list[i].items;
      var at = 0;
      if (extra.after) {
        for (var j = 0; j < items.length; j++) {
          if (String(items[j].n).indexOf(extra.after) === 0) { at = j + 1; break; }
        }
      }
      items.splice(at, 0, { n: extra.n, t: "file", u: extra.u });
      return;
    }
  });
})();
