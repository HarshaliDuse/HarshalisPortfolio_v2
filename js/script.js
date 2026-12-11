"use strict";

var PROJECTS = [
  {
    cat: "uiux",
    img: "corehealth-ux",
    title: "CoreHealth",
    sub: "",
    color: "#27ae60",
    alpha: 15,
    url: "#",
    desc: "Explore the UX behind Project, from user research & competitor analysis to personas, empathy mapping, card sorting, IA, user flows, & wireframes.",
    tags: [
      "UX Research",
      "UI/UX Design",
      "User Experience",
      "Wireframing",
      "Information Architecture"
    ]
  },
  {
    cat: "uiux",
    img: "corehealth-ui",
    title: "CoreHealth",
    sub: "",
    color: "#2d9cdb",
    alpha: 16,
    url: "#",
    desc: "Explore CoreHealth's final UI, featuring activity tracking, challenges, leaderboards, rewards, and community.",
    tags: [
      "UI Design",
      "Mobile App",
      "Health & Fitness",
      "Visual Design"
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
    cat: "uiux",
    img: "immersive",
    title: "Immersive Experiences",
    sub: "",
    color: "#f2c94c",
    alpha: 24,
    url: "#",
    desc: "Exploring a virtual shopping experience for IKEA, making product discovery more interactive and engaging.",
    tags: [
      "Virtual Experience",
      "UX Design",
      "UI Design",
      "Interaction Design"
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
    img: "burgergo-ui",
    title: "BurgerGo",
    sub: "",
    color: "#f2c94c",
    alpha: 24,
    url: "#",
    desc: "Designing a convenient food-ordering experience with intuitive navigation and a smooth, user-friendly interface.",
    tags: [
      "UX Research",
      "UI Design",
      "Wireframing",
      "Interaction Design"
    ]
  },
  {
    cat: "web",
    img: "unique-flowers-sm",
    title: "Unique Flowers",
    sub: "(Web Design)",
    color: "#f4a28c",
    alpha: 22,
    url: "#",
    desc: "Improving the in-car dashboard experience through usability testing to make controls more intuitive, accessible, and easy to use.",
    tags: [
      "UX Research",
      "UI Design",
      "Wireframing",
      "Prototyping"
    ]
  },
  {
    cat: "uiux",
    img: "burgergo-ux",
    title: "BurgerGo",
    sub: "",
    color: "#f4a28c",
    alpha: 22,
    url: "#",
    desc: "Designing clearer interfaces through accessible typography, color contrast, intuitive navigation, and thoughtful interactions.",
    tags: [
      "UX Research",
      "UI Design",
      "Wireframing",
      "Accessibility"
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
  },
  {
    cat: "graphic",
    img: "maheshwar",
    title: "Maheshwar",
    sub: "(Case Study)",
    color: "#2d9cdb",
    alpha: 16,
    url: "#",
    desc: "An exploration of Maheshwar's rich cultural heritage, historical architecture, traditions shaped by the Holkar dynasty and Rajmata Ahilya Devi Holkar.",
    tags: [
      "Ethnographic Research",
      "Cultural Research",
      "Historical Research",
      "Visual Doc"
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

  return (
    '<article class="card" data-cat="' + p.cat + '" style="--tc:' + p.color + ";--ta:" + p.alpha + '%;">' +
      '<img src="' + primarySrc + '" alt="' + p.title + ' project cover"' + onErrorAttr + ">" +
      "<h3>" + p.title + subHtml + "</h3>" +
      "<p>" + p.desc + "</p>" +
      '<div class="tags">' + tagsHtml + "</div>" +
      '<a class="btn btn-solid" href="' + p.url + '">View <i class="ic ic-arrow"></i></a>' +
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
    if (!existingTitles[fullTitle]) {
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
        var cat = cards[k].getAttribute("data-cat");
        cards[k].hidden = filter !== "all" && cat !== filter;
      }
    });
  }
}

var CONTACT_HTML =
  '<form class="contact-form" id="contact-form" novalidate>' +
    '<img class="contact-girl" src="assets/img/contact-girl.png" alt="">' +
    '<img class="paper-plane" src="assets/img/paper-plane.png" alt="">' +
    '<h2>Have an idea?<br>Let’s turn it into an <span class="accent">experience.</span></h2>' +
    '<p class="open-badge">Open To Full-Time Opportunities</p>' +
    '<label class="field"><span>Your Full Name</span><input name="name" autocomplete="name" required><p class="err" aria-live="polite"></p></label>' +
    '<label class="field"><span>Your Email</span><input name="email" type="email" autocomplete="email" required><p class="err" aria-live="polite"></p></label>' +
    '<label class="field"><span>Subject</span><input name="subject" required><p class="err" aria-live="polite"></p></label>' +
    '<label class="field"><span>Your Message</span><textarea name="message" required></textarea><p class="err" aria-live="polite"></p></label>' +
    '<button class="btn btn-solid" type="submit">Submit <i class="ic ic-send"></i></button>' +
    '<p class="form-status" role="status"></p>' +
  "</form>" +
  '<aside class="contact-info">' +
    "<h2>Let’s Create<br><u>Impactful</u><br>Experiences together.</h2>" +
    "<hr>" +
    "<p>I’m always open to discussing new project,<br>Creative ideas, or opportunities<br>to be part of your vision.</p>" +
    '<ul class="contact-list">' +
      '<li><span class="dot dot-pin"><i class="ic ic-pin"></i></span>Pune, India</li>' +
      '<li><span class="dot"><img src="assets/img/gmail.png" alt=""></span><a href="mailto:harshaliduse03@gmail.com">harshaliduse03@gmail.com</a></li>' +
      '<li><span class="dot dot-phone"><i class="ic ic-phone"></i></span><a href="tel:+9011793885">9011793885</a></li>' +
    "</ul>" +
    "<h3>Let’s Connect</h3>" +
    '<div class="socials">' +
      '<a class="social li" href="https://www.linkedin.com/in/harshali-duse-27a33728b" aria-label="LinkedIn">in</a>' +
      '<a class="social be" href="https://www.behance.net/harshaliduse" aria-label="Behance">Bē</a>' +
    "</div>" +
    '<div class="hero-cta">' +
      '<a class="btn btn-ghost" href="assets/Harshali-Resume.pdf" target="_blank" rel="noopener">Resume <i class="ic ic-download"></i></a>' +
      '<a class="btn btn-light" href="projects.html">View Work <i class="ic ic-arrow"></i></a>' +
    "</div>" +
  "</aside>";

function initContactForm(form) {
  function check(field) {
    var val = field.value.trim();
    var msg = "";
    if (field.name === "name" && !val) msg = "Please enter your name.";
    if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) msg = "Please enter a valid email address.";
    if (field.name === "subject" && !val) msg = "Please add a subject.";
    if (field.name === "message" && val.length < 10) msg = "Please write at least 10 characters.";

    var box = field.closest(".field");
    box.classList.toggle("invalid", Boolean(msg));
    box.querySelector(".err").textContent = msg;
    return !msg;
  }

  var fields = form.querySelectorAll("input, textarea");
  for (var i = 0; i < fields.length; i++) {
    fields[i].addEventListener("blur", function () { check(this); });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = form.querySelector(".form-status");
    var allOk = true;
    var firstBad = null;
    for (var j = 0; j < fields.length; j++) {
      if (!check(fields[j])) {
        allOk = false;
        if (!firstBad) firstBad = fields[j];
      }
    }
    if (!allOk) {
      status.textContent = "";
      if (firstBad) firstBad.focus();
      return;
    }
    status.textContent = "Thanks! Your message is ready to send — connect a form service to deliver it.";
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

  document.addEventListener("click", function (e) {
    var link = e.target.closest('a[href="#"]');
    if (link) e.preventDefault();
  });
});
