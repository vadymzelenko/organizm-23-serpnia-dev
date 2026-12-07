/* ============================================================
   ORGANIZM — загальні скрипти
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Варіант фото для порівняння (?photo=2): підміняє src на data-alt-src
  if (new URLSearchParams(location.search).get('photo') === '2') {
    document.querySelectorAll('img[data-alt-src]').forEach((img) => {
      img.srcset = img.dataset.altSrcset || '';
      img.src = img.dataset.altSrc;
      if (img.dataset.altPosition) img.style.objectPosition = img.dataset.altPosition;
    });
  }

  // Мобільне меню
  const menuBtn = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    const menuIcon = menuBtn.querySelector('.menu-icon');
    const closeIcon = menuBtn.querySelector('.close-icon');
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      setTimeout(() => mobileMenu.classList.toggle('opacity-0'), 10);
      if (menuIcon) menuIcon.classList.toggle('hidden');
      if (closeIcon) closeIcon.classList.toggle('hidden');
      document.body.style.overflow = document.body.style.overflow === 'hidden' ? '' : 'hidden';
      menuBtn.setAttribute('aria-expanded', String(!mobileMenu.classList.contains('hidden')));
    };

    menuBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach((link) => link.addEventListener('click', toggleMenu));
  }

  // Хедер при скролі (тільки там, де навігація спочатку прозора — головна)
  const navbar = document.getElementById('navbar');
  if (navbar && !navbar.dataset.navFixed) {
    const onScroll = () => navbar.classList.toggle('glass-nav', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Поява блоків при скролі — без зовнішніх бібліотек
  const revealItems = [...document.querySelectorAll('.reveal')];
  document.querySelectorAll('.gsap-stagger').forEach((container) => {
    [...container.children].forEach((child, i) => {
      child.style.setProperty('--d', `${Math.min(i, 5) * 0.07}s`);
      revealItems.push(child);
    });
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Картки тренерів (клік — показати інформацію)
  document.querySelectorAll('.trainer-card').forEach((card) => {
    const info = card.querySelector('.trainer-info');
    if (!info) return;

    card.addEventListener('click', () => {
      const willOpen = !info.classList.contains('is-open');
      document.querySelectorAll('.trainer-info.is-open').forEach((el) => el.classList.remove('is-open'));
      if (willOpen) info.classList.add('is-open');
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.trainer-card')) {
      document.querySelectorAll('.trainer-info.is-open').forEach((el) => el.classList.remove('is-open'));
    }
  });

  // Поточний рік у футері
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
