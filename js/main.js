/* =========================================================
   1. REVEAL ANIMATION — Aparición de elementos al hacer scroll
   ========================================================= */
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

/* =========================================================
   2. CONTACT FORM — Envío AJAX sin recargar la página
   ========================================================= */
(function () {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (!form) return;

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
      headers: { 'Accept': 'application/json' }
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
})();

/* =========================================================
   3. CASE MODAL — Abrir/cerrar caso de éxito desde <template>
   ========================================================= */
(function () {
  const modal = document.getElementById('case-modal');
  const modalBody = document.getElementById('case-modal-body');
  const closeBtn = modal ? modal.querySelector('.case-modal__close') : null;
  const triggers = document.querySelectorAll('.case-trigger');

  if (!modal || !modalBody || !triggers.length) return;

  let lastFocused = null;

  function openCase(id, trigger) {
    const template = document.getElementById('case-' + id);
    if (!template) return;

    lastFocused = trigger || document.activeElement;

    // Clonar contenido del template al body del modal
    modalBody.innerHTML = '';
    modalBody.appendChild(template.content.cloneNode(true));

    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalBody.scrollTop = 0;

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

  // Abrir al hacer clic en las cards
  triggers.forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      openCase(this.getAttribute('data-case'), this);
    });
  });

  // Cerrar por botón "Volver", botón ✕ o backdrop
  modal.addEventListener('click', function (e) {
    const closer = e.target.closest('[data-close-modal]');
    if (!closer) return;
    e.preventDefault();
    closeCase();
  });

  // Cerrar con Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) {
      closeCase();
    }
  });
})();
