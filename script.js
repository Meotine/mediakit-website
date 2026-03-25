// Mobile menu toggle
const menuBtn = document.querySelector('.header__menu');
const mobileNav = document.querySelector('.mobile-nav');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('active');
  mobileNav.classList.toggle('open');
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('active');
    mobileNav.classList.remove('open');
  });
});

// Scroll fade-in animations
const observerOptions = { threshold: 0.05, rootMargin: '0px 0px 0px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const fadeTargets = '.section__label, .section__title, .asset-card, .press-card, .color-swatch, .type-specimen, .contact-block, .split__image';
document.querySelectorAll(fadeTargets).forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = (i % 4) * 0.1 + 's';
  observer.observe(el);
});

// Fallback: reveal all after 1s in case observer doesn't fire
setTimeout(() => {
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => el.classList.add('visible'));
}, 1000);

// Smooth header background on scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    header.style.boxShadow = '0 1px 12px rgba(0,0,0,0.06)';
  } else {
    header.style.boxShadow = 'none';
  }
});
