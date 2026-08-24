/* ==========================================================================
   JULIANA RHIBEIRO — INTERACTIVITIES & LIGHTBOX MODAL
   ========================================================================== */

// 0. Screen Preloader (Tela de Loading - Estrela Linocut)
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  // Bloqueia scroll enquanto carrega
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
    // Timeout de segurança (máximo 2s)
    setTimeout(finishLoading, 2000);
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scrolled State
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Mobile Drawer Navigation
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

  // 3. Smooth Active Link Scroll Highlight
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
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

  // 4. Lightbox Modal Gallery with Image & Video Support (No captions when expanded)
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxVideo = document.getElementById('lightboxVideo');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentIndex = 0;
  const mediaList = Array.from(galleryItems).map(item => {
    const isVideo = item.getAttribute('data-type') === 'video' || (item.getAttribute('data-src') || '').endsWith('.mp4');
    return {
      type: isVideo ? 'video' : 'image',
      src: item.getAttribute('data-src') || (item.querySelector('img') ? item.querySelector('img').src : item.querySelector('video').src)
    };
  });

  function openLightbox(index) {
    currentIndex = index;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = '';
    }
  }

  function updateLightboxContent() {
    const currentMedia = mediaList[currentIndex];
    
    if (currentMedia.type === 'video') {
      lightboxImg.style.display = 'none';
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = currentMedia.src;
      lightboxVideo.play();
    } else {
      if (lightboxVideo) {
        lightboxVideo.pause();
        lightboxVideo.style.display = 'none';
      }
      lightboxImg.style.display = 'block';
      lightboxImg.src = currentMedia.src;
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

  // Close lightbox on clicking backdrop
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  });

  // 5. Dynamic WhatsApp Message Sender
  window.sendWhatsAppMessage = function(serviceName) {
    const phone = "5571981470206";
    let text = "Olá, Juliana! Gostaria de obter mais informações sobre o seu trabalho e agendamentos.";
    if (serviceName) {
      text = `Olá, Juliana! Gostaria de saber mais informações sobre o serviço de *${serviceName}*.`;
    }
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };
});
