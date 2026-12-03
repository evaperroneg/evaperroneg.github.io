/* Renders every page from content.js. No editing needed here
   to add or change a project. */
(function () {
  "use strict";
  var S = window.SITE;
  var PREVIEW = !!S.preview;
  var body = document.body;
  var page = body.getAttribute("data-page") || "home"; // "home", "analytics" or "project"
  var slug = body.getAttribute("data-project") || "";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function isPlaceholder(v) { return /^to confirm$/i.test(String(v).trim()); }
  function ph(v) {
    return isPlaceholder(v)
      ? '<span class="placeholder">' + esc(v) + "</span>"
      : esc(v);
  }
  function el(id) { return document.getElementById(id); }
  function analyticsList() { return (S.analytics && S.analytics.projects) || []; }
  function inAnalytics(s) { return analyticsList().some(function (p) { return p.slug === s; }); }

  /* ---------- header and footer ---------- */
  function header() {
    var home = page === "home" ? "" : "index.html";
    var hasAnalytics = S.analytics && S.analytics.projects && S.analytics.projects.length;
    var links = [["Work", "#work"], ["Analytics", "business-analytics.html"], ["About", "#about"], ["CV", "#cv"], ["Contact", "#contact"]]
      .filter(function (l) { return l[0] !== "CV" || S.person.cv.ready || PREVIEW; })    // no CV link until the PDF exists
      .filter(function (l) { return l[0] !== "Analytics" || hasAnalytics; });
    return (
      '<a class="skip" href="#main">Skip to content</a>' +
      (PREVIEW ? '<div class="preview-bar" role="note">Private preview: placeholders are marked and are hidden in the public version.</div>' : "") +
      '<header class="site-header"><div class="wrap header-row">' +
      '<a class="wordmark" href="' + (home || "#top") + '">' + esc(S.person.name) + "</a>" +
      '<nav aria-label="Main"><ul class="nav">' +
      links.map(function (l) {
        var href = l[1].charAt(0) === "#" ? home + l[1] : l[1];
        var cur = l[0] === "Analytics" && (page === "analytics" || inAnalytics(slug)) ? ' aria-current="page"' : "";
        return '<li><a href="' + href + '"' + cur + ">" + l[0] + "</a></li>";
      }).join("") +
      "</ul></nav></div></header>"
    );
  }

  function footer() {
    return (
      '<footer class="site-footer"><div class="wrap footer-row">' +
      "<p>" + esc(S.person.name) + " · " + esc(S.person.title) + "</p>" +
      "<p>The projects on this site are academic or independent analyses and are not investment advice.</p>" +
      "</div></footer>"
    );
  }

  /* ---------- small builders ---------- */
  function statusPill(p) {
    if (!/progress/i.test(p.status || "")) return "";   // only work in progress is labeled
    var cls = "pill pill-progress";
    return '<span class="' + cls + '">' + esc(p.status) + "</span>";
  }

  function metaList(items) {
    var rows = items.filter(function (m) { return PREVIEW || !isPlaceholder(m[1]); });
    if (!rows.length) return "";
    return '<dl class="meta">' + rows.map(function (m) {
      return "<div><dt>" + esc(m[0]) + "</dt><dd>" + ph(m[1]) + "</dd></div>";
    }).join("") + "</dl>";
  }

  function table(t) {
    var groups = t.groupRows || [], totals = t.totalRows || [];
    var h = '<figure class="table-figure"><div class="table-scroll" tabindex="0" role="region" aria-label="' + esc(t.caption) + '">';
    h += "<table><caption>" + esc(t.caption) + (t.unit ? ' <span class="unit">(' + esc(t.unit) + ")</span>" : "") + "</caption>";
    h += "<thead><tr>" + t.head.map(function (c, i) {
      return '<th scope="col"' + (i ? ' class="num"' : "") + ">" + esc(c) + "</th>";
    }).join("") + "</tr></thead><tbody>";
    t.rows.forEach(function (r, i) {
      var cls = [];
      if (groups.indexOf(i) > -1) cls.push("group");
      if (totals.indexOf(i) > -1) cls.push("total");
      if (t.highlightRow === i) cls.push("highlight");
      h += "<tr" + (cls.length ? ' class="' + cls.join(" ") + '"' : "") + ">";
      r.forEach(function (c, j) {
        h += j === 0 ? '<th scope="row">' + esc(c) + "</th>" : '<td class="num">' + esc(c) + "</td>";
      });
      h += "</tr>";
    });
    h += "</tbody></table></div>";
    if (t.source) h += '<figcaption class="source">' + esc(t.source) + "</figcaption>";
    return h + "</figure>";
  }

  function fmt(v, f) {
    var minus = "−";
    var a = Math.abs(v);
    var s = f === "pct1" ? a.toFixed(1) + "%" : a.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    if (v < 0) return minus + s;
    if (f === "pct1" && v > 0) return "+" + s;
    return s;
  }

  /* Scale with "nice" ticks */
  function niceScale(min, max, count) {
    var span = max - min, raw = span / count;
    var mag = Math.pow(10, Math.floor(Math.log(raw) / Math.LN10));
    var step = [1, 2, 2.5, 5, 10].map(function (m) { return m * mag; }).filter(function (s) { return s >= raw; })[0];
    var lo = Math.floor(min / step) * step, hi = Math.ceil(max / step) * step, ticks = [];
    for (var t = lo; t <= hi + step / 2; t += step) ticks.push(Math.round(t * 1e6) / 1e6);
    return { lo: lo, hi: hi, ticks: ticks };
  }

  function chart(c) {
    var W = 720, H = 340, m = { t: 24, r: 16, b: 44, l: 64 };
    var iw = W - m.l - m.r, ih = H - m.t - m.b;
    var all = c.type === "pairs" ? [].concat.apply([], c.series.map(function (s) { return s.values; })) : c.values;
    var sc = niceScale(Math.min(0, Math.min.apply(null, all)), Math.max(0, Math.max.apply(null, all)), 5);
    function y(v) { return m.t + ih - (v - sc.lo) / (sc.hi - sc.lo) * ih; }
    var n = c.labels.length, band = iw / n;
    var svg = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-labelledby="ct-' + slug + " cd-" + slug + '" class="chart-svg">';
    svg += '<title id="ct-' + slug + '">' + esc(c.title) + " (" + esc(c.unit) + ")</title>";
    var desc = c.type === "pairs"
      ? c.series.map(function (s) { return s.name + ": " + c.labels.map(function (l, i) { return l + " " + fmt(s.values[i], c.format); }).join(", "); }).join(". ")
      : c.labels.map(function (l, i) { return l + " " + fmt(c.values[i], c.format); }).join(", ");
    svg += '<desc id="cd-' + slug + '">' + esc(desc) + "</desc>";
    // forecast shading
    if (c.forecastFrom != null) {
      var fx = m.l + band * c.forecastFrom;
      svg += '<rect x="' + fx + '" y="' + m.t + '" width="' + (m.l + iw - fx) + '" height="' + ih + '" class="fc-band"/>';
      svg += '<text x="' + (fx + 6) + '" y="' + (m.t + 14) + '" class="fc-label">Forecast</text>';
      svg += '<text x="' + (fx - 6) + '" y="' + (m.t + 14) + '" class="fc-label" text-anchor="end">Reported</text>';
    }
    // gridlines and ticks
    sc.ticks.forEach(function (t) {
      svg += '<line x1="' + m.l + '" x2="' + (m.l + iw) + '" y1="' + y(t) + '" y2="' + y(t) + '" class="' + (t === 0 ? "zero" : "grid") + '"/>';
      svg += '<text x="' + (m.l - 8) + '" y="' + (y(t) + 4) + '" class="tick" text-anchor="end">' +
        (c.format === "pct1" ? (t < 0 ? "−" : "") + Math.abs(t) + "%" : (t < 0 ? "−" : "") + Math.abs(t).toLocaleString("en-US")) + "</text>";
    });
    // bars
    c.labels.forEach(function (lab, i) {
      var x0 = m.l + band * i;
      if (c.type === "pairs") {
        var bw = Math.min(26, band * 0.32), gap = 3;
        c.series.forEach(function (s, k) {
          var v = s.values[i], x = x0 + band / 2 - bw - gap / 2 + k * (bw + gap);
          var top = y(Math.max(0, v)), h = Math.max(1, Math.abs(y(v) - y(0)));
          svg += '<rect x="' + x + '" y="' + top + '" width="' + bw + '" height="' + h + '" class="bar s' + k + '"><title>' + esc(s.name + " " + lab + ": " + fmt(v, c.format)) + "</title></rect>";
        });
      } else {
        var v = c.values[i], bw2 = Math.min(64, band * 0.5), x2 = x0 + (band - bw2) / 2;
        var top2 = y(Math.max(0, v)), h2 = Math.max(1, Math.abs(y(v) - y(0)));
        svg += '<rect x="' + x2 + '" y="' + top2 + '" width="' + bw2 + '" height="' + h2 + '" class="bar ' + (v < 0 ? "neg" : "pos") + '"/>';
        var ly = v < 0 ? y(v) + 18 : y(v) - 8;
        svg += '<text x="' + (x2 + bw2 / 2) + '" y="' + ly + '" class="val" text-anchor="middle">' + fmt(v, c.format) + "</text>";
      }
      svg += '<text x="' + (x0 + band / 2) + '" y="' + (m.t + ih + 24) + '" class="tick" text-anchor="middle">' + esc(lab) + "</text>";
    });
    svg += "</svg>";

    var legend = c.type === "pairs"
      ? '<ul class="legend">' + c.series.map(function (s, k) { return '<li><span class="key s' + k + '"></span>' + esc(s.name) + "</li>"; }).join("") + "</ul>"
      : "";
    // data table for screen readers and for checking
    var rows = c.type === "pairs"
      ? c.labels.map(function (l, i) { return [l].concat(c.series.map(function (s) { return fmt(s.values[i], c.format); })); })
      : c.labels.map(function (l, i) { return [l, fmt(c.values[i], c.format)]; });
    var head = c.type === "pairs" ? [c.labelHead || "Year"].concat(c.series.map(function (s) { return s.name; })) : [c.labelHead || "Year", c.unit];
    var dataTable = '<details class="chart-data"><summary>Chart data</summary>' +
      table({ caption: c.title, unit: c.unit, head: head, rows: rows }) + "</details>";

    return '<figure class="chart"><figcaption class="chart-title">' + esc(c.title) +
      ' <span class="unit">' + esc(c.unit) + " · " + esc(c.period) + "</span></figcaption>" +
      legend + '<div class="chart-scroll">' + svg + "</div>" +
      '<p class="source">' + esc(c.source) + "</p>" + dataTable + "</figure>";
  }

  function downloads(p) {
    var items = (p.downloads || []).filter(function (d) { return PREVIEW || d.ready; });
    if (!items.length) return "";
    return '<section class="block" aria-labelledby="dl-h"><h2 id="dl-h">' + esc(p.downloadsTitle || "Report and model") + '</h2><ul class="downloads">' +
      items.map(function (d) {
        return d.ready
          ? '<li><a href="' + esc(d.file) + '" download>' + esc(d.label) + "</a></li>"
          : '<li><span class="pending">' + esc(d.label) + ' <span class="placeholder">pending approval</span></span></li>';
      }).join("") + "</ul></section>";
  }

  function logo(p) {
    if (p.logo) return '<img class="logo" src="' + esc(p.logo) + '" alt="' + esc(p.company) + ' logo">';
    return PREVIEW ? '<span class="logo-slot" aria-hidden="true">Logo: ' + esc(p.company) + "</span>" : "";
  }

  /* ---------- home ---------- */
  function renderHome() {
    var P = S.person;
    var work = S.projects.map(function (p) {
      var q = p.questionDraft && !PREVIEW ? "" :
        '<p class="question">' + esc(p.question) + (p.questionDraft ? ' <span class="placeholder">draft</span>' : "") + "</p>";
      return '<li class="work-item"><div class="work-top"><span class="kicker">' + esc(p.company) + "</span>" + statusPill(p) + "</div>" +
        '<h3><a href="' + p.slug + '.html">' + esc(p.title) + "</a></h3>" + q +
        '<p class="summary">' + esc(p.summary) + "</p>" +
        '<p class="kind">' + esc(p.kind) + "</p></li>";
    }).join("");

    var cvLinks = P.cv.ready
      ? '<a class="button" href="' + esc(P.cv.en) + '">Download CV (PDF, English)</a>' +
        (P.cv.es ? ' <a class="button ghost" href="' + esc(P.cv.es) + '">CV en español (PDF)</a>' : "")
      : (PREVIEW ? '<span class="pending">CV (PDF, English) <span class="placeholder">pending your Word export</span></span>' : "");

    el("app").innerHTML =
      '<section class="hero wrap" id="top"><p class="kicker">' + esc(P.title) + "</p>" +
      "<h1>" + esc(P.name) + "</h1>" +
      S.intro.map(function (t) { return '<p class="lede">' + esc(t) + "</p>"; }).join("") + "</section>" +

      '<section class="wrap section" id="work" aria-labelledby="work-h"><h2 id="work-h">Some of my projects</h2>' +
      '<ul class="work-list">' + work + "</ul>" +
      (analyticsList().length ? '<p class="see-also">Also see <a href="business-analytics.html">Business Analytics</a>: ' + esc(S.analytics.teaser) + "</p>" : "") +
      "</section>" +

      '<section class="wrap section two-col" id="about" aria-labelledby="about-h"><h2 id="about-h">About</h2><div class="prose">' +
      S.about.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      metaList(S.about.facts) + "</div></section>" +

      (cvLinks ? '<section class="wrap section two-col" id="cv" aria-labelledby="cv-h"><h2 id="cv-h">CV</h2><div class="prose"><p>' + cvLinks + "</p></div></section>" : "") +

      '<section class="wrap section two-col" id="contact" aria-labelledby="contact-h"><h2 id="contact-h">Contact</h2><div class="prose">' +
      '<dl class="meta"><div><dt>Email</dt><dd><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a></dd></div>" +
      '<div><dt>LinkedIn</dt><dd><a href="' + esc(P.linkedin) + '" rel="noopener">Eva Perrone on LinkedIn</a></dd></div></dl></div></section>';
  }

  /* ---------- business analytics ---------- */
  function workItem(p) {
    return '<li class="work-item"><div class="work-top"><span class="kicker">' + esc(p.company) + "</span>" + statusPill(p) + "</div>" +
      '<h3><a href="' + p.slug + '.html">' + esc(p.title) + "</a></h3>" +
      '<p class="question">' + esc(p.question) + "</p>" +
      '<p class="summary">' + esc(p.summary) + "</p>" +
      '<p class="kind">' + esc(p.kind) + "</p></li>";
  }
  function renderAnalytics() {
    var A = S.analytics;
    el("app").innerHTML =
      '<section class="hero wrap" id="top"><p class="kicker">' + esc(A.kicker) + "</p><h1>" + esc(A.title) + "</h1>" +
      A.intro.map(function (t) { return '<p class="lede">' + esc(t) + "</p>"; }).join("") + "</section>" +
      '<section class="wrap section" aria-labelledby="ba-h"><h2 id="ba-h">Projects</h2><ul class="work-list">' +
      A.projects.map(workItem).join("") + "</ul></section>";
    document.title = A.title + " · " + S.person.name;
  }

  /* ---------- project ---------- */
  function renderProject() {
    var list = inAnalytics(slug) ? analyticsList() : S.projects;
    var isBA = list !== S.projects;
    var idx = -1;
    list.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    var p = list[idx];
    if (!p) { el("app").innerHTML = '<div class="wrap section"><p>Project not found. <a href="index.html#work">Back to work</a></p></div>'; return; }

    var h = '<article class="wrap project">';
    h += '<p class="crumb">' + (isBA ? '<a href="business-analytics.html">Business Analytics</a>' : '<a href="index.html#work">Work</a>') + "</p>";
    h += '<header class="project-head"><div class="work-top"><span class="kicker">' + esc(p.kind) + "</span>" + statusPill(p) + "</div>";
    h += "<h1>" + esc(p.title) + "</h1>";
    if (!(p.questionDraft && !PREVIEW)) {
      h += '<p class="dek">' + esc(p.question) + (p.questionDraft ? ' <span class="placeholder">draft</span>' : "") + "</p>";
    }
    h += logo(p) + "</header>";

    h += '<div class="project-grid"><aside class="rail" aria-label="Project details">' + metaList(p.meta) + "</aside><div class=\"main-col\">";

    if (p.inProgressNote) {
      h += '<section class="block note-progress"><p>' + esc(p.inProgressNote) + "</p></section>";
      h += '<section class="block"><h2>Planned scope</h2><ul class="plain">' + p.plan.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
    } else {
      h += '<section class="block conclusion" aria-labelledby="c-h"><h2 id="c-h" class="label">Conclusion</h2><p class="conclusion-text">' + esc(p.conclusion) + "</p>" +
        '<p><span class="label-inline">What it means.</span> ' + esc(p.implication) + "</p></section>";
      if (p.context) h += '<p class="context">' + esc(p.context) + "</p>";
      if (p.chart) h += chart(p.chart);
      h += '<section class="block"><h2>Findings</h2><ul class="findings">' + p.findings.map(function (f) {
        return "<li><strong>" + esc(f.head) + "</strong> " + esc(f.text) + "</li>";
      }).join("") + "</ul></section>";
      if (p.credit) {
        h += '<section class="block" aria-labelledby="credit-h"><h2 id="credit-h">' + esc(p.credit.title) + "</h2>" +
          p.credit.text.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + table(p.credit.table) + "</section>";
      }
      h += '<section class="block"><h2>Method and key assumptions</h2><ul class="plain">' + p.methods.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
      (p.tables || []).forEach(function (t) { h += table(t); });
      h += '<section class="block"><h2>Risks and limitations</h2><ul class="plain">' + p.risks.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
    }
    h += downloads(p);
    h += "</div></div>";

    if (list.length > 1) {
      var prev = list[(idx - 1 + list.length) % list.length];
      var next = list[(idx + 1) % list.length];
      h += '<nav class="pager" aria-label="More projects"><a href="' + prev.slug + '.html"><span class="label-inline">Previous</span> ' + esc(prev.title) + "</a>" +
        '<a href="' + next.slug + '.html"><span class="label-inline">Next</span> ' + esc(next.title) + "</a></nav>";
    }
    h += "</article>";
    el("app").innerHTML = h;
    document.title = p.title + " · " + S.person.name;
  }

  el("site-header").innerHTML = header();
  el("site-footer").innerHTML = footer();
  if (page === "home") renderHome(); else if (page === "analytics") renderAnalytics(); else renderProject();
})();
