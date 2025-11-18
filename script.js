/* ===== MENÚ HAMBURGUESA FUNCIONAL =====
   - Al hacer clic en el icono, se alterna el menú móvil.
   - Se conserva el comportamiento de cierre al pulsar un enlace.
*/

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Si el elemento nav-menu no existe (por compatibilidad), lo creamos como referencia
if (hamburger) {
  // transform visual: animación simple de líneas a X
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');

    // toggleamos la clase mobile en nav-menu para mostrar/ocultar
    if (navMenu.classList.contains('mobile')) {
      navMenu.classList.remove('mobile');
    } else {
      navMenu.classList.add('mobile');
    }
  });
}

// Cerrar menú al hacer clic en un enlace (mejor UX en móvil)
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('mobile')) {
      navMenu.classList.remove('mobile');
      if (hamburger) hamburger.classList.remove('open');
    }
  });
});

/* ===== ANIMACIÓN LÍNEAS HAMBURGER (opcional) ===== */
const style = document.createElement('style');
style.innerHTML = `
.hamburger.open .bar:nth-child(1){ transform: translateY(9px) rotate(45deg); }
.hamburger.open .bar:nth-child(2){ opacity: 0; transform: scaleX(0); }
.hamburger.open .bar:nth-child(3){ transform: translateY(-9px) rotate(-45deg); }
`;
document.head.appendChild(style);

/* ===== CUENTA REGRESIVA (centrada y con tarjetas) ===== */
const countdownContainer = document.getElementById('countdown-timer');

function makeCard(value, label) {
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `<div class="num">${value}</div><small>${label}</small>`;
  return div;
}

function updateCountdown() {
  // Fecha del evento (20 de diciembre de 2025 16:00)
  const wedding = new Date("December 20, 2025 16:00:00").getTime();
  const now = Date.now();
  const distance = wedding - now;

  // si ya pasó la fecha
  if (distance <= 0) {
    countdownContainer.innerHTML = '<div class="card"><div>💞</div><small>Hoy es el gran día</small></div>';
    clearInterval(intervalId);
    return;
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(distance / day);
  const hours = Math.floor((distance % day) / hour);
  const minutes = Math.floor((distance % hour) / minute);
  const seconds = Math.floor((distance % minute) / second);

  // Limpiamos y escribimos tarjetas
  countdownContainer.innerHTML = '';
  countdownContainer.appendChild(makeCard(days, 'días'));
  countdownContainer.appendChild(makeCard(hours, 'horas'));
  countdownContainer.appendChild(makeCard(minutes, 'min'));
  countdownContainer.appendChild(makeCard(seconds, 'seg'));
}

// actualizar el contador (cada segundo)
updateCountdown();
const intervalId = setInterval(updateCountdown, 1000);
const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('modalImg');
  const closeModal = document.getElementById('closeModal');

  document.querySelectorAll('.zoomable').forEach(img => {
    img.addEventListener('click', () => {
      modal.style.display = 'flex';
      modalImg.src = img.src;
      modalImg.alt = img.alt;
    });
  });

  closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Cerrar modal si se hace clic fuera de la imagen
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
  });
  function enviarWhatsApp() {
        const nombre = document.getElementById('nombre').value;
        const telefono = document.getElementById('telefono').value;
        const asistencia = document.getElementById('asistencia').value;
        
        const mensaje = `*Nueva Confirmación*%0A%0ANombre: ${nombre}%0ATeléfono: ${telefono}%0AAsistencia: ${asistencia}`;
        
        window.open(`https://wa.me/573102096145?text=${mensaje}`);
    }