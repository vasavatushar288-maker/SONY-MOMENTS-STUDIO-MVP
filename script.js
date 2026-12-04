const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

const form = document.getElementById('form');
const statusText = document.getElementById('status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const phone = data.get('phone').replace(/\D/g, '');

  if (!data.get('name').trim()) {
    statusText.textContent = 'Please share your name.';
  } else if (phone.length < 10) {
    statusText.textContent = 'Please check your phone number so we can reach you.';
  } else if (!data.get('date')) {
    statusText.textContent = 'Please share your wedding date.';
  } else {
    // Demo only: connect a form service or your server here to send the enquiry.
    statusText.textContent = 'Your details look good. Online enquiries are not connected yet, so nothing was sent.';
  }
});
