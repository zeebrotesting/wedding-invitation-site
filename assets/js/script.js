import albumConfig from "./album-config.js";

(function () {
  "use strict";

  var PHOTOS = albumConfig.photos;
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     1) BUILD THE SCROLL STORY (photos 2..N; photo 1 is the hero)
     ========================================================= */
  function buildStory() {
    var story = document.getElementById("photo-story");
    var stops = [];

    for (var i = 1; i < PHOTOS.length; i++) {
      var section = document.createElement("section");
      section.className = "album-stop";

      var sticky = document.createElement("div");
      sticky.className = "album-sticky";

      var figure = document.createElement("figure");
      figure.className = "album-figure";

      var img = document.createElement("img");
      img.className = "album-img";
      img.draggable = false;
      img.src = PHOTOS[i].src;
      img.alt = PHOTOS[i].caption || "Album photo " + (i + 1);

      var caption = document.createElement("figcaption");
      caption.className = "album-caption";
      caption.innerHTML = ""; // rebuilt safely below

      if (PHOTOS[i].name) {
        var nameEl = document.createElement("span");
        nameEl.className = "album-name";
        nameEl.textContent = PHOTOS[i].name;
        caption.appendChild(nameEl);
      }
      if (PHOTOS[i].caption) {
        if (PHOTOS[i].name) caption.appendChild(document.createTextNode(" — "));
        caption.appendChild(document.createTextNode(PHOTOS[i].caption));
      }

      figure.appendChild(img);
      figure.appendChild(caption);
      sticky.appendChild(figure);
      section.appendChild(sticky);
      story.appendChild(section);

      stops.push({ figure: figure, section: section });
    }
    return stops;
  }

  /* =========================================================
     2) BIDIRECTIONAL SCROLL-LINKED FADE + CINEMATIC ZOOM
     ========================================================= */
  function initScrollFades(stops) {
    var revealSection = document.getElementById("photo-reveal");
    var revealFigure = revealSection ? revealSection.querySelector(".album-figure") : null;

    var all = [];
    if (revealFigure) all.push({ figure: revealFigure, section: revealSection });
    stops.forEach(function (s) { all.push({ figure: s.figure, section: s.section }); });

    if (REDUCED) {
      all.forEach(function (s) {
        s.figure.style.opacity = "1";
        s.figure.style.transform = "none";
      });
      return;
    }

    var ticking = false;

    function update() {
      ticking = false;
      var viewportCenter = window.innerHeight / 2;
      var fadeDistance = window.innerHeight * 0.78;
      var fullDistance = window.innerHeight * 0.28;

      for (var i = 0; i < all.length; i++) {
        var s = all[i];
        var rect = s.figure.getBoundingClientRect();
        var figureCenter = rect.top + rect.height / 2;
        var distance = Math.abs(figureCenter - viewportCenter);
        var visibility = distance <= fullDistance
          ? 1
          : 1 - (distance - fullDistance) / (fadeDistance - fullDistance);
        visibility = Math.max(0, Math.min(1, visibility));

        var eased = visibility * visibility * (3 - 2 * visibility);
        s.figure.style.opacity = eased.toFixed(3);
        s.figure.style.transform = "scale(" + (1 + 0.04 * eased).toFixed(4) + ")";
      }
    }

    // The album starts display:none, so positions measured at page load are
    // meaningless — recompute once it is revealed after the envelope opens.
    window.addEventListener("album:opened", function () { update(); });

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* =========================================================
     3) INTRO / ENVELOPE-OPEN, THEN AUTO-REVEAL THE FIRST PHOTO
     ========================================================= */
  function initIntro() {
    var introScreen = document.getElementById("intro-screen");
    var poster = document.getElementById("intro-poster");
    var transitionWrap = document.getElementById("intro-transition-wrap");
    var mainContent = document.getElementById("main-content");
    var tapHint = document.getElementById("tap-hint");
    if (!introScreen) return;

    function revealAlbum() {
      mainContent.style.display = "block";
      transitionWrap.style.opacity = "0";
      introScreen.style.transition = "opacity 0.8s ease";
      introScreen.style.opacity = "0";
      setTimeout(function () {
        introScreen.style.display = "none";
        transitionWrap.style.display = "none";
      }, 850);
      window.scrollTo(0, 0);
      window.dispatchEvent(new Event("album:opened"));
    }

    introScreen.addEventListener("click", function onTap() {
      introScreen.removeEventListener("click", onTap);
      if (tapHint) tapHint.style.display = "none";

      if (REDUCED) {
        introScreen.style.display = "none";
        revealAlbum();
        return;
      }

      // 1) flap lifts open, hinged at the top
      poster.classList.add("is-open");
      // 2) elegant neutral card rises out of the envelope
      transitionWrap.classList.add("is-open");

      // 3) hold on the card for a beat, then crossfade into the album
      setTimeout(revealAlbum, 2400);
    });
  }

  /* =========================================================
     4) 3D PHOTO STACK GALLERY
     ========================================================= */
  function initStack(onView) {
    var stack = document.getElementById("photo-stack");
    if (!stack) return;

    var order = PHOTOS.map(function (_, i) { return i; });

    var cards = [];
    for (var i = 0; i < PHOTOS.length; i++) {
      var card = document.createElement("div");
      card.className = "stack-card";
      var img = document.createElement("img");
      img.src = PHOTOS[i].src;
      img.alt = "";
      img.draggable = false;
      img.loading = "lazy";
      card.appendChild(img);
      stack.appendChild(card);
      cards.push(card);
    }

    function render() {
      var n = order.length;
      for (var pos = 0; pos < n; pos++) {
        var card = cards[order[pos]];
        var depth = n - 1 - pos; // 0 for the top card
        var show = depth < 4;
        card.style.display = show ? "block" : "none";
        if (!show) continue;
        var y = depth * -14;
        var sc = 1 - depth * 0.05;
        card.style.transform = "translateY(" + y + "px) scale(" + sc.toFixed(3) + ") rotateX(4deg)";
        card.style.opacity = depth === 0 ? "1" : (1 - depth * 0.22).toFixed(2);
        card.style.zIndex = String(10 + pos);
        card.style.pointerEvents = depth === 0 ? "auto" : "none";
      }
    }

    stack.addEventListener("click", function () {
      // move the top card to the back with a subtle lift
      var top = order.pop();
      cards[top].style.transform = "translateY(-40px) scale(1.06) rotateX(10deg)";
      cards[top].style.opacity = "0";
      order.unshift(top);
      setTimeout(render, 180);
    });

    render();

    var viewBtn = document.getElementById("stack-open-lightbox");
    if (viewBtn) {
      viewBtn.addEventListener("click", function () {
        onView(order[0]);
      });
    }
  }

  /* =========================================================
     5) FULL-SCREEN LIGHTBOX (prev/next, swipe, keyboard)
     ========================================================= */
  function initLightbox(openIndex) {
    var lightbox = document.getElementById("gallery-lightbox");
    var lightboxImg = document.getElementById("gallery-lightbox-img");
    var lightboxCounter = document.getElementById("gallery-lightbox-counter");
    var lightboxClose = document.getElementById("gallery-lightbox-close");
    var lightboxPrev = document.getElementById("gallery-lightbox-prev");
    var lightboxNext = document.getElementById("gallery-lightbox-next");
    var current = 0;

    function update() {
      var photo = PHOTOS[current];
      lightboxImg.src = photo.src;
      lightboxImg.alt = photo.caption || "Album photo " + (current + 1);
      lightboxCounter.textContent = (current + 1) + " / " + PHOTOS.length;
    }
    function open(index) {
      current = index;
      update();
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    function next() { current = (current + 1) % PHOTOS.length; update(); }
    function prev() { current = (current - 1 + PHOTOS.length) % PHOTOS.length; update(); }

    lightboxClose.addEventListener("click", close);
    lightboxNext.addEventListener("click", next);
    lightboxPrev.addEventListener("click", prev);

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    });

    var touchStartX = null;
    lightbox.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (e) {
      if (touchStartX === null) return;
      var dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        if (dx < 0) next(); else prev();
      }
      touchStartX = null;
    }, { passive: true });

    return open;
  }

  /* =========================================================
     6) WIRE UP THE HERO PHOTO (auto-revealed after the envelope)
     ========================================================= */
  document.addEventListener("DOMContentLoaded", function () {
    var stops = buildStory();

    var heroImg = document.querySelector("[data-story='0']");
    var heroCap = document.querySelector("[data-caption='0']");
    if (heroImg) {
      heroImg.src = PHOTOS[0].src;
      heroImg.alt = PHOTOS[0].caption || "Album photo 1";
    }
    if (heroCap) {
      heroCap.innerHTML = "";
      if (PHOTOS[0].name) {
        var n = document.createElement("span");
        n.className = "album-name";
        n.textContent = PHOTOS[0].name;
        heroCap.appendChild(n);
      }
      if (PHOTOS[0].caption) {
        if (PHOTOS[0].name) heroCap.appendChild(document.createTextNode(" — "));
        heroCap.appendChild(document.createTextNode(PHOTOS[0].caption));
      }
    }

    initScrollFades(stops);
    initIntro();
    var openLightbox = initLightbox();
    initStack(function (index) { openLightbox(index); });
  });
})();
