/* ============================================================
   FIDARMAHOON · MODULE · NAVIGATION
   Scroll-aware background, mobile menu toggle
   ============================================================ */

const SCROLL_THRESHOLD = 20;

export const initNav = () => {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  /* ─── SCROLL BEHAVIOR ──────────────────────────────── */

  let lastScrollY = 0;
  const handleScroll = () => {
    const currentScroll = window.scrollY;
    if (currentScroll > SCROLL_THRESHOLD) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
    lastScrollY = currentScroll;
  };

  // Throttled scroll handler using requestAnimationFrame
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ─── MOBILE MENU ──────────────────────────────────── */

  const menuToggle = nav.querySelector('.nav__menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-menu-open');
      document.body.style.overflow = isOpen ? 'hidden' : '';
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on link click (single-page nav)
    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-menu-open');
        document.body.style.overflow = '';
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Initialize state
  handleScroll();
};
