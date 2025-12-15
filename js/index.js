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

    emailjs.sendForm(
      'service_9ucjhru',
      'template_bm69b3p',
      this
    ).then(() => {

      notification.innerHTML = '<p>✅ Your message has been sent successfully!</p>';
      notification.classList.add('show');

      setTimeout(() => {
        notification.classList.remove('show');
      }, 3000);

      contactForm.reset();

    }, (error) => {

      console.error('FAILED...', error);
      notification.innerHTML = '<p>❌ Oops! Something went wrong. Please try again.</p>';
      notification.classList.add('show');

      setTimeout(() => {
        notification.classList.remove('show');
      }, 3000);
    });
  });

});

