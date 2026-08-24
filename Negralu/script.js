/* ==========================================================================
   STUDIO NEGRA LU — JAVASCRIPT INTERATIVO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. PRELOADER EDITORIAL (ESTRELA LINOCUT)
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  
  if (preloaderBar) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 15;
      preloaderBar.style.width = `${progress}%`;
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          if (preloader) {
            preloader.classList.add('fade-out');
            document.body.style.overflow = 'auto';
          }
        }, 300);
      }
    }, 50);
  }

  // 2. TOGGLE MENU MOBILE
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('active');
      const spans = mobileToggle.querySelectorAll('span');
      if (mobileDrawer.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5deg, 5deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5deg, -5deg)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });

    const mobileLinks = mobileDrawer.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('active');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  // 3. MODAL DE SERVIÇOS
  const serviceItems = document.querySelectorAll('.service-item');
  const serviceModal = document.getElementById('service-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalBookBtn = document.getElementById('modal-book-btn');

  const servicesDetails = {
    'protocolos': {
      title: 'Protocolos de Tratamento Capilar',
      desc: 'Terapia Capilar avançada focada na saúde integral do couro cabeludo e revitalização dos fios. Inclui avaliação tricológica detalhada, desintoxicação folicular, nutrição profunda e acidificação para selamento e brilho de curvaturas 2A a 4C.',
      msg: 'Olá Negra Lu! Gostaria de agendar uma consulta para Protocolos de Tratamento Capilar.'
    },
    'corte': {
      title: 'Corte Especializado em Curvaturas',
      desc: 'Técnica de corte a seco ou úmido desenvolvida sob medida para a anatomia de cachos e crespos. Valoriza a forma natural, proporciona balanço, elimina pontas duplas e esculpe o volume dos sonhos respeitando o fator encolhimento.',
      msg: 'Olá Negra Lu! Gostaria de agendar um Corte Especializado em Curvaturas.'
    },
    'mechas': {
      title: 'Mechas & Iluminação para Cachos',
      desc: 'Clareamento técnico com preservação máxima da estrutura e elasticidade da fibra capilar. Criamos pontos de luz tridimensionais que destacam o desenho de cada cacho com máxima segurança e brilho radiante.',
      msg: 'Olá Negra Lu! Gostaria de agendar Mechas & Iluminação para meus cachos.'
    },
    'coloracao': {
      title: 'Coloração Tridimensional',
      desc: 'Colorimetria exclusiva para fios ondulados, cacheados e crespos. Pigmentação rica, uniforme e com ativos altamente hidratantes para cobrir brancos ou renovar o tom sem ressecar o couro cabeludo.',
      msg: 'Olá Negra Lu! Gostaria de agendar um atendimento para Coloração.'
    },
    'harmonizacao': {
      title: 'Harmonização de Cachos',
      desc: 'Técnica de equalização e recuperação de curvaturas para clientes em transição capilar ou com texturas irregulares. Reorganiza a memória do fio, promove definição duradoura e devolve a densidade e o vigor natural.',
      msg: 'Olá Negra Lu! Gostaria de saber mais sobre a Harmonização de Cachos.'
    },
    'permanente': {
      title: 'Permanente Afro',
      desc: 'Definição e estruturação profunda para fios crespos que buscam cachos desenhados, maleáveis e com efeito duradouro. Procedimento profissional feito com absoluto rigor técnico e pós-tratamento regenerativo.',
      msg: 'Olá Negra Lu! Gostaria de agendar o Permanente Afro.'
    }
  };

  serviceItems.forEach(item => {
    item.addEventListener('click', () => {
      const serviceKey = item.getAttribute('data-service');
      const details = servicesDetails[serviceKey];
      if (details && serviceModal) {
        modalTitle.textContent = details.title;
        modalDesc.textContent = details.desc;
        modalBookBtn.href = `https://wa.me/5571988617627?text=${encodeURIComponent(details.msg)}`;
        serviceModal.classList.add('active');
      }
    });
  });

  if (modalClose && serviceModal) {
    modalClose.addEventListener('click', () => {
      serviceModal.classList.remove('active');
    });
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) {
        serviceModal.classList.remove('active');
      }
    });
  }

  // 4. LIGHTBOX DE GALERIA (FOTOS & VÍDEOS)
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxBox = document.getElementById('lightbox-content-box');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      if (lightboxBox) lightboxBox.innerHTML = '';
    }
  };

  galleryCards.forEach(card => {
    card.addEventListener('click', () => {
      const type = card.getAttribute('data-type');
      const src = card.getAttribute('data-src');

      if (lightboxModal && lightboxBox && src) {
        lightboxBox.innerHTML = '';
        if (type === 'video') {
          const videoElem = document.createElement('video');
          videoElem.src = src;
          videoElem.controls = true;
          videoElem.autoplay = true;
          videoElem.muted = true;
          videoElem.defaultMuted = true;
          videoElem.volume = 0;
          videoElem.setAttribute('muted', '');
          videoElem.setAttribute('playsinline', '');
          videoElem.addEventListener('volumechange', () => {
            if (!videoElem.muted || videoElem.volume > 0) {
              videoElem.muted = true;
              videoElem.volume = 0;
            }
          });
          videoElem.style.maxHeight = '85vh';
          videoElem.style.maxWidth = '100%';
          lightboxBox.appendChild(videoElem);
        } else {
          const imgElem = document.createElement('img');
          imgElem.src = src;
          imgElem.alt = 'Ampliação de foto do portfólio';
          imgElem.style.maxHeight = '85vh';
          imgElem.style.maxWidth = '100%';
          lightboxBox.appendChild(imgElem);
        }
        lightboxModal.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
});
