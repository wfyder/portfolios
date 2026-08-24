/* ==========================================================================
   MARJORIE CARDOSO — INTERATIVIDADES & FUNCIONALIDADES
   ========================================================================== */

// 0. Tela de Preloader (Estrela Linocut Editorial)
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  document.body.style.overflow = 'hidden';

  function finishLoading() {
    setTimeout(() => {
      preloader.classList.add('fade-out');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (preloader.parentNode) {
          preloader.parentNode.removeChild(preloader);
        }
      }, 800);
    }, 300);
  }

  if (document.readyState === 'complete') {
    finishLoading();
  } else {
    window.addEventListener('load', finishLoading);
    setTimeout(finishLoading, 2000); // Safety fallback
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // 1. Cabeçalho com fundo dinâmico ao rolar
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 2. Navegação Mobile Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('open');
      });
    });
  }

  // 3. Highlight de seção ativa no menu de navegação
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 140;
      const sectionId = current.getAttribute('id');
      const navItem = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }
      }
    });
  });

  // 4. Lightbox Modal Gallery
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentIndex = 0;
  const mediaList = Array.from(galleryItems).map(item => {
    const imgEl = item.querySelector('img');
    return {
      src: item.getAttribute('data-src') || (imgEl ? imgEl.src : '')
    };
  });

  function openLightbox(index) {
    if (!mediaList.length) return;
    currentIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxContent() {
    if (mediaList[currentIndex] && lightboxImg) {
      lightboxImg.src = mediaList[currentIndex].src;
    }
  }

  function nextImage() {
    currentIndex = (currentIndex + 1) % mediaList.length;
    updateLightboxContent();
  }

  function prevImage() {
    currentIndex = (currentIndex - 1 + mediaList.length) % mediaList.length;
    updateLightboxContent();
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', nextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', prevImage);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });

  // 5. Envio Dinâmico de Mensagens via WhatsApp (Marjorie Cardoso - 71 98618-4948)
  window.sendWhatsAppMessage = function(serviceName) {
    const phone = "5571986184948";
    let text = "Olá, Marjorie! Gostaria de consultar os seus horários disponíveis para atendimento.";
    if (serviceName) {
      text = `Olá, Marjorie! Gostaria de agendar o serviço de *${serviceName}* com você.`;
    }
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };
});
