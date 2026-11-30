// A & L Loving Care Home — site scripts

// 1. Fade sections in as they scroll into view
(function () {
  const items = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => io.observe(el));
})();

// 2. Mobile menu
(function () {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('mobile-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    })
  );
})();

// 3. Contact form — sends inquiries to your email through Web3Forms (see README)
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const key = form.querySelector('input[name="access_key"]').value;
    if (!key || key === 'YOUR_ACCESS_KEY_HERE') {
      status.textContent = 'The contact form is not connected yet. Please call or email us for now.';
      return;
    }
    status.textContent = 'Sending…';
    button.disabled = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      const data = await res.json();
      if (data.success) {
        form.reset();
        status.textContent = 'Thank you! We received your message and will be in touch soon.';
      } else {
        status.textContent = 'Something went wrong. Please try again or give us a call.';
      }
    } catch {
      status.textContent = 'Something went wrong. Please try again or give us a call.';
    } finally {
      button.disabled = false;
    }
  });
})();

// 4. Keep the footer year current
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 5. Gallery page — filter tabs and photo viewer
(function () {
  const grid = document.querySelector('.gal-grid');
  if (!grid) return;
  const items = Array.from(grid.querySelectorAll('.gal-item'));
  const tabs = document.querySelectorAll('.gal-tab');

  tabs.forEach((tab) =>
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
      items.forEach((item) => {
        item.hidden = filter !== 'all' && item.dataset.cat !== filter;
        item.classList.add('is-visible');
      });
    })
  );

  const box = document.getElementById('lightbox');
  const img = box.querySelector('.lb-img');
  const text = box.querySelector('.lb-text');
  const count = box.querySelector('.lb-count');
  let list = [];
  let index = 0;
  let lastFocus = null;

  function show(i) {
    index = (i + list.length) % list.length;
    const link = list[index].querySelector('a');
    img.src = link.getAttribute('href');
    img.alt = link.querySelector('img').alt;
    text.textContent = link.dataset.caption;
    count.textContent = (index + 1) + ' / ' + list.length;
  }
  function open(item) {
    list = items.filter((el) => !el.hidden);
    lastFocus = document.activeElement;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    show(list.indexOf(item));
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.hidden = true;
    document.body.style.overflow = '';
    img.src = '';
    if (lastFocus) lastFocus.focus();
  }

  items.forEach((item) =>
    item.querySelector('a').addEventListener('click', (e) => {
      e.preventDefault();
      open(item);
    })
  );
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  box.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  // Swipe on phones
  let startX = null;
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
