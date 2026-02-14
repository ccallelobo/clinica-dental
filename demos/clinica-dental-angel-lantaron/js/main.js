/* ============================================
   CLÍNICA DENTAL SONRÍE — Main JS
   Nav, mobile menu, form validation, cookies
   ============================================ */

(function() {
  'use strict';

  // ─── NAV SCROLL BEHAVIOR ───
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const SCROLL_THRESHOLD = 80;
  let lastScroll = 0;
  let ticking = false;

  function updateNav() {
    const scrollY = window.scrollY;

    if (scrollY > SCROLL_THRESHOLD) {
      nav.classList.remove('nav--transparent');
      nav.classList.add('nav--solid');
    } else {
      nav.classList.remove('nav--solid');
      nav.classList.add('nav--transparent');
    }

    lastScroll = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  // Initial state
  updateNav();

  // ─── MOBILE MENU ───
  const toggle = document.querySelector('.nav__toggle');
  const mobileNav = document.querySelector('.nav__mobile');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function() {
      const isOpen = mobileNav.classList.contains('is-open');

      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close on link click
    mobileNav.querySelectorAll('.nav__mobile-link, .nav__mobile-cta a').forEach(function(link) {
      link.addEventListener('click', function() {
        closeMobileMenu();
      });
    });

    // Close on escape
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMobileMenu();
      }
    });
  }

  function openMobileMenu() {
    toggle.classList.add('is-active');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Cerrar menú');
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Force nav toggle to white when menu is open
    toggle.style.color = '#fff';
  }

  function closeMobileMenu() {
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    toggle.style.color = '';
  }

  // ─── ACTIVE NAV LINK ───
  function setActiveNavLink() {
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav__link').forEach(function(link) {
      var href = link.getAttribute('href');
      if (href === currentPage) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  }

  // ─── FORM VALIDATION ───
  var form = document.getElementById('contact-form');
  var formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      var isValid = true;
      var firstError = null;

      // Clear previous errors
      form.querySelectorAll('.form-group').forEach(function(group) {
        group.classList.remove('form-group--error');
      });

      // Validate name
      var nombre = form.querySelector('#nombre');
      if (nombre && nombre.value.trim().length < 2) {
        showError(nombre);
        isValid = false;
        if (!firstError) firstError = nombre;
      }

      // Validate phone
      var telefono = form.querySelector('#telefono');
      if (telefono) {
        var phoneClean = telefono.value.replace(/\s/g, '');
        if (phoneClean.length < 9 || !/^[0-9+]+$/.test(phoneClean)) {
          showError(telefono);
          isValid = false;
          if (!firstError) firstError = telefono;
        }
      }

      // Validate email
      var email = form.querySelector('#email');
      if (email) {
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value.trim())) {
          showError(email);
          isValid = false;
          if (!firstError) firstError = email;
        }
      }

      if (isValid) {
        // Simulate form submission
        form.style.display = 'none';
        if (formSuccess) {
          formSuccess.classList.add('is-visible');
        }
      } else if (firstError) {
        firstError.focus();
      }
    });

    // Clear error on input
    form.querySelectorAll('input, select, textarea').forEach(function(field) {
      field.addEventListener('input', function() {
        this.closest('.form-group').classList.remove('form-group--error');
      });
    });
  }

  function showError(input) {
    var group = input.closest('.form-group');
    if (group) {
      group.classList.add('form-group--error');
    }
  }

  // ─── COOKIE CONSENT ───
  var cookieBanner = document.getElementById('cookie-banner');
  var cookieAccept = document.getElementById('cookie-accept');
  var cookieReject = document.getElementById('cookie-reject');

  if (cookieBanner && !localStorage.getItem('cookie-consent')) {
    // Show banner after a short delay
    setTimeout(function() {
      cookieBanner.classList.add('is-visible');
    }, 1500);
  }

  if (cookieAccept) {
    cookieAccept.addEventListener('click', function() {
      localStorage.setItem('cookie-consent', 'accepted');
      cookieBanner.classList.remove('is-visible');
    });
  }

  if (cookieReject) {
    cookieReject.addEventListener('click', function() {
      localStorage.setItem('cookie-consent', 'rejected');
      cookieBanner.classList.remove('is-visible');
    });
  }

  // ─── SMOOTH SCROLL FOR ANCHOR LINKS ───
  document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ─── EXPOSE FOR BARBA.JS REINIT ───
  window.SonrieMain = {
    updateNav: updateNav,
    setActiveNavLink: setActiveNavLink,
    closeMobileMenu: closeMobileMenu
  };

})();
