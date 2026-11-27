// Configure these with Joran Tech Lab's real contact details before publishing.
const SITE_CONFIG = {
  whatsappNumber: "", // Kenya format, digits only: 2547XXXXXXXX
  emailAddress: ""    // e.g. hello@jorantechlab.com (confirm the real address)
};
document.getElementById('year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu'), nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='☰';
}));
const emailLink = document.getElementById('email-link');
if (SITE_CONFIG.emailAddress) { emailLink.textContent=SITE_CONFIG.emailAddress; emailLink.href=`mailto:${SITE_CONFIG.emailAddress}`; }
document.querySelectorAll('[data-service]').forEach(a => a.addEventListener('click', () => {
  document.getElementById('service').value = a.dataset.service;
}));
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  const message = `Hello Joran Tech Lab,\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nService: ${d.get('service')}\nProject: ${d.get('message')}`;
  const note = document.getElementById('form-note');
  if (!SITE_CONFIG.whatsappNumber) {
    note.textContent = 'Your inquiry is validated. Add the real WhatsApp number in script.js to enable sending.';
    return;
  }
  window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  note.textContent = 'WhatsApp opened with your inquiry. Press Send in WhatsApp to complete it.';
});
