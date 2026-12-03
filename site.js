/* Renders every page from content.js. No editing needed here
   to add or change a project. */
(function () {
  "use strict";
  var S = window.SITE;
  var PREVIEW = !!S.preview;
  var body = document.body;
  var page = body.getAttribute("data-page") || "home"; // "home", "analytics" or "project"
  var slug = body.getAttribute("data-project") || "";

  /* ---------- language: English pages at the root, Spanish pages in /es/ ---------- */
  var ES = (document.documentElement.getAttribute("lang") || "en").slice(0, 2) === "es";
  var ROOT = ES ? "../" : "";            // files (PDF, Excel, images) live at the site root
  var T = ES ? {
    skip: "Saltar al contenido", navLabel: "Principal", work: "Proyectos", analytics: "Analytics", about: "Sobre mí", cv: "CV", contact: "Contacto",
    otherLang: "English", otherLangCode: "en", otherLangLabel: "View this page in English",
    disclaimer: "Los proyectos de este sitio son análisis académicos o independientes y no constituyen asesoramiento de inversión.",
    status: { "In progress": "En curso", "Draft": "Borrador" },
    forecast: "Proyección", reported: "Reportado", year: "Año", chartData: "Datos del gráfico",
    reportAndModel: "Informe y modelo", pending: "pendiente de aprobación", dlReport: "Descargar informe (PDF)", download: "Descargar",
    someProjects: "Algunos de mis proyectos", alsoSee: "Ver también", email: "Correo", onLinkedIn: "Eva Perrone en LinkedIn",
    cvMain: "Descargar CV (PDF)", cvOther: "CV in English (PDF)",
    projects: "Proyectos", notFound: "Proyecto no encontrado.", backToWork: "Volver a proyectos", details: "Detalles del proyecto",
    plannedScope: "Alcance previsto", conclusion: "Conclusión", whatItMeans: "Qué significa.", findings: "Hallazgos",
    method: "Método y supuestos clave", risks: "Riesgos y limitaciones", more: "Más proyectos", previous: "Anterior", next: "Siguiente"
  } : {
    skip: "Skip to content", navLabel: "Main", work: "Work", analytics: "Analytics", about: "About", cv: "CV", contact: "Contact",
    otherLang: "Español", otherLangCode: "es", otherLangLabel: "Ver esta página en español",
    disclaimer: "The projects on this site are academic or independent analyses and are not investment advice.",
    status: {},
    forecast: "Forecast", reported: "Reported", year: "Year", chartData: "Chart data",
    reportAndModel: "Report and model", pending: "pending approval", dlReport: "Download report (PDF)", download: "Download",
    someProjects: "Some of my projects", alsoSee: "Also see", email: "Email", onLinkedIn: "Eva Perrone on LinkedIn",
    cvMain: "Download CV (PDF, English)", cvOther: "CV en español (PDF)",
    projects: "Projects", notFound: "Project not found.", backToWork: "Back to work", details: "Project details",
    plannedScope: "Planned scope", conclusion: "Conclusion", whatItMeans: "What it means.", findings: "Findings",
    method: "Method and key assumptions", risks: "Risks and limitations", more: "More projects", previous: "Previous", next: "Next"
  };
  function pageFile() { return page === "home" ? "" : page === "analytics" ? "business-analytics.html" : slug + ".html"; }
  function otherLangHref() { return (ES ? "../" : "es/") + pageFile(); }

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
    var links = [["work", "#work"], ["analytics", "business-analytics.html"], ["about", "#about"], ["cv", "#cv"], ["contact", "#contact"]]
      .filter(function (l) { return l[0] !== "cv" || S.person.cv.ready || PREVIEW; })    // no CV link until the PDF exists
      .filter(function (l) { return l[0] !== "analytics" || hasAnalytics; });
    return (
      '<a class="skip" href="#main">' + T.skip + "</a>" +
      (PREVIEW ? '<div class="preview-bar" role="note">Private preview: placeholders are marked and are hidden in the public version.</div>' : "") +
      '<header class="site-header"><div class="wrap header-row">' +
      '<a class="wordmark" href="' + (home || "#top") + '">' + esc(S.person.name) + "</a>" +
      '<nav aria-label="' + T.navLabel + '"><ul class="nav">' +
      links.map(function (l) {
        var href = l[1].charAt(0) === "#" ? home + l[1] : l[1];
        var cur = l[0] === "analytics" && (page === "analytics" || inAnalytics(slug)) ? ' aria-current="page"' : "";
        return '<li><a href="' + href + '"' + cur + ">" + T[l[0]] + "</a></li>";
      }).join("") +
      '<li class="lang"><a class="lang-link" href="' + otherLangHref() + '" hreflang="' + T.otherLangCode + '" lang="' + T.otherLangCode + '" aria-label="' + T.otherLangLabel + '">' + T.otherLang + "</a></li>" +
      "</ul></nav></div></header>"
    );
  }

  function footer() {
    return (
      '<footer class="site-footer"><div class="wrap footer-row">' +
      "<p>" + esc(S.person.name) + " · " + esc(S.person.title) + "</p>" +
      "<p>" + T.disclaimer + "</p>" +
      (S.photoCredits && document.body.getAttribute("data-page") === "home" ? '<p class="credits">' + esc(S.photoCredits) + "</p>" : "") +
      "</div></footer>"
    );
  }

  /* ---------- small builders ---------- */
  function statusPill(p) {
    if (!/progress|draft/i.test(p.status || "")) return "";   // only drafts and work in progress are labeled
    var cls = "pill pill-progress";
    return '<span class="' + cls + '">' + esc(T.status[p.status] || p.status) + "</span>";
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
      svg += '<text x="' + (fx + 6) + '" y="' + (m.t + 14) + '" class="fc-label">' + T.forecast + "</text>";
      svg += '<text x="' + (fx - 6) + '" y="' + (m.t + 14) + '" class="fc-label" text-anchor="end">' + T.reported + "</text>";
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
    var head = c.type === "pairs" ? [c.labelHead || T.year].concat(c.series.map(function (s) { return s.name; })) : [c.labelHead || T.year, c.unit];
    var dataTable = '<details class="chart-data"><summary>' + T.chartData + '</summary>' +
      table({ caption: c.title, unit: c.unit, head: head, rows: rows }) + "</details>";

    return '<figure class="chart"><figcaption class="chart-title">' + esc(c.title) +
      ' <span class="unit">' + esc(c.unit) + " · " + esc(c.period) + "</span></figcaption>" +
      legend + '<div class="chart-scroll">' + svg + "</div>" +
      '<p class="source">' + esc(c.source) + "</p>" + dataTable + "</figure>";
  }

  function downloads(p) {
    var items = (p.downloads || []).filter(function (d) { return PREVIEW || d.ready; });
    if (!items.length) return "";
    return '<section class="block" aria-labelledby="dl-h"><h2 id="dl-h">' + esc(p.downloadsTitle || T.reportAndModel) + '</h2><ul class="downloads">' +
      items.map(function (d) {
        return d.ready
          ? '<li><a href="' + ROOT + esc(d.file) + '" download>' + esc(d.label) + "</a></li>"
          : '<li><span class="pending">' + esc(d.label) + ' <span class="placeholder">' + T.pending + "</span></span></li>";
      }).join("") + "</ul></section>";
  }

  function topDownloads(p) {
    var items = (p.downloads || []).filter(function (d) { return d.ready; });
    if (!items.length) return "";
    items.sort(function (a, b) { return /\.(xlsx|ipynb)$/.test(b.file) - /\.(xlsx|ipynb)$/.test(a.file); });
    return '<p class="top-downloads">' + items.map(function (d, i) {
      var label = /\.pdf$/i.test(d.file) ? T.dlReport : T.download + " " + (ES ? d.label.charAt(0).toLowerCase() + d.label.slice(1) : d.label);
      return '<a class="button' + (i ? " ghost" : " solid") + '" href="' + ROOT + esc(d.file) + '" download>' + esc(label) + "</a>";
    }).join(" ") + "</p>";
  }

  function logo(p) {
    if (p.logo) return '<img class="logo" src="' + esc(p.logo) + '" alt="' + esc(p.company) + ' logo">';
    return PREVIEW ? '<span class="logo-slot" aria-hidden="true">Logo: ' + esc(p.company) + "</span>" : "";
  }

  // Original line illustrations (no company marks). Classes take the site's colour tokens, so they follow light/dark mode.
  var THUMBS = {
    // two firms combining: overlapping circles, overlap shaded
    merger:
      '<circle class="t-ln" cx="47" cy="62" r="25"/><circle class="t-ac" cx="73" cy="62" r="25"/>' +
      '<path class="t-soft" d="M60 40.6a25 25 0 0 1 0 42.8a25 25 0 0 1 0-42.8z"/>' +
      '<path class="t-ac" d="M88 26v10M83 31h10"/>',
    // venture model: moon over a rising line
    venture:
      '<path class="t-ac" d="M38 20a14 14 0 1 0 12 21a11 11 0 1 1-12-21z"/>' +
      '<path class="t-base" d="M22 94h76"/>' +
      '<path class="t-ln" d="M24 86l18-10 14 6 16-20 22-14"/>' +
      '<circle class="t-dot" cx="42" cy="76" r="3"/><circle class="t-dot" cx="56" cy="82" r="3"/><circle class="t-dot" cx="72" cy="62" r="3"/><circle class="t-dot" cx="94" cy="48" r="3"/>',
    // healthcare equity and credit: capsule over bars
    health:
      '<path class="t-base" d="M22 96h76"/>' +
      '<path class="t-ln" d="M30 96V82M44 96V74M58 96V66"/>' +
      '<g transform="rotate(-40 80 40)"><rect class="t-ln" x="60" y="30" width="40" height="20" rx="10"/>' +
      '<path class="t-fillac" d="M80 30h10a10 10 0 0 1 0 20H80z"/><path class="t-ln" d="M80 30v20"/></g>',
    // silver medal with ribbon
    medal:
      '<path class="t-ln" d="M46 20l12 32"/><path class="t-ac" d="M74 20L62 52"/>' +
      '<circle class="t-ln" cx="60" cy="74" r="22"/><circle class="t-soft2" cx="60" cy="74" r="15"/>' +
      '<text class="t-num" x="60" y="80" text-anchor="middle">2</text>',
    // city listing: house with a location pin
    listing:
      '<path class="t-base" d="M20 96h80"/>' +
      '<path class="t-ln" d="M30 96V62l24-18 24 18v34"/><path class="t-ln" d="M48 96V78h12v18"/>' +
      '<path class="t-ac" d="M88 54c-8-9-12-15-12-21a12 12 0 0 1 24 0c0 6-4 12-12 21z"/><circle class="t-dot2" cx="88" cy="33" r="4"/>'
  };
  function thumbSVG(key) {
    if (!THUMBS[key]) return "";
    return '<svg class="thumb" viewBox="0 0 120 120" role="img" aria-hidden="true" focusable="false">' +
      '<rect class="t-bg" x="0" y="0" width="120" height="120" rx="6"/>' + THUMBS[key] + "</svg>";
  }
  function logoMarks(p) {
    var L = window.LOGOS || {};
    return (p.logos || []).map(function (k) {
      if (k === "midnight") return '<img class="logo-img" src="' + ROOT + 'midnight-gaming-logo.jpg" alt="Midnight Gaming Corporation" width="94" height="94">';
      return L[k] || "";
    }).join("");
  }
  function unsplash(src, w, h) { return src + "?auto=format&fit=crop&w=" + w + (h ? "&h=" + h : "") + "&q=70"; }
  function thumbLink(p) {
    if (p.logos && p.logos.length) {
      return '<a class="logo-tile' + (p.logos.length > 1 ? " multi" : "") + '" href="' + p.slug + '.html" tabindex="-1" aria-hidden="true">' + logoMarks(p) + "</a>";
    }
    var t = p.photo
      ? '<img class="thumb-photo" src="' + unsplash(p.photo.src, 264, 264) + '" srcset="' + unsplash(p.photo.src, 152, 152) + " 152w, " +
        unsplash(p.photo.src, 264, 264) + " 264w, " + unsplash(p.photo.src, 400, 400) + ' 400w" sizes="(min-width: 640px) 132px, 76px" alt="" loading="lazy" width="132" height="132">'
      : ((S.showThumbs || PREVIEW) ? thumbSVG(p.thumb) : "");
    return t ? '<a class="thumb-link" href="' + p.slug + '.html" tabindex="-1" aria-hidden="true">' + t + "</a>" : "";
  }

  /* ---------- home ---------- */
  function renderHome() {
    var P = S.person;
    var work = S.projects.map(function (p) {
      var q = p.questionDraft && !PREVIEW ? "" :
        '<p class="question">' + esc(p.question) + (p.questionDraft ? ' <span class="placeholder">draft</span>' : "") + "</p>";
      var t = thumbLink(p);
      return '<li class="work-item' + (t ? (p.logos && p.logos.length ? " has-logo" : " has-thumb") : "") + '">' + t + '<div class="work-body"><div class="work-top"><span class="kicker">' + esc(p.company) + "</span>" + statusPill(p) + "</div>" +
        '<h3><a href="' + p.slug + '.html">' + esc(p.title) + "</a></h3>" + q +
        '<p class="summary">' + esc(p.summary) + "</p>" +
        '<p class="kind">' + esc(p.kind) + "</p></div></li>";
    }).join("");

    var cvMain = ES && P.cv.es ? P.cv.es : P.cv.en, cvOther = ES ? P.cv.en : P.cv.es;
    var cvLinks = P.cv.ready
      ? '<a class="button" href="' + ROOT + esc(cvMain) + '">' + T.cvMain + "</a>" +
        (cvOther ? ' <a class="button ghost" href="' + ROOT + esc(cvOther) + '">' + T.cvOther + "</a>" : "")
      : (PREVIEW ? '<span class="pending">CV (PDF, English) <span class="placeholder">pending your Word export</span></span>' : "");

    el("app").innerHTML =
      (S.heroPhoto ? '<div class="hero-band"><img class="hero-bg" src="' + unsplash(S.heroPhoto.src, 1800) + '" srcset="' + unsplash(S.heroPhoto.src, 1200) + " 1200w, " +
        unsplash(S.heroPhoto.src, 1800) + " 1800w, " + unsplash(S.heroPhoto.src, 2400) + ' 2400w" sizes="(orientation: portrait) 170vh, 100vw" alt="" fetchpriority="high"' +
        (S.heroPhoto.position ? ' style="object-position: ' + esc(S.heroPhoto.position) + '"' : "") + ">" : "") +
      '<section class="hero wrap" id="top">' +
      '<p class="kicker">' + esc(P.title) + "</p>" +
      "<h1>" + esc(P.name) + "</h1>" +
      S.intro.map(function (t) { return '<p class="lede">' + esc(t) + "</p>"; }).join("") + "</section>" + (S.heroPhoto ? "</div>" : "") +

      '<section class="wrap section" id="work" aria-labelledby="work-h"><h2 id="work-h">' + T.someProjects + "</h2>" +
      '<ul class="work-list">' + work + "</ul>" +
      (analyticsList().length ? '<p class="see-also">' + T.alsoSee + ' <a href="business-analytics.html">Business Analytics</a>: ' + esc(S.analytics.teaser) + "</p>" : "") +
      "</section>" +

      '<section class="wrap section two-col" id="about" aria-labelledby="about-h"><h2 id="about-h">' + T.about + '</h2><div class="prose">' +
      S.about.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      metaList(S.about.facts) + "</div></section>" +

      (cvLinks ? '<section class="wrap section two-col cv-section" id="cv" aria-labelledby="cv-h"><h2 id="cv-h">' + T.cv + '</h2><div class="prose"><p class="cv-links">' + cvLinks + "</p></div></section>" : "") +

      '<section class="wrap section two-col" id="contact" aria-labelledby="contact-h"><h2 id="contact-h">' + T.contact + '</h2><div class="prose">' +
      '<dl class="meta"><div><dt>' + T.email + '</dt><dd><a href="mailto:' + esc(P.email) + '">' + esc(P.email) + "</a></dd></div>" +
      '<div><dt>LinkedIn</dt><dd><a href="' + esc(P.linkedin) + '" rel="noopener">' + T.onLinkedIn + '</a></dd></div></dl></div></section>';
  }

  /* ---------- business analytics ---------- */
  function workItem(p) {
    var t = thumbLink(p);
    return '<li class="work-item' + (t ? (p.logos && p.logos.length ? " has-logo" : " has-thumb") : "") + '">' + t + '<div class="work-body"><div class="work-top"><span class="kicker">' + esc(p.company) + "</span>" + statusPill(p) + "</div>" +
      '<h3><a href="' + p.slug + '.html">' + esc(p.title) + "</a></h3>" +
      '<p class="question">' + esc(p.question) + "</p>" +
      '<p class="summary">' + esc(p.summary) + "</p>" +
      '<p class="kind">' + esc(p.kind) + "</p></div></li>";
  }
  function renderAnalytics() {
    var A = S.analytics;
    el("app").innerHTML =
      '<section class="hero wrap" id="top"><p class="kicker">' + esc(A.kicker) + "</p><h1>" + esc(A.title) + "</h1>" +
      A.intro.map(function (t) { return '<p class="lede">' + esc(t) + "</p>"; }).join("") + "</section>" +
      '<section class="wrap section" aria-labelledby="ba-h"><h2 id="ba-h">' + T.projects + '</h2><ul class="work-list">' +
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
    if (!p) { el("app").innerHTML = '<div class="wrap section"><p>' + T.notFound + ' <a href="index.html#work">' + T.backToWork + '</a></p></div>'; return; }

    var h = '<article class="wrap project">';
    h += '<p class="crumb">' + (isBA ? '<a href="business-analytics.html">Business Analytics</a>' : '<a href="index.html#work">' + T.work + "</a>") + "</p>";
    h += '<header class="project-head">' + (p.logos && p.logos.length ? '<div class="project-logos">' + logoMarks(p) + "</div>" : "") + '<div class="work-top"><span class="kicker">' + esc(p.kind) + "</span>" + statusPill(p) + "</div>";
    h += "<h1>" + esc(p.title) + "</h1>";
    if (!(p.questionDraft && !PREVIEW)) {
      h += '<p class="dek">' + esc(p.question) + (p.questionDraft ? ' <span class="placeholder">draft</span>' : "") + "</p>";
    }
    h += topDownloads(p) + logo(p) + "</header>";

    h += '<div class="project-grid"><aside class="rail" aria-label="' + T.details + '">' + metaList(p.meta) + "</aside><div class=\"main-col\">";

    if (p.inProgressNote) {
      h += '<section class="block note-progress"><p>' + esc(p.inProgressNote) + "</p></section>";
      h += '<section class="block"><h2>' + T.plannedScope + '</h2><ul class="plain">' + p.plan.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
    } else {
      if (p.draftNote) h += '<section class="block note-progress note-draft"><p>' + esc(p.draftNote) + "</p></section>";
      h += '<section class="block conclusion" aria-labelledby="c-h"><h2 id="c-h" class="label">' + T.conclusion + '</h2><p class="conclusion-text">' + esc(p.conclusion) + "</p>" +
        '<p><span class="label-inline">' + T.whatItMeans + '</span> ' + esc(p.implication) + "</p></section>";
      if (p.context) h += '<p class="context">' + esc(p.context) + "</p>";
      if (p.chart) h += chart(p.chart);
      h += '<section class="block"><h2>' + T.findings + '</h2><ul class="findings">' + p.findings.map(function (f) {
        return "<li><strong>" + esc(f.head) + "</strong> " + esc(f.text) + "</li>";
      }).join("") + "</ul></section>";
      if (p.credit) {
        h += '<section class="block" aria-labelledby="credit-h"><h2 id="credit-h">' + esc(p.credit.title) + "</h2>" +
          p.credit.text.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + table(p.credit.table) + "</section>";
      }
      h += '<section class="block"><h2>' + T.method + '</h2><ul class="plain">' + p.methods.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
      (p.tables || []).forEach(function (t) { h += table(t); });
      h += '<section class="block"><h2>' + T.risks + '</h2><ul class="plain">' + p.risks.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>";
    }
    h += downloads(p);
    h += "</div></div>";

    if (list.length > 1) {
      var prev = list[(idx - 1 + list.length) % list.length];
      var next = list[(idx + 1) % list.length];
      h += '<nav class="pager" aria-label="' + T.more + '">' +
        (prev.slug !== next.slug ? '<a href="' + prev.slug + '.html"><span class="label-inline">' + T.previous + '</span> ' + esc(prev.title) + "</a>" : "<span></span>") +
        '<a href="' + next.slug + '.html"><span class="label-inline">' + T.next + '</span> ' + esc(next.title) + "</a></nav>";
    }
    h += "</article>";
    el("app").innerHTML = h;
    document.title = p.title + " · " + S.person.name;
  }

  el("site-header").innerHTML = header();
  el("site-footer").innerHTML = footer();
  if (page === "home") renderHome(); else if (page === "analytics") renderAnalytics(); else renderProject();
})();
