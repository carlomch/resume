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

// Lógica para el formulario de contacto sin recargar la página
(function () {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault(); // Evita que la página se recargue

      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Enviando...'; // Cambia el texto del botón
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
          form.reset(); // Limpia los campos
          submitBtn.innerHTML = '¡Mensaje enviado! ✓';
          submitBtn.style.backgroundColor = 'var(--accent-2)'; // Se pone verde/cian
          submitBtn.style.opacity = '1';
          
          // Vuelve a la normalidad después de 3 segundos
          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.disabled = false;
          }, 3000);
        } else {
          submitBtn.innerHTML = 'Error. Intenta de nuevo.';
          submitBtn.style.backgroundColor = '#B91C1C'; // Rojo
          submitBtn.style.opacity = '1';
        }
      })
      .catch(error => {
        submitBtn.innerHTML = 'Error de red.';
        submitBtn.style.backgroundColor = '#B91C1C';
        submitBtn.style.opacity = '1';
      });
    });
  }
})();
