// set year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// contact form handler (demo only)
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const status = document.getElementById('formStatus');

  // for now we just log and show a friendly message
  console.log('Contact message:', { name, email, message });
  status.textContent = `Thanks ${name}! Message received (logged in console). To send real emails, connect a backend or use Formspree/EmailJS.`;
  contactForm.reset();
});

// Contact form script
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      const subject = encodeURIComponent("Message from " + name);
      const body = encodeURIComponent("Email: " + email + "\n\nMessage:\n" + message);

      window.location.href = `mailto:jbhowmick63@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});
