// ===== Hamburger Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});
// ===== Hero H2 Continuous Animation =====
const heroH2 = document.querySelector('.hero-content h2 span');
window.addEventListener('load', () => {
  heroH2.style.opacity = '1';
});

// animate About sectio
const aboutElements = document.querySelectorAll('.about-title, .about-para, .about-btn, .about-image');

const aboutObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show'); // يظهِر العنصر
    }
  });
}, { threshold: 0.3 });

aboutElements.forEach(el => aboutObserver.observe(el));
// ===== Animate Skills on Scroll =====
// Skills reveal (adds .visible to trigger animation with per-card delay)
const skillCards = document.querySelectorAll('.animate-skill');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // add .visible to trigger CSS animation (which reads --delay)
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.22 });

  skillCards.forEach(card => observer.observe(card));
} else {
  // fallback
  skillCards.forEach(card => card.classList.add('visible'));
}


// Services: reveal cards on scroll using IntersectionObserver
const serviceEls = document.querySelectorAll('.animate-service');

if ('IntersectionObserver' in window) {
  const svcObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // add class (animation uses CSS animation + inline --delay)
        entry.target.classList.add('visible');
        // remove observer for performance
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  serviceEls.forEach(el => svcObserver.observe(el));
} else {
  // fallback: show all
  serviceEls.forEach(el => el.classList.add('visible'));
}
// Contact reveal on scroll + simple form handler
document.addEventListener('DOMContentLoaded', () => {
  // IntersectionObserver for animations
  const animEls = document.querySelectorAll('.animate-title, .animate-card');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // respect CSS variable --delay already set inline
          entry.target.style.animationDelay = getComputedStyle(entry.target).getPropertyValue('--delay') || '0ms';
          entry.target.classList.add('visible'); // optional
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    animEls.forEach(el => obs.observe(el));
  } else {
    animEls.forEach(el => { el.style.opacity = 1; el.style.transform = 'translateY(0)'; });
  }

  // Simple contact form handling (client-side only)
  const contactForm = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        feedback.textContent = 'Please fill name, email and message.';
        feedback.style.color = '#ff9b9b';
        return;
      }

      feedback.style.color = '#9fe7ff';
      feedback.textContent = 'Sending message...';

      // Simulate send
      setTimeout(() => {
        feedback.textContent = 'Message sent — I will reply soon. Thanks!';
        feedback.style.color = '#9fe7ff';
        form.reset();
      }, 900);
    });
  }
});
// Animate project cards on scroll
const projectElements = document.querySelectorAll('.animate, .animate-title');

const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.3 });

projectElements.forEach(el => projectObserver.observe(el));