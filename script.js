document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     0. DIAGNÓSTICO DE RUTAS DE IMÁGENES EN LA CARPETA
     ======================================================================== */
  const allImages = document.querySelectorAll('img');
  allImages.forEach((img) => {
    img.addEventListener('error', () => {
      const targetSrc = img.getAttribute('src');
      console.error(`[TF-141 // ERROR DE RUTA] No se encontró el archivo "${targetSrc}" en la misma carpeta de index.html.`);
      img.style.border = '2px dashed #d94343';
      img.title = `No se cargó: ${targetSrc}`;
    });
  });

  /* ========================================================================
     1. MENÚ HAMBURGUESA MÓVIL & NAVEGACIÓN ACTIVA AL HACER SCROLL
     ======================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ========================================================================
     2. ANIMACIONES DE ENTRADA AL HACER SCROLL (SEGURO PARA TODO EL CONTENIDO)
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add('reveal-pending');
      } else {
        el.classList.add('visible');
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealElements.forEach((el) => {
      if (el.classList.contains('reveal-pending')) {
        revealObserver.observe(el);
      }
    });
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* ========================================================================
     3. FILTRO DINÁMICO DE VÍNCULOS CON LA TASK FORCE 141
     ======================================================================== */
  const operatorFilterBtns = document.querySelectorAll('.filter-btn');
  const relationCards = document.querySelectorAll('.relation-card');

  operatorFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      operatorFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const selected = btn.dataset.operator;
      relationCards.forEach((card) => {
        if (selected === 'all' || card.dataset.operator === selected) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ========================================================================
     4. VISOR INTERACTIVO DE HISTORIAL DE CICATRICES
     ======================================================================== */
  const scarsData = [
    {
      id: 'REGISTRO MÉDICO: LOG-01',
      severity: 'SEVERIDAD: ALTA // CICATRIZADA',
      title: 'Cicatriz en Cruz — Deltoides Izquierdo',
      origin:
        'Emboscada cuerpo a cuerpo durante una extracción fallida previa a su ingreso en la Task Force 141. Impacto doble de arma blanca sobre el hombro izquierdo al desviar un golpe letal dirigido al cuello.',
      impact:
        'Tejido fibroso consolidado en forma de "X" visible cuando no porta el uniforme táctico completo. No compromete la movilidad articular ni el lanzamiento de precisión.',
      imgSrc: './b.jpeg',
      imgTitle: 'Registro Post-Combate — Cicatriz en Cruz (b.jpeg)',
      imgDesc:
        'Ilustración original de Nany Kawai mostrando la cicatriz en cruz en el hombro izquierdo de Vex tras el combate.'
    },
    {
      id: 'REGISTRO MÉDICO: LOG-02',
      severity: 'SEVERIDAD: MEDIA-ALTA // RECURRENTE',
      title: 'Laceración Profunda — Antebrazo Izquierdo',
      origin:
        'Cortes defensivos provocados al bloquear hojas tácticas en enfrentamientos CQC (combate a corta distancia) sin protección balística en los brazos.',
      impact:
        'Múltiples marcas lineales longitudinales. Vex suele vendar o cubrir la zona durante infiltraciones prolongadas para evitar rastros hemáticos.',
      imgSrc: './b.jpeg',
      imgTitle: 'Evidencia de Combate en Antebrazo (b.jpeg)',
      imgDesc:
        'Detalle del brazo izquierdo tras enfrentamiento con cuchillo de combate.'
    },
    {
      id: 'REGISTRO MÉDICO: LOG-03',
      severity: 'SEVERIDAD: CRÍTICA // PRÓTESIS TÁCTICA',
      title: 'Trauma Maxilofacial & Colmillos de Plata',
      origin:
        'Fractura dental severa sufrida durante un interrogatorio hostil antes de su rescate. Reconstrucción quirúrgica mediante implantes caninos de aleación de plata.',
      impact:
        'Ligeramente más largos que los caninos normales; imperceptibles con la boca cerrada. Su media máscara rígida protege la mandíbula de nuevos impactos.',
      imgSrc: './vex.jpg',
      imgTitle: 'Detalle Anatómico — Colmillos de Plata (vex.jpg)',
      imgDesc:
        'Vista sin máscara donde se aprecian los colmillos de plata implantados.'
    },
    {
      id: 'REGISTRO MÉDICO: LOG-04',
      severity: 'SEVERIDAD: MODERADA // EN RECUPERACIÓN',
      title: 'Contusiones Costales y Torso',
      origin:
        'Impactos contundentes recibidos durante maniobras evasivas de alto impacto y caídas controladas desde estructuras elevadas.',
      impact:
        'Hematomas extensos en zona intercostal y abdominal que no reducen su umbral de resistencia ni su agilidad en tejados.',
      imgSrc: './c.jpeg',
      imgTitle: 'Maniobra de Infiltración en Tejados (c.jpeg)',
      imgDesc:
        'Ilustración original de Nany Kawai demostrando la flexibilidad y exigencia física de Vex.'
    }
  ];

  const scarTabs = document.querySelectorAll('.scar-tab');
  const scarIdEl = document.getElementById('scar-id');
  const scarSeverityEl = document.getElementById('scar-severity');
  const scarTitleEl = document.getElementById('scar-title');
  const scarOriginEl = document.getElementById('scar-origin');
  const scarImpactEl = document.getElementById('scar-impact');
  const scarRefBtn = document.getElementById('scar-ref-btn');

  scarTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      scarTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const data = scarsData[Number(tab.dataset.scar)];
      scarIdEl.textContent = data.id;
      scarSeverityEl.textContent = data.severity;
      scarTitleEl.textContent = data.title;
      scarOriginEl.innerHTML = `<strong>Origen del incidente:</strong> ${data.origin}`;
      scarImpactEl.innerHTML = `<strong>Observación clínica:</strong> ${data.impact}`;
      scarRefBtn.dataset.src = data.imgSrc;
      scarRefBtn.dataset.title = data.imgTitle;
      scarRefBtn.dataset.desc = data.imgDesc;
      scarRefBtn.textContent = `[VER EVIDENCIA VISUAL (${data.imgSrc})]`;
    });
  });

  /* ========================================================================
     5. FILTROS DE GALERÍA
     ======================================================================== */
  const galFilterBtns = document.querySelectorAll('.gal-filter');
  const galleryCards = document.querySelectorAll('.gallery-card');

  galFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.filter;
      galleryCards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ========================================================================
     6. MODAL LIGHTBOX PARA INSPECCIONAR ARTE
     ======================================================================== */
  const modal = document.getElementById('art-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalClose = document.getElementById('modal-close');
  const clickableTriggers = document.querySelectorAll('.clickable-art');

  const openModal = (src, title, desc) => {
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  clickableTriggers.forEach((item) => {
    item.addEventListener('click', () => {
      const src = item.dataset.src || item.getAttribute('src');
      const title = item.dataset.title || item.getAttribute('alt') || 'Archivo Visual';
      const desc = item.dataset.desc || '';
      openModal(src, title, desc);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ========================================================================
     7. VALIDACIÓN DEL FORMULARIO DE COMUNICACIONES
     ======================================================================== */
  const commsForm = document.getElementById('comms-form');
  const feedbackEl = document.getElementById('form-feedback');

  commsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value.trim();
    const email = document.getElementById('sender-email').value.trim();
    const msg = document.getElementById('sender-msg').value.trim();

    if (!name || !email || !msg) {
      feedbackEl.style.color = '#d94343';
      feedbackEl.textContent = '[ERROR] Completa todos los campos obligatorios antes de transmitir.';
      return;
    }

    feedbackEl.style.color = '#38e8c6';
    feedbackEl.textContent = `[TRANSMISIÓN ENVIADA] Mensaje recibido desde el indicativo "${name}". Cambio y fuera.`;
    commsForm.reset();
  });
});