// ВЕПР — невеликий вертів JS без фреймворків, усе на ванілі

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Мобільне меню ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');

  burger.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    // Блокування скролу боді при відкритому меню
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('.nav__link, .nav__cta').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ---------- Фільтр каталогу (Керування картками) ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.card');
  const emptyState = document.getElementById('gridEmpty');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Зміна активного стану кнопок
      filterButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const target = btn.dataset.filter;
      let visibleCount = 0;

      // Ховаємо або показуємо картки на основі data-type
      cards.forEach(card => {
        const matches = target === 'all' || card.dataset.type === target;
        card.style.display = matches ? '' : 'none';
        if (matches) visibleCount++;
      });

      // Перевірка на пусту категорію
      if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
      }
    });
  });

  /* ---------- Ефект динамічного відблиску сталі на картках ---------- */
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Створюємо м'яку збройову підсвітку в точці курсора
      card.style.background = `radial-gradient(
        circle at ${x}px ${y}px,
        rgba(140, 154, 92, 0.08) 0%,
        var(--surface) 55%
      )`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = 'var(--surface)';
    });
  });

  /* ---------- Форма заявки ---------- */
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      if (note) {
        note.textContent = `Запит прийнято${name ? ', ' + name : ''}. Координатор зв'яжеться з вами найближчим часом.`;
      }
      form.reset();
    });
  }

  /* ---------- Хедер темнішає при скролі ---------- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (header) {
      header.style.borderBottomColor = window.scrollY > 40
        ? 'rgba(140, 154, 92, 0.35)'
        : 'rgba(35, 32, 23, 0.2)';
    }
  }, { passive: true });

});