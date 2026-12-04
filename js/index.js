const text = "Hello, I'm Gayathri";
const container = document.getElementById("wave-text");

// Wave animation text
[...text].forEach((letter, i) => {
  const span = document.createElement("span");
  span.textContent = letter;
  span.style.animationDelay = `${i * 0.1}s`;
  container.appendChild(span);
});

// Typing texts (multiple roles)
const roles = [
  "Creative & Professional Web Developer",
  "Canva Designer"
];

let roleIndex = 0;
let charIndex = 0;
const roleElement = document.getElementById("typing-role");

function typeRole() {
  if (charIndex < roles[roleIndex].length) {
    roleElement.textContent += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeRole, 80);
  } else {
    // Pause before switching role
    setTimeout(eraseRole, 1500);
  }
}

function eraseRole() {
  if (charIndex > 0) {
    roleElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(eraseRole, 50);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeRole, 400);
  }
}

// Start animation
typeRole();

document.addEventListener("DOMContentLoaded", function () {

  const contactForm = document.getElementById('contact-form');
  const notification = document.getElementById('form-notification');

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    if (typeof emailjs === 'undefined') {
      notification.innerHTML = '<p>❌ The message service could not load. Please refresh and try again.</p>';
      notification.classList.add('show');
      setTimeout(() => notification.classList.remove('show'), 4000);
      return;
    }

    emailjs.init('q5jJIHHJiJaV9gNwT');

    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Sending...';

    emailjs.sendForm(
      'service_9ucjhru',
      'template_bm69b3p',
      this
    ).then(() => {
      notification.innerHTML = '<p>✅ Your message has been sent successfully!</p>';
      notification.classList.add('show');
      contactForm.reset();
    }, (error) => {
      console.error('EmailJS submission failed:', error);

      const gmailAuthorizationError = error && (
        error.text?.includes('Invalid grant') ||
        error.status === 412
      );

      notification.innerHTML = gmailAuthorizationError
        ? '<p>❌ Email service authorization expired. Please reconnect Gmail in EmailJS.</p>'
        : '<p>❌ Oops! Something went wrong. Please try again.</p>';
      notification.classList.add('show');
    }).finally(() => {
      submitButton.disabled = false;
      submitButton.textContent = 'Send Message';
      setTimeout(() => notification.classList.remove('show'), 5000);
    });
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const popCards = document.querySelectorAll('.skill-card, .service-card, .project-card');

  popCards.forEach((card) => {
    card.setAttribute('tabindex', '0');

    card.addEventListener('click', () => {
      popCards.forEach((item) => {
        if (item !== card) item.classList.remove('card-active');
      });

      card.classList.remove('card-active');
      void card.offsetWidth;
      card.classList.add('card-active');

      setTimeout(() => card.classList.remove('card-active'), 600);
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.click();
      }
    });
  });
});

