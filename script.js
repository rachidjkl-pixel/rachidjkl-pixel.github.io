'use strict';


// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    scrollTopBtn.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== SMOOTH SCROLL =====
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(targetY, duration = 800) {
  const startY = window.scrollY;
  const diff = targetY - startY;
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + diff * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navHeight = navbar.offsetHeight;
    const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
    smoothScrollTo(targetY, 850);
  });
});

// ===== MOBILE MENU =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const bars = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString('es-ES') + (target >= 1000 ? '' : target === 8 ? '' : '');
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString('es-ES');
    }
  }, 16);
}

const countersStarted = new Set();
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted.has(entry.target)) {
      countersStarted.add(entry.target);
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// ===== REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.07}s`;
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.service-card, .team-card, .pricing-card, .about-values .value, .contact-item'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== SCHEDULE DATA =====
const scheduleData = {
  lunes: [
    { time: '07:00', name: 'Yoga Mañanero', instructor: 'Javier Torres', spots: '8 plazas libres', level: 'Todos los niveles' },
    { time: '09:30', name: 'HIIT Explosivo', instructor: 'Laura Méndez', spots: '5 plazas libres', level: 'Intermedio/Avanzado' },
    { time: '11:00', name: 'Pilates Core', instructor: 'Javier Torres', spots: '12 plazas libres', level: 'Todos los niveles' },
    { time: '13:00', name: 'Boxeo Funcional', instructor: 'Carlos Ruiz', spots: '6 plazas libres', level: 'Principiante/Intermedio' },
    { time: '18:00', name: 'Spinning Power', instructor: 'Laura Méndez', spots: '3 plazas libres', level: 'Todos los niveles' },
    { time: '19:30', name: 'Musculación Guiada', instructor: 'Carlos Ruiz', spots: '10 plazas libres', level: 'Todos los niveles' },
    { time: '21:00', name: 'Yoga Relajante', instructor: 'Javier Torres', spots: '15 plazas libres', level: 'Todos los niveles' },
  ],
  martes: [
    { time: '07:30', name: 'Aquafitness', instructor: 'Ana García', spots: '10 plazas libres', level: 'Todos los niveles' },
    { time: '10:00', name: 'Pilates Avanzado', instructor: 'Javier Torres', spots: '7 plazas libres', level: 'Avanzado' },
    { time: '12:00', name: 'HIIT Quema Grasa', instructor: 'Laura Méndez', spots: '4 plazas libres', level: 'Todos los niveles' },
    { time: '17:00', name: 'Spinning Ritmo', instructor: 'Laura Méndez', spots: '8 plazas libres', level: 'Todos los niveles' },
    { time: '19:00', name: 'Kickboxing', instructor: 'Carlos Ruiz', spots: '6 plazas libres', level: 'Intermedio' },
    { time: '20:30', name: 'Yoga Nocturno', instructor: 'Javier Torres', spots: '18 plazas libres', level: 'Todos los niveles' },
  ],
  miercoles: [
    { time: '07:00', name: 'HIIT Mañana', instructor: 'Laura Méndez', spots: '5 plazas libres', level: 'Todos los niveles' },
    { time: '09:00', name: 'Yoga & Meditación', instructor: 'Javier Torres', spots: '12 plazas libres', level: 'Principiante' },
    { time: '11:30', name: 'Natación Libre', instructor: '-', spots: 'Sin límite', level: 'Todos los niveles' },
    { time: '18:30', name: 'Boxeo Técnico', instructor: 'Carlos Ruiz', spots: '8 plazas libres', level: 'Todos los niveles' },
    { time: '20:00', name: 'Spinning Extremo', instructor: 'Laura Méndez', spots: '2 plazas libres', level: 'Avanzado' },
  ],
  jueves: [
    { time: '07:30', name: 'Pilates Mat', instructor: 'Javier Torres', spots: '9 plazas libres', level: 'Todos los niveles' },
    { time: '10:00', name: 'Aquafitness', instructor: 'Ana García', spots: '11 plazas libres', level: 'Todos los niveles' },
    { time: '13:00', name: 'HIIT Fuerza', instructor: 'Carlos Ruiz', spots: '6 plazas libres', level: 'Intermedio/Avanzado' },
    { time: '17:30', name: 'Yoga Power', instructor: 'Javier Torres', spots: '14 plazas libres', level: 'Intermedio' },
    { time: '19:30', name: 'Spinning Clásico', instructor: 'Laura Méndez', spots: '7 plazas libres', level: 'Todos los niveles' },
    { time: '21:00', name: 'Stretching & Recuperación', instructor: 'Ana García', spots: 'Sin límite', level: 'Todos los niveles' },
  ],
  viernes: [
    { time: '07:00', name: 'HIIT Total Body', instructor: 'Laura Méndez', spots: '3 plazas libres', level: 'Todos los niveles' },
    { time: '09:30', name: 'Yoga Energizante', instructor: 'Javier Torres', spots: '10 plazas libres', level: 'Todos los niveles' },
    { time: '12:00', name: 'Spinning Party', instructor: 'Laura Méndez', spots: '1 plaza libre', level: 'Todos los niveles' },
    { time: '18:00', name: 'Kickboxing Intenso', instructor: 'Carlos Ruiz', spots: '5 plazas libres', level: 'Intermedio/Avanzado' },
    { time: '19:30', name: 'Musculación Guiada', instructor: 'Carlos Ruiz', spots: '12 plazas libres', level: 'Todos los niveles' },
    { time: '21:00', name: 'Yoga Relajante', instructor: 'Javier Torres', spots: '20 plazas libres', level: 'Todos los niveles' },
  ],
  sabado: [
    { time: '08:00', name: 'HIIT Fin de Semana', instructor: 'Laura Méndez', spots: '4 plazas libres', level: 'Todos los niveles' },
    { time: '10:00', name: 'Yoga Especial', instructor: 'Javier Torres', spots: '15 plazas libres', level: 'Todos los niveles' },
    { time: '11:30', name: 'Boxeo Open', instructor: 'Carlos Ruiz', spots: '8 plazas libres', level: 'Todos los niveles' },
    { time: '13:00', name: 'Aquafitness Familiar', instructor: 'Ana García', spots: '10 plazas libres', level: 'Todos los niveles' },
    { time: '17:00', name: 'Spinning Social', instructor: 'Laura Méndez', spots: '6 plazas libres', level: 'Todos los niveles' },
  ],
  domingo: [
    { time: '09:00', name: 'Yoga Domingo', instructor: 'Javier Torres', spots: '20 plazas libres', level: 'Todos los niveles' },
    { time: '11:00', name: 'Natación Familiar', instructor: '-', spots: 'Sin límite', level: 'Todos los niveles' },
    { time: '12:30', name: 'Pilates Relax', instructor: 'Javier Torres', spots: '14 plazas libres', level: 'Principiante' },
    { time: '17:00', name: 'Stretching Profundo', instructor: 'Ana García', spots: 'Sin límite', level: 'Todos los niveles' },
  ],
};

function renderSchedule(day) {
  const table = document.getElementById('scheduleTable');
  const classes = scheduleData[day] || [];
  table.innerHTML = classes.map(c => `
    <div class="schedule-item reveal visible">
      <span class="schedule-time">${c.time}</span>
      <div class="schedule-class">
        <strong>${c.name}</strong>
        <span>${c.level}</span>
      </div>
      <span class="schedule-instructor">${c.instructor}</span>
      <span class="schedule-spots">${c.spots}</span>
    </div>
  `).join('');
}

const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSchedule(btn.dataset.day);
  });
});

// Render today's day by default
const days = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];
const todayDay = days[new Date().getDay()];
const todayBtn = document.querySelector(`[data-day="${todayDay}"]`);
if (todayBtn) {
  tabBtns.forEach(b => b.classList.remove('active'));
  todayBtn.classList.add('active');
  renderSchedule(todayDay);
} else {
  renderSchedule('lunes');
}

// ===== CONTACT FORM VALIDATION =====
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function validate(id, errorId, check, message) {
  const el = document.getElementById(id);
  const err = document.getElementById(errorId);
  if (!check(el.value.trim())) {
    el.classList.add('error');
    err.textContent = message;
    return false;
  }
  el.classList.remove('error');
  err.textContent = '';
  return true;
}

form.addEventListener('submit', e => {
  e.preventDefault();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const valid = [
    validate('nombre',   'errorNombre',   v => v.length >= 2, 'El nombre debe tener al menos 2 caracteres.'),
    validate('apellidos','errorApellidos',v => v.length >= 2, 'Los apellidos deben tener al menos 2 caracteres.'),
    validate('email',    'errorEmail',    v => emailRegex.test(v), 'Introduce un email válido.'),
    validate('asunto',   'errorAsunto',   v => v !== '', 'Selecciona un asunto.'),
    validate('mensaje',  'errorMensaje',  v => v.length >= 10, 'El mensaje debe tener al menos 10 caracteres.'),
  ].every(Boolean);

  if (valid) {
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = 'Enviando...';

    setTimeout(() => {
      formSuccess.textContent = '✅ ¡Mensaje enviado! Te contactaremos en menos de 24 horas.';
      formSuccess.classList.add('show');
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Enviar mensaje';
      setTimeout(() => formSuccess.classList.remove('show'), 6000);
    }, 1200);
  }
});

// Clear errors on input
form.querySelectorAll('input, select, textarea').forEach(el => {
  el.addEventListener('input', () => {
    el.classList.remove('error');
    const errEl = document.getElementById('error' + el.id.charAt(0).toUpperCase() + el.id.slice(1));
    if (errEl) errEl.textContent = '';
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active-link'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active-link');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
