(function () {
  'use strict';

  /* nav background on scroll */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  var toggle = document.getElementById('navToggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* reveal on scroll */
  var revealTargets = document.querySelectorAll(
    '.about-grid, .makes-grid .make, .gallery .card, .reel-head, .reel-media, .frames figure, .edit-does, .svc, .contact-grid .contact-card'
  );
  if ('IntersectionObserver' in window) {
    revealTargets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 55 + 'ms';
      io.observe(el);
    });
  }

  /* subtle parallax on hero tiles (desktop only) */
  var tiles = document.querySelectorAll('.hero-visual .tile');
  var hero = document.querySelector('.hero');
  if (tiles.length && hero && window.matchMedia('(min-width: 981px) and (prefers-reduced-motion: no-preference)').matches) {
    var raf = null;
    var onMove = function (e) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var r = hero.getBoundingClientRect();
        var cx = (e.clientX - r.left) / r.width - 0.5;
        var cy = (e.clientY - r.top) / r.height - 0.5;
        tiles.forEach(function (t, i) {
          var depth = (i + 1) * 7;
          t.style.transform = t.style.transform.replace(/\s*translate\([^)]*\)/, '') +
            ' translate(' + (cx * depth).toFixed(2) + 'px,' + (cy * depth).toFixed(2) + 'px)';
        });
      });
    };
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', function () {
      tiles.forEach(function (t) {
        t.style.transform = t.style.transform.replace(/\s*translate\([^)]*\)/, '');
      });
    });
  }

  /* reel play/pause */
  var video = document.getElementById('reelVideo');
  var playBtn = document.getElementById('reelPlay');
  if (video && playBtn) {
    var sync = function () {
      if (video.paused) playBtn.classList.remove('hidden');
      else playBtn.classList.add('hidden');
    };
    playBtn.addEventListener('click', function () {
      video.muted = false;
      video.play().catch(function () {
        video.muted = true;
        video.play().catch(function () {});
      });
    });
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    video.addEventListener('ended', sync);
    video.addEventListener('click', function () {
      if (video.paused) video.play().catch(function () {});
      else video.pause();
    });
    /* only one play at a time when scrolled away */
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting && !video.paused) video.pause();
        });
      }, { threshold: 0 }).observe(video);
    }
    sync();
  }

  /* smooth anchor offset for fixed nav */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();
