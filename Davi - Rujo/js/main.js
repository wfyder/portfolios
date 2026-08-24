/* ==========================================================================
   MAIN JAVASCRIPT - RUJO (DAVI ARAÚJO) PORTFOLIO
   Features: Preloader, Section-Based Portfolio, Lightbox, Web Audio Shutter, WhatsApp Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initPortfolioSections();
  initMotionSystem();
  initLightbox();
  initSoundEngine();
  initContactForm();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   1. PHOTOGRAPHIC CONTACT-SHEET PRELOADER
   -------------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');
  const fillEl = document.getElementById('progress-fill');
  const statusEl = document.getElementById('preloader-status');
  
  if (!preloader || !counterEl || !fillEl || !statusEl) {
    document.body.classList.remove('is-loading');
    document.body.classList.add('page-ready');
    return;
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const startedAt = performance.now();
  const minimumDuration = reducedMotion ? 120 : 1150;
  const statusSteps = [
    [0, 'Abrindo o arquivo'],
    [28, 'Revelando os negativos'],
    [64, 'Montando a sequência'],
    [96, 'Arquivo pronto']
  ];

  let loaded = true;
  let progress = reducedMotion ? 92 : 4;

  function renderProgress(value) {
    const rounded = Math.min(100, Math.round(value));
    counterEl.textContent = String(rounded).padStart(2, '0');
    fillEl.style.width = `${rounded}%`;
    preloader.style.setProperty('--loader-progress', `${rounded}%`);

    const activeStatus = statusSteps.reduce((current, step) => (
      rounded >= step[0] ? step[1] : current
    ), statusSteps[0][1]);
    statusEl.textContent = activeStatus;
  }

  function finish() {
    renderProgress(100);
    preloader.classList.add('is-ready');

    window.setTimeout(() => {
      document.body.classList.add('page-ready');
      preloader.classList.add('fade-out');
      document.body.classList.remove('is-loading');

      window.setTimeout(() => preloader.remove(), 700);
    }, reducedMotion ? 20 : 260);
  }

  function tick(now) {
    const elapsed = now - startedAt;
    const waitingTarget = Math.min(86, 12 + elapsed / 12);
    const target = loaded && elapsed >= minimumDuration ? 100 : waitingTarget;
    progress += Math.max(target === 100 ? 1.2 : 0.4, (target - progress) * (target === 100 ? 0.18 : 0.1));
    renderProgress(progress);

    if (target === 100 && progress >= 98.5) {
      finish();
      return;
    }

    requestAnimationFrame(tick);
  }

  renderProgress(progress);
  requestAnimationFrame(tick);
}

/* --------------------------------------------------------------------------
   2. SCROLL-DRIVEN EDITORIAL MOTION
   -------------------------------------------------------------------------- */
function initMotionSystem() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero');
  const parallaxFrames = [...document.querySelectorAll('[data-parallax-speed]')];
  const inkTitles = [...document.querySelectorAll('.section-divider-title')];
  const cursor = document.getElementById('motion-cursor');
  const cursorLabel = cursor?.querySelector('.motion-cursor-label');
  const progressBar = document.getElementById('scroll-rail-progress');
  const progressIndex = document.getElementById('scroll-rail-index');
  const chapters = [...document.querySelectorAll('.portfolio-chapter')];
  const motionCards = [...document.querySelectorAll('.pdf-slide-card')];
  const hoverMedia = [...document.querySelectorAll('.media-trigger')];
  const magneticElements = [...document.querySelectorAll('.btn-primary, .btn-outline, .back-to-top, .hero-scroll-cue')];

  document.body.classList.add('motion-ready');

  if (reducedMotion) {
    inkTitles.forEach(title => title.style.setProperty('--ink-stop', '100%'));
    if (progressBar) progressBar.style.transform = 'scaleY(1)';
    return;
  }

  let motionFrameRequested = false;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function updateScrollMotion() {
    motionFrameRequested = false;
    const viewportHeight = window.innerHeight;
    const heroTravel = hero ? clamp(window.scrollY, 0, hero.offsetHeight) : 0;
    const scrollable = Math.max(1, document.documentElement.scrollHeight - viewportHeight);
    const pageProgress = clamp(window.scrollY / scrollable, 0, 1);

    parallaxFrames.forEach(frame => {
      const speed = Number(frame.dataset.parallaxSpeed || 0);
      frame.style.setProperty('--parallax-y', `${Math.round(heroTravel * -speed)}px`);
    });

    if (hero) {
      const heroProgress = clamp(heroTravel / Math.max(1, hero.offsetHeight * 0.72), 0, 1);
      hero.style.setProperty('--hero-content-y', `${Math.round(heroProgress * -52)}px`);
      hero.style.setProperty('--hero-content-scale', (1 - heroProgress * 0.035).toFixed(3));
      hero.style.setProperty('--hero-content-opacity', (1 - heroProgress * 0.42).toFixed(3));
      hero.style.setProperty('--hero-word-scale', (1 + heroProgress * 0.09).toFixed(3));
    }

    if (progressBar) progressBar.style.transform = `scaleY(${pageProgress.toFixed(4)})`;

    if (progressIndex && chapters.length) {
      let activeChapter = 0;
      chapters.forEach((chapter, index) => {
        if (chapter.getBoundingClientRect().top <= viewportHeight * 0.5) activeChapter = index;
      });
      progressIndex.textContent = String(activeChapter + 1).padStart(2, '0');
    }

    motionCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > viewportHeight + 120) return;
      const progress = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height), 0, 1);
      const mediaShift = (0.5 - progress) * 30;
      card.style.setProperty('--media-shift', `${mediaShift.toFixed(2)}px`);
    });

    inkTitles.forEach(title => {
      const rect = title.getBoundingClientRect();
      const start = viewportHeight * 0.9;
      const end = viewportHeight * 0.28;
      const progress = clamp((start - rect.top) / (start - end), 0, 1);
      title.style.setProperty('--ink-stop', `${(progress * 100).toFixed(1)}%`);
    });
  }

  function requestMotionUpdate() {
    if (motionFrameRequested) return;
    motionFrameRequested = true;
    requestAnimationFrame(updateScrollMotion);
  }

  if (hero && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      const normalizedX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const normalizedY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

      parallaxFrames.forEach(frame => {
        const strength = Number(frame.dataset.cursorStrength || 0);
        frame.style.setProperty('--cursor-x', `${(normalizedX * strength).toFixed(2)}px`);
        frame.style.setProperty('--cursor-y', `${(normalizedY * strength * 0.65).toFixed(2)}px`);
      });
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      parallaxFrames.forEach(frame => {
        frame.style.setProperty('--cursor-x', '0px');
        frame.style.setProperty('--cursor-y', '0px');
      });
    });
  }

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let renderedX = cursorX;
    let renderedY = cursorY;

    const renderCursor = () => {
      renderedX += (cursorX - renderedX) * 0.2;
      renderedY += (cursorY - renderedY) * 0.2;
      cursor.style.transform = `translate3d(${renderedX}px, ${renderedY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };

    window.addEventListener('pointermove', (event) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
      cursor.classList.add('is-visible');
    }, { passive: true });

    document.addEventListener('pointerout', (event) => {
      if (!event.relatedTarget) cursor.classList.remove('is-visible');
    });

    document.querySelectorAll('a, button, input, select, textarea').forEach(element => {
      element.addEventListener('pointerenter', () => {
        const isMedia = element.matches('.media-trigger');
        cursor.classList.add('is-active');
        cursor.classList.toggle('is-media', isMedia);
        if (cursorLabel) cursorLabel.textContent = isMedia ? 'VER' : 'ABRIR';
      });
      element.addEventListener('pointerleave', () => {
        cursor.classList.remove('is-active', 'is-media');
      });
    });

    renderCursor();
  }

  hoverMedia.forEach(element => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      element.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      element.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    }, { passive: true });
  });

  magneticElements.forEach(element => {
    element.addEventListener('pointermove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      element.style.setProperty('--magnet-x', `${(x * 10).toFixed(2)}px`);
      element.style.setProperty('--magnet-y', `${(y * 7).toFixed(2)}px`);
    }, { passive: true });

    element.addEventListener('pointerleave', () => {
      element.style.setProperty('--magnet-x', '0px');
      element.style.setProperty('--magnet-y', '0px');
    });
  });

  window.addEventListener('scroll', requestMotionUpdate, { passive: true });
  window.addEventListener('resize', requestMotionUpdate, { passive: true });
  updateScrollMotion();
}

/* --------------------------------------------------------------------------
   3. NAVBAR & SCROLL BEHAVIOR
   -------------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const workToggle = document.getElementById('work-menu-toggle');
  const workDropdown = workToggle?.closest('.nav-item-dropdown');

  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  const setMobileMenu = (open) => {
    if (!mobileToggle || !navMenu) return;
    navMenu.classList.toggle('active', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('menu-open', open);
  };

  const setWorkMenu = (open) => {
    if (!workToggle || !workDropdown) return;
    workDropdown.classList.toggle('open', open);
    workToggle.setAttribute('aria-expanded', String(open));
  };

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      setMobileMenu(!navMenu.classList.contains('active'));
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        setMobileMenu(false);
        setWorkMenu(false);
      });
    });
  }

  workToggle?.addEventListener('click', () => {
    setWorkMenu(!workDropdown?.classList.contains('open'));
  });

  document.addEventListener('click', (event) => {
    if (workDropdown && !workDropdown.contains(event.target)) setWorkMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    setWorkMenu(false);
    setMobileMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMobileMenu(false);
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   4. RENDER SECTION-BASED PORTFOLIO
   -------------------------------------------------------------------------- */
let allPhotosFlattened = [];

function initPortfolioSections() {
  const container = document.getElementById('portfolio-sections-container');
  if (!container || typeof gallerySections === 'undefined') return;

  allPhotosFlattened = [];
  let photoGlobalIndex = 0;

  const html = gallerySections.map((sec, sectionIndex) => {
    // 0. Section Title Divider Card (Matching PDF divider pages 10, 14, 19, 25, 30, 33)
    const dividerHtml = `
      <div class="section-divider-card reveal">
        <span class="section-divider-index">${String(sectionIndex + 1).padStart(2, '0')}</span>
        <h2 class="section-divider-title">${sec.categoryTitle || sec.title}</h2>
        <span class="section-divider-note">Capítulo selecionado</span>
      </div>
    `;

    // 1. Cover Slide Card (Header + Main Image)
    const coverPhotoIndex = photoGlobalIndex++;
    allPhotosFlattened.push({ src: sec.coverImage, title: `${sec.title} — Capa`, location: sec.subtitle });

    const externalLinksHtml = Array.isArray(sec.externalLinks) && sec.externalLinks.length ? `
      <div class="project-external-links" aria-label="Links externos de ${sec.title}">
        ${sec.externalLinks.map(link => `
          <a class="project-video-link" href="${link.url}" target="_blank" rel="noopener noreferrer">
            <span>
              <small>${link.platform || 'Link externo'}</small>
              <strong>${link.label}</strong>
            </span>
            <b aria-hidden="true">↗</b>
          </a>
        `).join('')}
      </div>
    ` : '';

    const coverSlideHtml = `
      <div class="pdf-slide-card reveal">
        <div class="pdf-slide-header-grid">
          <div class="pdf-slide-header-left">
            <h2 class="pdf-slide-header-title">${sec.title}</h2>
            <div class="pdf-slide-header-subtitle">${sec.subtitle}</div>
            <div class="pdf-slide-role-badge">${sec.role}</div>
            <div class="pdf-slide-desc-box">
              ${sec.description}
            </div>
            ${externalLinksHtml}
          </div>
          <button type="button" class="pdf-slide-header-right media-trigger" data-lightbox-index="${coverPhotoIndex}" aria-label="Ampliar capa de ${sec.title}">
            <img src="${sec.coverImage}" alt="${sec.title} Capa" loading="lazy" />
          </button>
        </div>
      </div>
    `;

    // 2. Collage Blocks (Pages / Strips)
    const blocksHtml = (sec.blocks || []).map(block => {
      const collageItemsHtml = block.photos.map(photo => {
        const currentIndex = photoGlobalIndex++;
        allPhotosFlattened.push(photo);

        return `
          <button type="button" class="collage-item media-trigger" data-lightbox-index="${currentIndex}" aria-label="Ampliar imagem: ${photo.title}">
            <img
              src="${photo.src}"
              alt="${photo.title}"
              loading="lazy"
              ${photo.objectPosition ? `style="object-position: ${photo.objectPosition};"` : ''}
            />
          </button>
        `;
      }).join('');

      return `
        <div class="pdf-slide-card reveal">
          <div class="pdf-slide-collage-block">
            <div class="pdf-slide-caption-bar">
              <span>${block.caption}</span>
              <span class="pdf-page-num">${block.pageNumber || ''}</span>
            </div>
            <div class="pdf-collage-grid ${block.gridClass || 'grid-4'}">
              ${collageItemsHtml}
            </div>
          </div>
        </div>
      `;
    }).join('');

    // 3. Credits Block (if present)
    const creditsSlideHtml = sec.credits ? `
      <div class="pdf-slide-card reveal">
        <div class="credits-box credits-box-light">
          <strong class="credits-box-title">CRÉDITOS DA PRODUÇÃO</strong>
          <p>${sec.credits.replace(/\|/g, '<br>')}</p>
        </div>
      </div>
    ` : '';

    return `
      <section class="section portfolio-chapter" id="${sec.id}" aria-label="${sec.categoryTitle || sec.title}">
        <div class="container">
          ${dividerHtml}
          ${coverSlideHtml}
          ${blocksHtml}
          ${creditsSlideHtml}
        </div>
      </section>
    `;
  }).join('');

  container.innerHTML = html;

  container.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-lightbox-index]');
    if (!trigger) return;
    openLightbox(Number(trigger.dataset.lightboxIndex));
  });
}

/* --------------------------------------------------------------------------
   5. LIGHTBOX MODAL
   -------------------------------------------------------------------------- */
let activeLightboxIndex = 0;
let lightboxReturnTarget = null;

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (!modal) return;

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => navigateLightbox(-1));
  nextBtn?.addEventListener('click', () => navigateLightbox(1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
  });

  let touchStartX = 0;
  modal.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0]?.clientX || 0;
  }, { passive: true });

  modal.addEventListener('touchend', (event) => {
    const touchEndX = event.changedTouches[0]?.clientX || 0;
    const distance = touchEndX - touchStartX;
    if (Math.abs(distance) > 55) navigateLightbox(distance > 0 ? -1 : 1);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

function openLightbox(index) {
  const modal = document.getElementById('lightbox-modal');
  if (!modal || !allPhotosFlattened[index]) return;

  activeLightboxIndex = index;
  lightboxReturnTarget = document.activeElement;
  updateLightboxContent(allPhotosFlattened[index]);
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
  requestAnimationFrame(() => document.getElementById('lightbox-close')?.focus());

  playShutterSound();
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
  if (lightboxReturnTarget instanceof HTMLElement) lightboxReturnTarget.focus();
}

function navigateLightbox(direction) {
  if (allPhotosFlattened.length === 0) return;
  activeLightboxIndex = (activeLightboxIndex + direction + allPhotosFlattened.length) % allPhotosFlattened.length;
  updateLightboxContent(allPhotosFlattened[activeLightboxIndex]);
  playShutterSound();
}

function updateLightboxContent(item) {
  const img = document.getElementById('lightbox-img');

  if (img) {
    img.src = item.src;
    img.alt = item.title || 'Imagem ampliada do portfólio';
  }
}

/* --------------------------------------------------------------------------
   6. WEB AUDIO CAMERA SHUTTER SOUND SYNTHESIS
   -------------------------------------------------------------------------- */
let soundEnabled = true;

function initSoundEngine() {
  const soundBtn = document.getElementById('sound-toggle');
  if (!soundBtn) return;

  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.classList.toggle('muted', !soundEnabled);
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    soundBtn.setAttribute('aria-label', soundEnabled ? 'Desativar som do obturador' : 'Ativar som do obturador');
  });
}

function playShutterSound() {
  if (!soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    
    const ctx = new AudioContext();
    
    const bufferSize = ctx.sampleRate * 0.04;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1500;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.03);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    whiteNoise.start();
  } catch (e) {
    // Context suspended or unsupported
  }
}

/* --------------------------------------------------------------------------
   7. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .section-header, .about-grid, .contact-wrapper');

  document.querySelectorAll('.portfolio-chapter').forEach(chapter => {
    chapter.querySelectorAll('.reveal').forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index, 3) * 45}ms`);
    });
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));
}

/* --------------------------------------------------------------------------
   8. CONTACT FORM & WHATSAPP GENERATOR
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('form-name')?.value || '';
    const email = document.getElementById('form-email')?.value || '';
    const phone = document.getElementById('form-phone')?.value || '';
    const service = document.getElementById('form-service')?.value || '';
    const details = document.getElementById('form-details')?.value || '';

    if (!name || !phone || !service) {
      alert('Por favor, preencha os campos obrigatórios (Nome, Telefone e Serviço).');
      return;
    }

    const message = `Olá Rujo! Gostaria de solicitar um orçamento para o meu projeto.%0A%0A*Nome:* ${encodeURIComponent(name)}%0A*E-mail:* ${encodeURIComponent(email)}%0A*Telefone:* ${encodeURIComponent(phone)}%0A*Serviço Desejado:* ${encodeURIComponent(service)}%0A*Detalhes do Projeto:* ${encodeURIComponent(details)}`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=5571997410942&text=${message}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  });
}
