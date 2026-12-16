// Animaciones de aparición al hacer scroll
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 60 + 'ms';
    io.observe(el);
  });
})();

// Formulario de contacto sin recarga (FormSubmit AJAX)
(function () {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Enviando...';
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.7';

      const formData = new FormData(form);

      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          form.reset();
          submitBtn.innerHTML = '¡Mensaje enviado! ✓';
          submitBtn.style.backgroundColor = 'var(--accent-2)';
          submitBtn.style.opacity = '1';

          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.disabled = false;
          }, 3000);
        } else {
          submitBtn.innerHTML = 'Error. Intenta de nuevo.';
          submitBtn.style.backgroundColor = '#B91C1C';
          submitBtn.style.opacity = '1';
        }
      })
      .catch(() => {
        submitBtn.innerHTML = 'Error de red.';
        submitBtn.style.backgroundColor = '#B91C1C';
        submitBtn.style.opacity = '1';
      });
    });
  }
})();

// Casos de éxito: cards → modal con caso interno
(function () {
  const modal = document.getElementById('case-modal');
  const modalBody = document.getElementById('case-modal-body');
  const closeBtn = modal ? modal.querySelector('.case-modal__close') : null;
  const triggers = document.querySelectorAll('.case-trigger');

  if (!modal || !modalBody || !triggers.length) return;

  const icons = {
    reto: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,
    rol: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5"/></svg>`,
    acciones: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h10"/></svg>`,
    resultados: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17l5-5 4 3 7-8"/><path d="M16 7h4v4"/></svg>`
  };

  const caseStudies = {
    utp: {
      company: 'UTP',
      period: '2021 — Actual',
      badgeClass: 'badge--gov',
      title: 'Design System UTP',
      subtitle: 'Estrategia, gobernanza y adopción multi-equipo',
      // Para mostrar una imagen, coloca la ruta aquí. Ej: 'assets/casos/utp.jpg'
      image: '',
      lead: 'Diseño y lidero el sistema de diseño institucional de UTP como una capacidad transversal, no como una librería aislada: un marco de trabajo con reglas claras de contribución, mantenimiento y evolución que permite a múltiples equipos y productos construir con consistencia y velocidad.',
      reto: 'La institución opera con múltiples equipos y productos digitales, cada uno resolviendo componentes, estilos y patrones de forma independiente, lo que genera inconsistencias visuales, retrabajo y fricción entre diseño y desarrollo.',
      rol: 'Lidero la estrategia, creación y evolución del Design System; dirijo equipos multidisciplinarios de UI y desarrollo; defino el modelo de gobernanza y acompaño la adopción en toda la organización.',
      acciones: [
        'Defino el modelo de gobernanza: contribución, revisión, mantenimiento y versionado.',
        'Estandarizo componentes, flujos y patrones de interacción reutilizables.',
        'Implemento librerías compartidas y buenas prácticas en Figma para diseño y desarrollo.',
        'Impulso la evangelización y documentación para la adopción en múltiples equipos y productos.'
      ],
      resultados: [
        'Adopción multi-equipo del Design System como fuente única de verdad.',
        'Mayor consistencia visual y reducción de retrabajo entre productos.',
        'Mejora en la colaboración y eficiencia entre diseño y desarrollo.',
        'Base escalable para nuevos productos y evolución controlada del sistema.'
      ],
      tags: ['Gobernanza', 'Design tokens', 'Librerías Figma', 'Componentes', 'Adopción', 'UI + Dev']
    },
    agora: {
      company: 'Intercorp · Indigital · Ágora',
      period: '2019 — 2021',
      badgeClass: 'badge--beta',
      title: 'App Agora y Design System',
      subtitle: 'Co-creación 0→1 en células ágiles',
      // Para mostrar una imagen, coloca la ruta aquí. Ej: 'assets/casos/agora.jpg'
      image: '',
      lead: 'Participé en la definición y creación de la aplicación Ágora desde cero, trabajando en células ágiles con producto y desarrollo. A la par del producto, co-creé el Design System inicial para dar consistencia visual y operativa a los equipos.',
      reto: 'Construir una nueva experiencia digital en un entorno ágil, con múltiples células trabajando en paralelo y sin un lenguaje visual ni componentes compartidos.',
      rol: 'Lideré equipos de diseño en células ágiles, co-creé el Design System inicial y establecí las bases de estandarización visual y colaboración con desarrollo.',
      acciones: [
        'Co-creación del Design System inicial: fundamentos, componentes y patrones base.',
        'Estandarización visual y lineamientos para equipos de diseño en células ágiles.',
        'Definición de flujos y experiencias orientadas a adopción y recurrencia.',
        'Alineación entre diseño, producto y desarrollo desde etapas tempranas.'
      ],
      resultados: [
        'Bases de consistencia visual y estandarización para toda la app.',
        'Mejor experiencia de producto y mayor adopción y recurrencia de usuarios.',
        'Equipos de diseño alineados bajo un mismo lenguaje y criterios.',
        'Camino preparado para escalar el Design System de Ágora.'
      ],
      tags: ['Product Design', 'Design System 0→1', 'Agile', 'UX/UI', 'Estandarización', 'Adopción']
    },
    tunki: {
      company: 'Interbank · Tunki',
      period: '2018 — 2019',
      badgeClass: 'badge--stable',
      title: 'Tunki App',
      subtitle: 'Experiencia UX/UI, iteración y consistencia',
      // Para mostrar una imagen, coloca la ruta aquí. Ej: 'assets/casos/tunki.jpg'
      image: '',
      lead: 'Trabajé la experiencia UX/UI de la billetera digital Tunki con un enfoque de mejora continua: insights, pruebas e iteración constante para elevar la claridad, consistencia y eficiencia de la interfaz.',
      reto: 'Mejorar la experiencia de una billetera digital en un contexto financiero, donde la claridad, confianza y consistencia de la interfaz impactan directamente en el uso del producto.',
      rol: 'Diseño UX/UI e iteración basada en insights y pruebas; estandarización de interfaz y lineamientos; impulso de herramientas colaborativas y componentes reutilizables.',
      acciones: [
        'Iteración continua de la experiencia basada en insights y pruebas con usuarios.',
        'Estandarización de la interfaz con lineamientos de consistencia y eficiencia.',
        'Impulso de herramientas colaborativas para alinear al equipo de diseño.',
        'Definición de bases de componentes reutilizables y lógica de Design System.'
      ],
      resultados: [
        'Mayor consistencia y claridad en la interfaz del producto.',
        'Mejora en la eficiencia del equipo y alineación de criterios.',
        'Bases reutilizables que aportaron a la lógica del Design System.',
        'Experiencia más confiable y coherente para el usuario.'
      ],
      tags: ['Fintech', 'UX Research', 'UI Systems', 'Testing', 'Componentes', 'Consistencia']
    },
    platanitos: {
      company: 'Platanitos E-commerce',
      period: '2014 — 2018',
      badgeClass: 'badge--beta',
      title: 'Autoservicio Platanitos',
      subtitle: 'Experiencia de compra conectada y conversión',
      // Para mostrar una imagen, coloca la ruta aquí. Ej: 'assets/casos/platanitos.jpg'
      image: '',
      lead: 'Diseñé una experiencia de compra conectada entre el canal físico y el digital, incorporando funcionalidades de autoservicio desde la app para agilizar la experiencia en tienda y mantener coherencia en todo el recorrido.',
      reto: 'Unificar la experiencia de compra en un entorno omnicanal, reduciendo fricción en tienda y conectando el recorrido digital con el físico sin perder coherencia de marca.',
      rol: 'Diseño UX, web y mobile; interfaces front-end responsivas; funcionalidades de autoservicio en tienda desde la app; piezas gráficas para campañas.',
      acciones: [
        'Incorporación de funcionalidades de autoservicio en tienda desde la aplicación.',
        'Diseño de interfaces front-end responsivas para web y mobile.',
        'Creación de piezas gráficas y soportes para campañas digitales.',
        'Optimización del flujo de compra omnicanal de principio a fin.'
      ],
      resultados: [
        'Mejora en la conversión y coherencia de la experiencia digital.',
        'Experiencia de compra más ágil y conectada entre app y tienda.',
        'Interfaces responsivas y consistentes en los puntos de contacto.',
        'Mayor alineación entre campañas y experiencia de producto.'
      ],
      tags: ['E-commerce', 'Omnicanal', 'Mobile App', 'Front-end', 'Conversión', 'UI']
    }
  };

  let lastFocused = null;

  function renderMedia(c) {
    if (c.image) {
      return `
        <div class="case-detail-media">
          <img src="${c.image}" alt="Imagen referencial de ${c.title}" loading="lazy" />
        </div>
      `;
    }

    return `
      <div class="case-detail-media" aria-label="Espacio para imagen referencial del caso">
        <div class="case-detail-media__placeholder">
          <svg class="case-detail-media__icon" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="3"></rect>
            <circle cx="8.5" cy="9.5" r="1.5"></circle>
            <path d="M21 15l-5-5L5 20"></path>
          </svg>
          <span class="case-detail-media__badge">Imagen referencial</span>
          <span class="case-detail-media__title">${c.company}</span>
          <span class="case-detail-media__hint">Espacio listo para captura del proyecto</span>
        </div>
      </div>
    `;
  }

  function renderBlock({ title, kicker, pill, type, step, contentHtml, icon }) {
    const modifier = type ? ` case-detail-block--${type}` : '';
    return `
      <div class="case-detail-block${modifier}" data-step="${step}">
        <span class="case-detail-pattern" aria-hidden="true"></span>
        <div class="case-detail-head">
          <div class="case-detail-head-main">
            <span class="case-detail-step">${step}</span>
            <span class="case-detail-icon">${icon}</span>
            <div class="case-detail-title-wrap">
              <span class="case-detail-kicker">${kicker}</span>
              <h4>${title}</h4>
            </div>
          </div>
          <span class="case-detail-pill">${pill}</span>
        </div>
        <div class="case-detail-content">
          ${contentHtml}
        </div>
      </div>
    `;
  }

  function renderCase(c) {
    const list = (items) => items.map(item => `<li><span>${item}</span></li>`).join('');
    const tags = c.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

    return `
      ${renderMedia(c)}

      <div class="case-detail-top">
        <span class="case-badge ${c.badgeClass}">${c.period}</span>
        <span class="case-detail-company">${c.company}</span>
      </div>

      <h3 class="case-detail-title" id="case-modal-title">${c.title}</h3>
      <p class="case-detail-subtitle">${c.subtitle}</p>
      <p class="case-detail-lead">${c.lead}</p>

      <div class="case-detail-grid">
        ${renderBlock({
          title: 'El reto',
          kicker: 'Contexto',
          pill: 'Problema',
          type: 'reto',
          step: '01',
          contentHtml: `<p>${c.reto}</p>`,
          icon: icons.reto
        })}
        ${renderBlock({
          title: 'Mi rol',
          kicker: 'Liderazgo',
          pill: 'Responsabilidad',
          type: 'rol',
          step: '02',
          contentHtml: `<p>${c.rol}</p>`,
          icon: icons.rol
        })}
        ${renderBlock({
          title: 'Qué hice',
          kicker: 'Ejecución',
          pill: 'Acciones clave',
          type: 'acciones',
          step: '03',
          contentHtml: `<ul class="case-detail-list">${list(c.acciones)}</ul>`,
          icon: icons.acciones
        })}
        ${renderBlock({
          title: 'Resultados e impacto',
          kicker: 'Cierre',
          pill: 'Impacto',
          type: 'resultados',
          step: '04',
          contentHtml: `<ul class="case-detail-list">${list(c.resultados)}</ul>`,
          icon: icons.resultados
        })}
      </div>

      <div class="case-detail-tags">${tags}</div>

      <div class="case-detail-actions">
        <button type="button" class="btn btn--primary" data-close-modal>Volver</button>
      </div>
    `;
  }

  function openCase(id, trigger) {
    const data = caseStudies[id];
    if (!data) return;

    lastFocused = trigger || document.activeElement;
    modalBody.innerHTML = renderCase(data);
    modal.hidden = false;
    document.body.classList.add('modal-open');

    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      if (closeBtn) closeBtn.focus();
    });
  }

  function closeCase() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');

    window.setTimeout(() => {
      modal.hidden = true;
      modalBody.innerHTML = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }, 220);
  }

  triggers.forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      const id = this.getAttribute('data-case');
      openCase(id, this);
    });
  });

  modal.addEventListener('click', function (e) {
    const closer = e.target.closest('[data-close-modal]');
    if (!closer) return;
    e.preventDefault();
    closeCase();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) {
      closeCase();
    }
  });
})();
