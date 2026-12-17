"use strict";

var PROJECTS = [
  {
    cat: "uiux",
    cats: ["uiux", "web"],
    img: "corehealth-ux",
    title: "CoreHealth",
    sub: "",
    color: "#2d9cdb",
    alpha: 16,
    url: "#",
    desc: "Explore CoreHealth's UX research, design, and activity tracking experience with challenges, rewards, and leaderboards.",
    tags: [
      "UX Research",
      "UI/UX Design",
      "Wireframing",
      "Mobile App",
      "Health & Fitness"
    ]
  },
  {
    cat: "uiux",
    img: "food-junction",
    title: "Food Junction",
    sub: "(Redesign)",
    color: "#f70936",
    alpha: 15,
    url: "#",
    desc: "Redesigning the food-ordering experience with simpler navigation and a seamless user journey.",
    tags: [
      "UX Research",
      "App Redesign",
      "Wireframing",
      "UI Design"
    ]
  },
  {
    cat: "uiux",
    cats: ["uiux", "web"],
    img: "pune-metro",
    title: "Pune Metro",
    sub: "(Service Design)",
    color: "#9b51e0",
    alpha: 18,
    url: "#",
    desc: "A smart metro app designed to make Pune travel easier with route planning, live metro information, station details, and convenient ticket booking.",
    tags: [
      "Service Design",
      "UX Design",
      "User Journey",
      "UI/UX"
    ]
  },
  {
    cat: "uiux",
    img: "kia-seltos",
    title: "KIA Seltos",
    sub: "(Usability Testing)",
    color: "#9b51e0",
    alpha: 18,
    url: "#",
    desc: "Improving the in-car dashboard experience through usability testing to make controls more intuitive, accessible, and easy to use.",
    tags: [
      "Usability Testing",
      "UX Design",
      "UX Analysis",
      "Interaction Design"
    ]
  },
  {
    cat: "graphic",
    img: "burud-ali",
    title: "Burud Ali",
    sub: "(Case Study)",
    color: "#d4a373",
    alpha: 22,
    url: "#",
    desc: "An ethnographic study exploring the community, culture, and everyday experiences of Burud Ali.",
    tags: [
      "Ethnographic Research",
      "UX Research",
      "Field Study",
      "Case Study"
    ]
  }
];


function buildCardHTML(p) {
  var tagsHtml = "";
  for (var t = 0; t < p.tags.length; t++) {
    tagsHtml += '<span class="tag">' + p.tags[t] + "</span>";
  }
  var subHtml = p.sub ? " <small>" + p.sub + "</small>" : "";
  var hasExt = /\.(jpe?g|png|webp)$/i.test(p.img);
  var primarySrc = hasExt
    ? "assets/img/" + p.img
    : "assets/img/" + p.img + ".jpg";
  var fallbackSrc = "assets/img/" + p.img + ".png";
  var onErrorAttr = hasExt
    ? ""
    : ' onerror="if(!this.dataset.triedPng){this.dataset.triedPng=1;this.src=\'' + fallbackSrc + '\';}"';
  var catsAttr = p.cats ? p.cats.join(" ") : p.cat;

  return (
    '<article class="card" data-cat="' + p.cat + '" data-cats="' + catsAttr + '" style="--tc:' + p.color + ";--ta:" + p.alpha + '%;">' +
      '<div class="card-media">' +
        '<img src="' + primarySrc + '" alt="' + p.title + ' project cover"' + onErrorAttr + ">" +
        '<div class="card-media-overlay">' +
          '<a class="card-view-details" href="' + p.url + '">View Details <i class="ic ic-arrow"></i></a>' +
        "</div>" +
      "</div>" +
      "<h3>" + p.title + subHtml + "</h3>" +
      "<p>" + p.desc + "</p>" +
      '<div class="tags">' + tagsHtml + "</div>" +
    "</article>"
  );
}


function renderProjects(grid) {
  var html = "";
  for (var i = 0; i < PROJECTS.length; i++) {
    html += buildCardHTML(PROJECTS[i]);
  }
  grid.innerHTML = html;
}

function initFeaturedAutoScroll(featuredGrid) {
  var homeFeaturedTitles = {
    "food junction (redesign)": true,
    "pune metro (service design)": true,
    "corehealth": true
  };

  var existingTitles = {};
  var existingHeadings = featuredGrid.querySelectorAll(".card h3");
  for (var h = 0; h < existingHeadings.length; h++) {
    var key = existingHeadings[h].textContent.replace(/\s+/g, " ").trim().toLowerCase();
    existingTitles[key] = true;
  }

  var extraHtml = "";
  for (var i = 0; i < PROJECTS.length; i++) {
    var p = PROJECTS[i];
    var fullTitle = (p.title + " " + (p.sub || "")).replace(/\s+/g, " ").trim().toLowerCase();
    if (homeFeaturedTitles[fullTitle] && !existingTitles[fullTitle]) {
      extraHtml += buildCardHTML(p);
    }
  }

  if (extraHtml) {
    var temp = document.createElement("div");
    temp.innerHTML = extraHtml;
    while (temp.firstElementChild) {
      featuredGrid.appendChild(temp.firstElementChild);
    }
  }

  featuredGrid.classList.add("is-marquee");

  var originals = Array.prototype.slice.call(featuredGrid.children);
  for (var c = 0; c < originals.length; c++) {
    var clone = originals[c].cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    featuredGrid.appendChild(clone);
  }

  var stage = document.createElement("div");
  stage.className = "featured-stage";
  featuredGrid.parentNode.insertBefore(stage, featuredGrid);
  stage.appendChild(featuredGrid);

  var prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "featured-nav is-prev";
  prevBtn.setAttribute("data-dir", "-1");
  prevBtn.setAttribute("aria-label", "Previous project");
  prevBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>';

  var nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "featured-nav is-next";
  nextBtn.setAttribute("data-dir", "1");
  nextBtn.setAttribute("aria-label", "Next project");
  nextBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>';

  stage.appendChild(prevBtn);
  stage.appendChild(nextBtn);

  var offset = 0;
  var hoverPaused = false;
  var manualPauseUntil = 0;
  var lastTime = performance.now();
  var speedPxPerSec = 45;
  var snapTimer = null;
  var originalCount = originals.length;
  var currentSlot = 0;

  function getStepWidth() {
    var cards = featuredGrid.querySelectorAll(".card");
    if (!cards.length) return 540;
    var gap = parseFloat(window.getComputedStyle(featuredGrid).gap) || 0;
    return cards[0].offsetWidth + gap;
  }

  function applyTransform(useTransition) {
    featuredGrid.style.transition = useTransition
      ? "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)"
      : "";
    featuredGrid.style.transform = "translate3d(" + (-offset) + "px, 0, 0)";
  }

  function nudge(direction) {
    var stepSize = getStepWidth();
    if (stepSize <= 0 || originalCount <= 0) return;

    currentSlot = Math.round(offset / stepSize) + direction;

    if (currentSlot < 0) {
      currentSlot += originalCount;
      offset = currentSlot * stepSize;
      applyTransform(false);
      featuredGrid.getBoundingClientRect();
    } else if (currentSlot >= originalCount) {
      currentSlot -= originalCount;
      offset = currentSlot * stepSize;
      applyTransform(false);
      featuredGrid.getBoundingClientRect();
    }

    offset = currentSlot * stepSize;
    applyTransform(true);

    manualPauseUntil = performance.now() + 5000;

    if (snapTimer) clearTimeout(snapTimer);
    snapTimer = setTimeout(function () {
      applyTransform(false);
      lastTime = performance.now();
    }, 460);
  }

  prevBtn.addEventListener("click", function () {
    nudge(-1);
  });
  nextBtn.addEventListener("click", function () {
    nudge(1);
  });

  var prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  featuredGrid.addEventListener("mouseenter", function () {
    hoverPaused = true;
  });
  featuredGrid.addEventListener("mouseleave", function () {
    hoverPaused = false;
    lastTime = performance.now();
  });
  featuredGrid.addEventListener("focusin", function () {
    hoverPaused = true;
  });
  featuredGrid.addEventListener("focusout", function () {
    hoverPaused = false;
    lastTime = performance.now();
  });

  function step(now) {
    var dt = (now - lastTime) / 1000;
    lastTime = now;

    var isManuallyPaused = now < manualPauseUntil;

    if (!hoverPaused && !isManuallyPaused) {
      offset += speedPxPerSec * dt;
      var loopWidth = originalCount * getStepWidth();
      if (loopWidth > 0 && offset >= loopWidth) {
        offset -= loopWidth;
      }
      featuredGrid.style.transform = "translate3d(" + (-offset) + "px, 0, 0)";
    }

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function initFilters(grid) {
  var tabs = document.querySelectorAll(".filter");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function () {
      for (var j = 0; j < tabs.length; j++) {
        tabs[j].setAttribute("aria-selected", tabs[j] === this ? "true" : "false");
      }
      var filter = this.getAttribute("data-filter");
      var cards = grid.querySelectorAll(".card");
      for (var k = 0; k < cards.length; k++) {
        var rawCats = cards[k].getAttribute("data-cats") || cards[k].getAttribute("data-cat") || "";
        var catList = rawCats.split(/\s+/);
        cards[k].hidden = filter !== "all" && catList.indexOf(filter) === -1;
      }
    });
  }
}

var CONTACT_HTML =
  '<div class="contact-card">' +
    '<img class="contact-girl" src="assets/img/contact-girl.png" alt="">' +
    '<img class="paper-plane" src="assets/img/paper-plane.png" alt="">' +
    '<div class="contact-left">' +
      '<h2>Let’s Work Together</h2>' +
      '<p>Have a project in mind or want to collaborate? I’d love to hear from you. Let’s create something amazing together.</p>' +
      '<div class="contact-socials">' +
        '<a class="contact-circle-btn" href="https://www.behance.net/harshaliduse" target="_blank" rel="noopener" aria-label="Behance">Bē</a>' +
        '<a class="contact-circle-btn" href="https://www.linkedin.com/in/harshali-duse-27a33728b" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>' +
      '</div>' +
    '</div>' +
    '<form class="contact-right" id="contact-form" novalidate>' +
      '<label class="sr-only" for="contact-message">Your message</label>' +
      '<textarea id="contact-message" name="message" placeholder="Your message..." required></textarea>' +
      '<p class="err" aria-live="polite"></p>' +
      '<button class="contact-submit" type="submit">Get in Touch</button>' +
      '<p class="form-status" role="status" aria-live="polite"></p>' +
    '</form>' +
  '</div>';

function initContactForm(form) {
  var textarea = form.querySelector('textarea[name="message"]');
  var errEl = form.querySelector(".err");
  var statusEl = form.querySelector(".form-status");

  function validateMessage() {
    var val = textarea.value.trim();
    var msg = "";
    if (!val) {
      msg = "Please write a message before sending.";
    } else if (val.length < 5) {
      msg = "Please enter at least 5 characters.";
    }
    form.classList.toggle("invalid", Boolean(msg));
    errEl.textContent = msg;
    return !msg;
  }

  textarea.addEventListener("blur", validateMessage);
  textarea.addEventListener("input", function () {
    if (form.classList.contains("invalid")) {
      validateMessage();
    }
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateMessage()) {
      statusEl.textContent = "";
      textarea.focus();
      return;
    }
    statusEl.textContent = "Thanks! Your message is ready — email harshaliduse03@gmail.com or connect your form handler.";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  var contact = document.getElementById("contact");
  if (contact) {
    contact.innerHTML = CONTACT_HTML;
    initContactForm(contact.querySelector("form"));
  }

  var grid = document.getElementById("project-grid");
  if (grid) {
    renderProjects(grid);
    initFilters(grid);
  }

  var featuredGrid = document.querySelector("#featured .cards3");
  if (featuredGrid) {
    initFeaturedAutoScroll(featuredGrid);
  }

  var navDock = document.querySelector(".nav-dock");
  var siteHeader = document.querySelector(".site-header");
  if (navDock) {
    var scrollThreshold = 80;
    var ticking = false;

    function updateDockOnScroll() {
      var scrolled = window.scrollY > scrollThreshold;
      navDock.classList.toggle("is-scrolled", scrolled);
      if (siteHeader) {
        siteHeader.classList.toggle("is-scrolled", scrolled);
      }
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(updateDockOnScroll);
        ticking = true;
      }
    }, { passive: true });

    updateDockOnScroll();
  }

  var contactLinks = document.querySelectorAll('a[href="#contact"]');
  for (var c = 0; c < contactLinks.length; c++) {
    contactLinks[c].addEventListener("click", function (e) {
      var target = document.getElementById("contact");
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href="#"]');
    if (link) e.preventDefault();
  });
});


