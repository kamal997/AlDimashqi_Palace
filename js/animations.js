/**
 * GSAP animations – Al-Dimashqi Palace
 * خفيفة ونظيفة: fade + حركة بسيطة فقط، بدون scale أو parallax
 */
function initAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = 'power2.out';

  const showAll = () => {
    gsap.set('.fade-up, .sweet-card, .gallery__item, .timeline-item, .location__item, .form__field, .stats__grid > div, .about__stats > div', {
      clearProps: 'all',
    });
  };

  const reveal = (targets, opts = {}) => {
    const elements = gsap.utils.toArray(targets);
    if (!elements.length) return;

    gsap.from(elements, {
      autoAlpha: 0,
      y: opts.y ?? 16,
      duration: opts.duration ?? 0.6,
      ease,
      stagger: opts.stagger ?? 0,
      overwrite: 'auto',
      scrollTrigger: {
        trigger: opts.trigger ?? elements[0],
        start: opts.start ?? 'top 93%',
        once: true,
      },
    });
  };

  if (prefersReduced) {
    showAll();
    return;
  }

  try {
    /* ── Hero: دخول هادئ للمحتوى ── */
    const hero = document.querySelector('.hero');
    const heroImg = document.querySelector('.hero__bg img');

    if (hero) {
      gsap.from('.hero__content > *', {
        autoAlpha: 0,
        y: 12,
        duration: 0.7,
        ease,
        stagger: 0.07,
        delay: 0.1,
      });
    }

    if (heroImg) {
      gsap.fromTo(
        heroImg,
        { scale: 1.02 },
        { scale: 1, duration: 1.6, ease: 'power1.out' }
      );
    }

    /* ── Scroll reveals ── */
    const skipSelector = '.sweet-card, .gallery__item, .location__item, .form__field';

    gsap.utils.toArray('.fade-up').forEach((el) => {
      if (el.matches(skipSelector)) return;
      if (el.closest('.location__actions')) return;
      reveal(el, { y: 14 });
    });

    reveal('.sweet-card', { trigger: '.sweets__grid', stagger: 0.06, y: 14 });
    reveal('.gallery__item', { trigger: '.gallery__grid', stagger: 0.07, y: 14 });
    reveal('.timeline-item', { trigger: '.catering__timeline', stagger: 0.08, y: 14 });
    reveal('.location__item', { trigger: '.location__info', stagger: 0.07, y: 12 });
    reveal('.location__actions', { trigger: '.location__info', y: 12 });
    reveal('.form__field', { trigger: '.contact__form', stagger: 0.05, y: 10 });
    reveal('.about__stats > div', { trigger: '.about__stats', stagger: 0.08, y: 12 });

    /* ── Stats counter ── */
    const statsGrid = document.querySelector('.stats__grid');
    if (statsGrid) {
      reveal('.stats__grid > div', { trigger: statsGrid, stagger: 0.08, y: 12 });

      ScrollTrigger.create({
        trigger: statsGrid,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          statsGrid.querySelectorAll('[data-counter]').forEach((el) => {
            const target = parseFloat(el.dataset.counter);
            const isDecimal = el.dataset.decimal === 'true';
            const counter = { val: 0 };

            gsap.to(counter, {
              val: target,
              duration: 1.6,
              ease: 'power1.out',
              onUpdate: () => {
                el.textContent = isDecimal
                  ? counter.val.toFixed(1)
                  : Math.floor(counter.val);
              },
            });
          });
        },
      });
    }

    /* ── Nav scroll state ── */
    ScrollTrigger.create({
      start: 50,
      onUpdate: (self) => {
        document.querySelector('.nav')?.classList.toggle('scrolled', self.scroll() > 50);
      },
    });

    ScrollTrigger.refresh();
    window.addEventListener('load', () => ScrollTrigger.refresh());
  } catch (error) {
    console.error('GSAP init failed:', error);
    showAll();
  }
}
