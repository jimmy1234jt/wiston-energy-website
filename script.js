const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();


const contactForm = document.querySelector('.form');
if (contactForm) {
  const params = new URLSearchParams(window.location.search);
  const status = params.get('status');
  if (status === 'success' || status === 'error') {
    const message = document.createElement('div');
    message.className = `form-message ${status}`;
    message.textContent = status === 'success'
      ? 'Thank you. Your message has been sent successfully.'
      : 'Sorry, your message could not be sent. Please email info@wistonenergy.com directly.';
    contactForm.prepend(message);
  }
}
