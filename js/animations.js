/* ============================================
   CLÍNICA DENTAL SONRÍE — Animations JS
   Scroll reveals, counters, parallax, Barba.js
   ============================================ */

(function() {
  'use strict';

  // Check for reduced motion preference
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ─── SCROLL REVEAL (IntersectionObserver) ───
  function initScrollReveals() {
    if (prefersReducedMotion) {
      // Show everything immediately
      document.querySelectorAll('.reveal, .reveal--left, .reveal--right, .reveal--scale, .reveal-stagger').forEach(function(el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal, .reveal--left, .reveal--right, .reveal--scale, .reveal-stagger').forEach(function(el) {
      revealObserver.observe(el);
    });
  }

  // ─── HERO ENTRANCE ANIMATION ───
  function initHeroEntrance() {
    var hero = document.querySelector('.hero-enter');
    if (hero) {
      // Small delay then trigger
      setTimeout(function() {
        hero.classList.add('is-visible');
      }, 100);
    }
  }

  // ─── COUNTER ANIMATION ───
  function initCounters() {
    var counterObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(function(el) {
      counterObserver.observe(el);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var prefix = el.getAttribute('data-prefix') || '';
    var duration = 2000;
    var startTime = null;

    if (prefersReducedMotion) {
      el.textContent = prefix + formatNumber(target) + suffix;
      return;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);

      el.textContent = prefix + formatNumber(current) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + formatNumber(target) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  function formatNumber(n) {
    if (n >= 1000) {
      return n.toLocaleString('es-ES');
    }
    return n.toString();
  }

  // ─── PARALLAX (desktop only, hero bg) ───
  function initParallax() {
    if (prefersReducedMotion) return;
    if (window.innerWidth < 1024) return;

    var heroBgs = document.querySelectorAll('.hero__bg');
    if (!heroBgs.length) return;

    var parallaxTicking = false;

    window.addEventListener('scroll', function() {
      if (!parallaxTicking) {
        requestAnimationFrame(function() {
          var scrollY = window.scrollY;
          heroBgs.forEach(function(bg) {
            var offset = scrollY * 0.3;
            bg.style.transform = 'translateY(' + offset + 'px)';
          });
          parallaxTicking = false;
        });
        parallaxTicking = true;
      }
    }, { passive: true });
  }

  // ─── BEFORE/AFTER SLIDER ───
  function initBASliders() {
    document.querySelectorAll('.ba-slider').forEach(function(slider) {
      var handle = slider.querySelector('.ba-slider__handle');
      var afterEl = slider.querySelector('.ba-slider__after');
      var isDragging = false;

      function updatePosition(x) {
        var rect = slider.getBoundingClientRect();
        var percent = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
        handle.style.left = percent + '%';
        afterEl.style.clipPath = 'inset(0 ' + (100 - percent) + '% 0 0)';
      }

      slider.addEventListener('mousedown', function(e) {
        isDragging = true;
        updatePosition(e.clientX);
      });

      window.addEventListener('mousemove', function(e) {
        if (isDragging) {
          e.preventDefault();
          updatePosition(e.clientX);
        }
      });

      window.addEventListener('mouseup', function() {
        isDragging = false;
      });

      // Touch support
      slider.addEventListener('touchstart', function(e) {
        isDragging = true;
        updatePosition(e.touches[0].clientX);
      }, { passive: true });

      window.addEventListener('touchmove', function(e) {
        if (isDragging) {
          updatePosition(e.touches[0].clientX);
        }
      }, { passive: true });

      window.addEventListener('touchend', function() {
        isDragging = false;
      });
    });
  }

  // ─── INIT ALL ───
  function initAll() {
    initHeroEntrance();
    initScrollReveals();
    initCounters();
    initParallax();
    initBASliders();
  }

  // Run on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }

  // ─── BARBA.JS PAGE TRANSITIONS ───
  function initBarba() {
    if (typeof barba === 'undefined') return;

    barba.init({
      preventRunning: true,
      transitions: [{
        name: 'fade',
        leave: function(data) {
          return new Promise(function(resolve) {
            data.current.container.style.transition = 'opacity 0.4s ease';
            data.current.container.style.opacity = '0';
            setTimeout(resolve, 400);
          });
        },
        enter: function(data) {
          // Scroll to top
          window.scrollTo(0, 0);

          data.next.container.style.opacity = '0';
          data.next.container.style.transition = 'opacity 0.4s ease';

          // Small delay for smooth effect
          setTimeout(function() {
            data.next.container.style.opacity = '1';
          }, 50);
        },
        after: function() {
          // Reinitialize everything for new page
          initAll();

          // Update nav state
          if (window.SonrieMain) {
            window.SonrieMain.updateNav();
            window.SonrieMain.setActiveNavLink();
            window.SonrieMain.closeMobileMenu();
          }

          // Re-bind form if exists
          rebindForm();

          // Re-bind cookie banner
          rebindCookies();
        }
      }]
    });
  }

  function rebindForm() {
    var form = document.getElementById('contact-form');
    var formSuccess = document.getElementById('form-success');

    if (form && !form._bound) {
      form._bound = true;
      form.addEventListener('submit', function(e) {
        e.preventDefault();

        var isValid = true;
        var firstError = null;

        form.querySelectorAll('.form-group').forEach(function(group) {
          group.classList.remove('form-group--error');
        });

        var nombre = form.querySelector('#nombre');
        if (nombre && nombre.value.trim().length < 2) {
          nombre.closest('.form-group').classList.add('form-group--error');
          isValid = false;
          if (!firstError) firstError = nombre;
        }

        var telefono = form.querySelector('#telefono');
        if (telefono) {
          var phoneClean = telefono.value.replace(/\s/g, '');
          if (phoneClean.length < 9 || !/^[0-9+]+$/.test(phoneClean)) {
            telefono.closest('.form-group').classList.add('form-group--error');
            isValid = false;
            if (!firstError) firstError = telefono;
          }
        }

        var email = form.querySelector('#email');
        if (email) {
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            email.closest('.form-group').classList.add('form-group--error');
            isValid = false;
            if (!firstError) firstError = email;
          }
        }

        if (isValid) {
          form.style.display = 'none';
          if (formSuccess) formSuccess.classList.add('is-visible');
        } else if (firstError) {
          firstError.focus();
        }
      });

      form.querySelectorAll('input, select, textarea').forEach(function(field) {
        field.addEventListener('input', function() {
          this.closest('.form-group').classList.remove('form-group--error');
        });
      });
    }
  }

  function rebindCookies() {
    var banner = document.getElementById('cookie-banner');
    var accept = document.getElementById('cookie-accept');
    var reject = document.getElementById('cookie-reject');

    if (banner && !localStorage.getItem('cookie-consent')) {
      setTimeout(function() {
        banner.classList.add('is-visible');
      }, 1500);
    }

    if (accept && !accept._bound) {
      accept._bound = true;
      accept.addEventListener('click', function() {
        localStorage.setItem('cookie-consent', 'accepted');
        banner.classList.remove('is-visible');
      });
    }

    if (reject && !reject._bound) {
      reject._bound = true;
      reject.addEventListener('click', function() {
        localStorage.setItem('cookie-consent', 'rejected');
        banner.classList.remove('is-visible');
      });
    }
  }

  // Initialize Barba after page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBarba);
  } else {
    initBarba();
  }

  // Expose for external use
  window.SonrieAnimations = {
    initAll: initAll,
    initScrollReveals: initScrollReveals,
    initCounters: initCounters
  };

})();
