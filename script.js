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
      severity: 'SEVERIDAD: BAJA // CICATRIZADA',
      title: 'Cicatrices lineales — Espalda',
      origin: 'Castigos físicos repetidos durante la infancia y la adolescencia, aplicados con vara de bambú.',
      impact: 'Docenas de líneas finas como hebras de cabello. No se ven a distancia, pero se palpan. No comprometen la movilidad.',
      imgSrc: './vex.jpg',
      imgTitle: 'Vista posterior — ficha de Vex',
      imgDesc: 'Vista posterior del operador en la ficha técnica.'
    },
    {
      id: 'REGISTRO MÉDICO: LOG-02',
      severity: 'SEVERIDAD: PERMANENTE // IMPLANTE',
      title: 'Colmillos de plata — Maxilar superior',
      origin: 'Implantados a los 19 años por capricho de un cliente, con la autorización de su padre, como marca de propiedad.',
      impact: 'Dos colmillos de acero quirúrgico con aleación de plata, algo más largos que los naturales. No se pueden retirar sin cirugía. Solo se ven con la boca abierta; la máscara los oculta.',
      imgSrc: './vex.jpg',
      imgTitle: 'Detalle de los colmillos — ficha de Vex',
      imgDesc: 'Recuadro de la ficha con los colmillos de plata.'
    },
    {
      id: 'REGISTRO MÉDICO: LOG-03',
      severity: 'SEVERIDAD: ALTA // CICATRIZADA',
      title: 'Cicatriz en X — Deltoides izquierdo',
      origin: 'Herida de bala recibida durante una operación, al interponerse para proteger al Capitán Price.',
      impact: 'Reparada quirúrgicamente. Dejó una cicatriz limpia en forma de X. No compromete la movilidad.',
      imgSrc: './b.jpeg',
      imgTitle: 'Tras el combate — cicatriz en X',
      imgDesc: 'Ilustración original de Nany Kawai.'
    },
    {
      id: 'REGISTRO MÉDICO: LOG-04',
      severity: 'SEVERIDAD: MEDIA // CICATRIZADA',
      title: 'Cicatriz lineal — Antebrazo izquierdo',
      origin: 'Herida de cuchillo recibida durante una emboscada y un combate cuerpo a cuerpo.',
      impact: 'Recorre la cara interna del antebrazo, de la muñeca al codo. No limita la función del brazo.',
      imgSrc: './b.jpeg',
      imgTitle: 'Tras el combate — antebrazo',
      imgDesc: 'Ilustración original de Nany Kawai.'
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
  if (scarTabs[0]) scarTabs[0].click();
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
