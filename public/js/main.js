/* ==========================================================
   SPHINES NIGERIA LIMITED - Basic JavaScript
   Shared header / footer, counters, filters, lightbox, forms
   ========================================================== */
(function () {
  "use strict";

  var page = document.body.getAttribute("data-page") || "home";
  var service = document.body.getAttribute("data-service") || "";

  var SERVICES = [
    { id: "cp",   href: "service-pipeline-integrity.html",   name: "Pipeline Integrity & Cathodic Protection" },
    { id: "coat", href: "service-corrosion-coating.html",    name: "Corrosion Control, Coating & Wrapping" },
    { id: "ins",  href: "service-insulation-cladding.html",  name: "Thermal Insulation & Cladding" },
    { id: "mech", href: "service-mechanical-electrical.html", name: "Mechanical & Electrical / Motor Rewinding" },
    { id: "fab",  href: "service-fabrication-scaffolding.html", name: "Fabrication, Scaffolding & Construction" },
    { id: "man",  href: "service-manpower.html",             name: "Specialized Oilfield Manpower Supply" }
  ];

  function a(cls, key) { return page === key ? cls + " active" : cls; }

  /* ---------------- Header ---------------- */
  var header =
    '<div class="topbar d-none d-md-block"><div class="container d-flex flex-wrap justify-content-between py-2">' +
      '<div>' +
        '<span class="me-4"><i class="bi bi-geo-alt-fill"></i>234 Aba/PH Expressway, Port Harcourt, Rivers State</span>' +
        '<a class="me-4" href="mailto:sphinesltd@yahoo.com"><i class="bi bi-envelope-fill"></i>sphinesltd@yahoo.com</a>' +
      '</div>' +
      '<div>' +
        '<a class="me-3" href="tel:+2348037094050"><i class="bi bi-telephone-fill"></i>+234 803 709 4050</a>' +
        '<a href="tel:+2348055801214"><i class="bi bi-telephone-fill"></i>+234 805 580 1214</a>' +
      '</div>' +
    '</div></div>' +
    '<nav class="navbar navbar-expand-lg site-nav sticky-top"><div class="container">' +
      '<a class="navbar-brand" href="index.html"><span class="brand-mark">S</span><span>SPHINES<small>Nigeria Limited &bull; Oilfield Engineers</small></span></a>' +
      '<button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>' +
      '<div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto align-items-lg-center">' +
        '<li class="nav-item"><a class="' + a("nav-link", "home") + '" href="index.html">Home</a></li>' +
        '<li class="nav-item"><a class="' + a("nav-link", "about") + '" href="about.html">About Us</a></li>' +
        '<li class="nav-item dropdown"><a class="' + a("nav-link dropdown-toggle", "services") + '" href="services.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">Services</a>' +
          '<ul class="dropdown-menu"><li><a class="dropdown-item' + (page === "services" && !service ? " active" : "") + '" href="services.html">All Services</a></li><li><hr class="dropdown-divider"></li>' +
          SERVICES.map(function (s) { return '<li><a class="dropdown-item' + (service === s.id ? " active" : "") + '" href="' + s.href + '">' + s.name + '</a></li>'; }).join("") +
          '</ul></li>' +
        '<li class="nav-item"><a class="' + a("nav-link", "hse") + '" href="hse.html">HSE</a></li>' +
        '<li class="nav-item"><a class="' + a("nav-link", "projects") + '" href="projects.html">Projects</a></li>' +
        '<li class="nav-item"><a class="' + a("nav-link", "equipment") + '" href="equipment.html">Equipment</a></li>' +
        '<li class="nav-item"><a class="' + a("nav-link", "gallery") + '" href="gallery.html">Gallery</a></li>' +
        '<li class="nav-item ms-lg-2"><a class="btn btn-accent btn-sm px-3 py-2" href="contact.html">Contact Us</a></li>' +
      '</ul></div>' +
    '</div></nav>';

  /* ---------------- Footer ---------------- */
  var year = new Date().getFullYear();
  var footer =
    '<footer class="site-footer"><div class="container"><div class="row g-4">' +
      '<div class="col-lg-4"><a class="navbar-brand text-white mb-3" href="index.html" style="color:#fff"><span class="brand-mark">S</span><span style="color:#fff">SPHINES<small>Nigeria Limited</small></span></a>' +
        '<p>Providing top quality services to the Oil &amp; Gas industry since 1988. <em>Client satisfaction, our priority.</em></p>' +
        '<p class="mb-0"><strong class="text-white">RC 118443</strong></p></div>' +
      '<div class="col-6 col-lg-2"><h5>Company</h5><ul>' +
        '<li><a href="index.html">Home</a></li><li><a href="about.html">About Us</a></li><li><a href="hse.html">HSE Policy</a></li>' +
        '<li><a href="projects.html">Projects</a></li><li><a href="equipment.html">Equipment</a></li><li><a href="gallery.html">Gallery</a></li><li><a href="contact.html">Contact</a></li></ul></div>' +
      '<div class="col-6 col-lg-3"><h5>Our Services</h5><ul>' +
        SERVICES.map(function (s) { return '<li><a href="' + s.href + '">' + s.name.split(" / ")[0] + '</a></li>'; }).join("") + '</ul></div>' +
      '<div class="col-lg-3"><h5>Reach Us</h5><ul>' +
        '<li><i class="bi bi-geo-alt-fill"></i>234 Aba/PH Expressway, P.O. Box 6769, Port Harcourt, Rivers State, Nigeria</li>' +
        '<li><i class="bi bi-telephone-fill"></i><a href="tel:+2348037094050">+234 803 709 4050</a></li>' +
        '<li><i class="bi bi-telephone-fill"></i><a href="tel:+2348055801214">+234 805 580 1214</a></li>' +
        '<li><i class="bi bi-envelope-fill"></i><a href="mailto:sphinesltd@yahoo.com">sphinesltd@yahoo.com</a></li>' +
        '<li><i class="bi bi-globe"></i>www.sphines.com</li></ul></div>' +
    '</div></div>' +
    '<div class="footer-bottom"><div class="container d-flex flex-wrap justify-content-between"><span>&copy; ' + year + ' Sphines Nigeria Limited. All rights reserved.</span><span>Client satisfaction, our priority.</span></div></div></footer>' +
    '<button id="toTop" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>';

  var h = document.getElementById("site-header"); if (h) h.innerHTML = header;
  var f = document.getElementById("site-footer"); if (f) f.innerHTML = footer;

  /* ---------------- Service sidebar ---------------- */
  var sb = document.getElementById("service-sidebar");
  if (sb) {
    sb.innerHTML =
      '<div class="list-group side-menu mb-4">' +
      SERVICES.map(function (s) { return '<a class="list-group-item list-group-item-action' + (service === s.id ? " active" : "") + '" href="' + s.href + '"><i class="bi bi-chevron-right me-2"></i>' + s.name + '</a>'; }).join("") +
      '</div>' +
      '<div class="side-card"><h4>Need a quote?</h4><p>Talk to our engineers about your pipeline, plant or manpower needs.</p>' +
      '<p class="mb-1"><i class="bi bi-telephone-fill me-2"></i><a href="tel:+2348037094050">+234 803 709 4050</a></p>' +
      '<p class="mb-3"><i class="bi bi-envelope-fill me-2"></i><a href="mailto:sphinesltd@yahoo.com">sphinesltd@yahoo.com</a></p>' +
      '<a href="contact.html" class="btn btn-accent w-100">Request a Quote</a></div>';
  }

  /* ---------------- Back to top ---------------- */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () { toTop.classList.toggle("show", window.scrollY > 400); });
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------------- Animated counters ---------------- */
  var counters = document.querySelectorAll("[data-count]");
  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10), suffix = el.getAttribute("data-suffix") || "", cur = 0;
    var step = Math.max(1, Math.ceil(target / 60));
    var t = setInterval(function () {
      cur += step; if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = cur + suffix;
    }, 25);
  }
  if ("IntersectionObserver" in window && counters.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCounter(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { io.observe(c); });
  } else { counters.forEach(runCounter); }

  /* ---------------- Gallery filter + lightbox ---------------- */
  var filterBtns = document.querySelectorAll("[data-filter]");
  var gItems = document.querySelectorAll(".g-col");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var cat = btn.getAttribute("data-filter");
      gItems.forEach(function (it) {
        it.classList.toggle("d-none", cat !== "all" && it.getAttribute("data-cat") !== cat);
      });
    });
  });
  var lbModalEl = document.getElementById("lightbox");
  if (lbModalEl && window.bootstrap) {
    var lb = new bootstrap.Modal(lbModalEl);
    document.querySelectorAll(".g-item").forEach(function (item) {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        var img = item.querySelector("img");
        document.getElementById("lightbox-img").src = item.getAttribute("href") || img.src;
        document.getElementById("lightbox-img").alt = img.alt;
        document.getElementById("lightbox-title").textContent = item.querySelector(".cap").childNodes[1].textContent;
        lb.show();
      });
    });
  }

  /* ---------------- Projects table search / filter ---------------- */
  var search = document.getElementById("projectSearch");
  var clientSel = document.getElementById("clientFilter");
  var rows = document.querySelectorAll("#projectsTable tbody tr");
  var countEl = document.getElementById("projectCount");
  function filterRows() {
    var q = search ? search.value.toLowerCase() : "", c = clientSel ? clientSel.value : "all", shown = 0;
    rows.forEach(function (r) {
      var ok = r.textContent.toLowerCase().indexOf(q) > -1 && (c === "all" || r.getAttribute("data-client") === c);
      r.classList.toggle("d-none", !ok); if (ok) shown++;
    });
    if (countEl) countEl.textContent = shown;
  }
  if (search) search.addEventListener("input", filterRows);
  if (clientSel) clientSel.addEventListener("change", filterRows);

  /* ---------------- Contact form (opens email client) ---------------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.classList.add("was-validated");
      if (!form.checkValidity()) return;
      var d = new FormData(form);
      var body = "Name: " + d.get("name") + "\nCompany: " + (d.get("company") || "-") + "\nPhone: " + (d.get("phone") || "-") + "\nEmail: " + d.get("email") + "\n\n" + d.get("message");
      window.location.href = "mailto:sphinesltd@yahoo.com?subject=" + encodeURIComponent("[Website] " + d.get("subject")) + "&body=" + encodeURIComponent(body);
      document.getElementById("formSuccess").classList.remove("d-none");
    });
  }
})();
