/**
 * Al-Dimashqi Palace – Static Site Scripts
 */

(function () {
  'use strict';

  const nav = document.querySelector('.nav');
  const navToggle = document.querySelector('.nav__toggle');
  const navMobile = document.querySelector('.nav__mobile');

  /* Navigation scroll (fallback without GSAP) */
  function handleNavScroll() {
    if (typeof ScrollTrigger !== 'undefined') return;
    if (window.scrollY > 50) {
      nav?.classList.add('scrolled');
    } else {
      nav?.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  /* Mobile menu */
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMobile.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.textContent = isOpen ? '✕' : '≡';
    });

    navMobile.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '≡';
      });
    });
  }

  /* GSAP animations */
  function boot() {
    if (typeof initAnimations === 'function') initAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* Contact form – opens WhatsApp with message */
  const form = document.querySelector('.contact__form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const name = data.get('name');
      const phone = data.get('phone');
      const email = data.get('email');
      const occasion = data.get('occasion');
      const message = data.get('message');

      const text = [
        'Neue Catering-Anfrage – Al-Dimashqi Palace',
        '',
        `Name: ${name}`,
        `Telefon: ${phone}`,
        `E-Mail: ${email}`,
        `Anlass: ${occasion}`,
        '',
        `Nachricht: ${message}`,
      ].join('\n');

      const url = `https://wa.me/4915780749520?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener');
      form.reset();
    });
  }

  /* Product cards – order via WhatsApp */
  document.querySelectorAll('.sweet-card').forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.sweet-card__title')?.textContent || 'Süßigkeit';
      const text = `Hallo! Ich möchte ${title} bestellen.`;
      window.open(`https://wa.me/4915780749520?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    });
  });
})();
