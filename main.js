/* ============================================================
   MENTORA — SWISS MODERNIST JS
   Josef / Minimal, functional interactions only
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── MOBILE NAV ─────────────────────────────────────── */
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileNav = document.querySelector('.nav-mobile');

  hamburger?.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    // Animate hamburger → X
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity  = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  /* ─── ACCORDION ──────────────────────────────────────── */
  const triggers = document.querySelectorAll('.acc-trigger');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isActive = trigger.classList.contains('active');

      // Close all
      triggers.forEach(t => {
        t.classList.remove('active');
        const body = t.nextElementSibling;
        if (body?.classList.contains('acc-body')) body.classList.remove('open');
      });

      // Toggle clicked
      if (!isActive) {
        trigger.classList.add('active');
        const body = trigger.nextElementSibling;
        if (body?.classList.contains('acc-body')) body.classList.add('open');
      }
    });
  });

  // Open first accordion by default
  const firstTrigger = triggers[0];
  if (firstTrigger) {
    firstTrigger.classList.add('active');
    const firstBody = firstTrigger.nextElementSibling;
    if (firstBody?.classList.contains('acc-body')) firstBody.classList.add('open');
  }

  /* ─── SCROLL REVEAL ──────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay based on DOM order within parent
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const index    = siblings.indexOf(entry.target);
        entry.target.style.transitionDelay = `${index * 80}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));

  /* ─── STAT COUNTER ANIMATION ─────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target    = parseFloat(el.dataset.count);
    const suffix    = el.dataset.suffix || '';
    const prefix    = el.dataset.prefix || '';
    const duration  = 1200;
    const start     = performance.now();
    const isDecimal = el.dataset.count.includes('.');

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      const current  = eased * target;
      el.textContent = prefix + (isDecimal ? current.toFixed(1) : Math.floor(current).toLocaleString()) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  /* ─── NAV BORDER ON SCROLL ───────────────────────────── */
  const nav = document.querySelector('#nav');
  window.addEventListener('scroll', () => {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 1px 0 rgba(0,0,0,0.08)'
      : 'none';
  }, { passive: true });

  /* ─── TICKER DUPLICATION (seamless loop) ─────────────── */
  const track = document.querySelector('.hero-ticker-track');
  if (track) {
    const items = track.innerHTML;
    track.innerHTML = items + items; // duplicate for seamless loop
  }

});
