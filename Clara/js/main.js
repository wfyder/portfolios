/**
 * CLARA BEAUTY — EDITORIAL ORGANIC PORTFOLIO
 * Vanilla JavaScript (Preloader, Navegação, Tabs, Calculadora, Galeria, Lightbox)
 */

document.addEventListener('DOMContentLoaded', () => {
  /* --------------------------------------------------------------------------
     1. PRELOADER EDITORIAL
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  
  const hidePreloader = () => {
    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  if (preloader) {
    document.body.style.overflow = 'hidden';
    window.addEventListener('load', () => {
      setTimeout(hidePreloader, 600);
    });
    setTimeout(hidePreloader, 1800);
  }

  /* --------------------------------------------------------------------------
     2. HEADER SCROLL & NAVEGAÇÃO
     -------------------------------------------------------------------------- */
  const header = document.querySelector('.header');
  
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --------------------------------------------------------------------------
     3. MENU MOBILE DRAWER
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavClose = document.getElementById('mobileNavClose');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const openMobileMenu = () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', openMobileMenu);
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileMenu);
  }

  if (mobileNav) {
    mobileNav.addEventListener('click', (e) => {
      if (e.target === mobileNav) closeMobileMenu();
    });
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* --------------------------------------------------------------------------
     4. SCROLL SPY / NAVEGAÇÃO ATIVA
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });

  /* --------------------------------------------------------------------------
     5. TABS DE SERVIÇOS & PACOTES
     -------------------------------------------------------------------------- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPanel = document.getElementById(`tab-${targetTab}`);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. CALCULADORA DE ORÇAMENTO INTERATIVO
     -------------------------------------------------------------------------- */
  const calcMakeupInputs = document.querySelectorAll('input[name="calcMakeup"]');
  const calcHairInputs = document.querySelectorAll('input[name="calcHair"]');
  const calcLocationInputs = document.querySelectorAll('input[name="calcLocation"]');
  const calcPeopleInputs = document.querySelectorAll('input[name="calcPeople"]');

  const calcMakeupLabel = document.getElementById('calcMakeupLabel');
  const calcMakeupPrice = document.getElementById('calcMakeupPrice');
  const calcHairLabel = document.getElementById('calcHairLabel');
  const calcHairPrice = document.getElementById('calcHairPrice');
  const calcLocationLabel = document.getElementById('calcLocationLabel');
  const calcLocationPrice = document.getElementById('calcLocationPrice');
  const calcTotalDisplay = document.getElementById('calcTotalDisplay');
  const calcWhatsappBtn = document.getElementById('calcWhatsappBtn');

  const updateCalculator = () => {
    let makeupName = "Maquiagem Social Individual";
    let makeupCost = 190;
    let hairName = "Nenhum (Apenas Maquiagem)";
    let hairCost = 0;
    let locationName = "Studio (Barbalho / Barra)";
    let locationCost = 0;
    let peopleCount = 1;

    const selectedMake = document.querySelector('input[name="calcMakeup"]:checked');
    if (selectedMake) {
      makeupName = selectedMake.getAttribute('data-name');
      makeupCost = parseFloat(selectedMake.value) || 0;
    }

    const selectedHair = document.querySelector('input[name="calcHair"]:checked');
    if (selectedHair) {
      hairName = selectedHair.getAttribute('data-name');
      hairCost = parseFloat(selectedHair.value) || 0;
    }

    const selectedLoc = document.querySelector('input[name="calcLocation"]:checked');
    if (selectedLoc) {
      locationName = selectedLoc.getAttribute('data-name');
      locationCost = parseFloat(selectedLoc.value) || 0;
    }

    const selectedPeople = document.querySelector('input[name="calcPeople"]:checked');
    if (selectedPeople) {
      peopleCount = parseInt(selectedPeople.value) || 1;
    }

    const total = (makeupCost + hairCost) * (makeupName.includes('Pacote') ? 1 : peopleCount) + locationCost;

    if (calcMakeupLabel) calcMakeupLabel.textContent = makeupName;
    if (calcMakeupPrice) calcMakeupPrice.textContent = `R$ ${makeupCost.toFixed(2).replace('.', ',')}`;

    if (calcHairLabel) calcHairLabel.textContent = hairName;
    if (calcHairPrice) calcHairPrice.textContent = hairCost > 0 ? `R$ ${hairCost.toFixed(2).replace('.', ',')}` : "Incluso / R$ 0,00";

    if (calcLocationLabel) calcLocationLabel.textContent = locationName;
    if (calcLocationPrice) calcLocationPrice.textContent = locationCost > 0 ? `+ R$ ${locationCost.toFixed(2).replace('.', ',')}` : "Grátis / No Studio";

    if (calcTotalDisplay) {
      calcTotalDisplay.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }

    const message = `Olá Clara! Gostaria de solicitar um agendamento com base na simulação do site:
• Serviço: ${makeupName}
• Cabelo/Penteado: ${hairName}
• Atendimento: ${locationName}
• Quantidade: ${peopleCount} pessoa(s)
• Estimativa: R$ ${total.toFixed(2).replace('.', ',')}

Poderia me informar a disponibilidade de data e horário?`;

    if (calcWhatsappBtn) {
      calcWhatsappBtn.href = `https://wa.me/5571997253250?text=${encodeURIComponent(message)}`;
    }
  };

  [...calcMakeupInputs, ...calcHairInputs, ...calcLocationInputs, ...calcPeopleInputs].forEach(input => {
    input.addEventListener('change', updateCalculator);
  });
  updateCalculator();

  /* --------------------------------------------------------------------------
     7. FILTRO DA GALERIA DE FOTOS
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter || (category && category.includes(filter))) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.4s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     8. LIGHTBOX MODAL DE FOTOS (FOCO VISUAL PURO)
     -------------------------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryList = [];
  let currentIndex = 0;

  const getVisibleGalleryItems = () => {
    return Array.from(galleryItems).filter(item => item.style.display !== 'none');
  };

  const openLightbox = (index) => {
    currentGalleryList = getVisibleGalleryItems();
    if (!currentGalleryList.length || index < 0 || index >= currentGalleryList.length) return;

    currentIndex = index;
    const currentItem = currentGalleryList[currentIndex];
    const img = currentItem.querySelector('img');

    if (img && lightboxImage) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt || "Trabalho Clara Beauty";
    }

    if (lightboxModal) {
      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  const showNextImage = () => {
    if (!currentGalleryList.length) return;
    currentIndex = (currentIndex + 1) % currentGalleryList.length;
    openLightbox(currentIndex);
  };

  const showPrevImage = () => {
    if (!currentGalleryList.length) return;
    currentIndex = (currentIndex - 1 + currentGalleryList.length) % currentGalleryList.length;
    openLightbox(currentIndex);
  };

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const visibleList = getVisibleGalleryItems();
      const index = visibleList.indexOf(item);
      if (index !== -1) {
        openLightbox(index);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNextImage(); });
  if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrevImage(); });

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });
});
