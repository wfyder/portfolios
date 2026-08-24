/* ⚡ Lógica Javascript do Portfólio — Fernanda Casais */

document.addEventListener('DOMContentLoaded', () => {
  // 1. 🌟 Preloader Linocut Fade Out
  const preloader = document.getElementById('preloader');
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'auto';
      }
    }, 600);
  });

  // Fallback se load demorar
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  }, 2500);

  // 2. 📱 Menu Mobile
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      const isExpanded = mainNav.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Fechar ao clicar num link
    const navLinks = mainNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. 💆 Filtro de Serviços
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceRows = document.querySelectorAll('.service-item-row');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceRows.forEach(row => {
        const category = row.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          row.style.display = 'grid';
          setTimeout(() => {
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
          }, 50);
        } else {
          row.style.opacity = '0';
          row.style.transform = 'translateX(-10px)';
          setTimeout(() => {
            row.style.display = 'none';
          }, 200);
        }
      });
    });
  });

  // 4. 📜 Header Shadow on Scroll
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 10px 30px rgba(77, 21, 20, 0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
});
