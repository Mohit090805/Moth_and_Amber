/* =========================================================================
   Moth & Ember Press — interactivity
   Kept intentionally small: this page needs one real interactive job
   (the mobile navigation toggle), plus a couple of small enhancements
   that make the off-canvas menu behave the way people expect.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');

  if (!navToggle || !primaryNav) return;

  const openMenu = () => {
    primaryNav.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden'; // prevent background scroll while menu is open
  };

  const closeMenu = () => {
    primaryNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  const isOpen = () => primaryNav.classList.contains('is-open');

  navToggle.addEventListener('click', () => {
    isOpen() ? closeMenu() : openMenu();
  });

  // Close the menu whenever a nav link is chosen, so it doesn't linger
  // over the section the visitor just navigated to.
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape for keyboard users.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      closeMenu();
      navToggle.focus();
    }
  });

  // If the viewport is resized past the mobile breakpoint while the
  // off-canvas menu is open, reset its state so it doesn't get stuck
  // "open" once it's re-rendered as the desktop nav.
  const mobileQuery = window.matchMedia('(max-width: 640px)');
  mobileQuery.addEventListener('change', (event) => {
    if (!event.matches) closeMenu();
  });

  // ----- Header shadow on scroll: a light cue that content is scrolling
  // beneath the sticky header, without adding a heavier scroll library. -----
  const header = document.querySelector('.site-header');
  let lastScrollY = window.scrollY;

  const updateHeaderState = () => {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 4
      ? '0 1px 0 rgba(27, 27, 24, 0.08)'
      : 'none';
    lastScrollY = window.scrollY;
  };

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
});
