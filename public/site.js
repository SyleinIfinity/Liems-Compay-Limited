const menu = document.querySelector('#menu');
const lang = document.querySelector('.language');
const nav = document.querySelector('nav');
const vi = document.documentElement.lang === 'vi';

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => {
  toggleMenu(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
});
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) toggleMenu(false);
  if (!lang.contains(e.target)) lang.open = false;
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  if (lang.open) lang.querySelector('summary').focus();
  if (nav.classList.contains('open')) menu.focus();
  lang.open = false;
  toggleMenu(false);
});
const sections = [...document.querySelectorAll('main section')];
function highlight() {
  const active = sections.findLast(section => section.getBoundingClientRect().top <= innerHeight * 0.4);
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + active?.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  const atBottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const id = atBottom && location.hash === "#contact" ? "contact" : active?.id;
  lang.querySelectorAll("a").forEach(link => link.hash = id ?? "");
}
highlight();
window.addEventListener('scroll', highlight, {passive:true});

const slides = document.querySelectorAll('.slide');
const art = document.querySelectorAll('.art');
let current = 0;
function changeSlide(step) {
  current = (current + step + slides.length) % slides.length;
  slides.forEach((slide,index) => {
    slide.hidden = art[index].hidden = index !== current;
  });
  document.querySelector('#count').textContent = String(current+1).padStart(2,'0');
  document.querySelector('progress').value = current+1;
}
document.querySelectorAll('.controls button').forEach((button,i) => {
  button.addEventListener('click', () => changeSlide(i ? 1 : -1));
});
let timeout;
document.querySelector('#copy').addEventListener('click', async () => {
  const message = document.querySelector('output');
  const address = document.querySelector('.address a');
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    message.textContent = vi ? 'Đã sao chép email' : 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    message.textContent = vi ? 'Hãy sao chép địa chỉ đã chọn' : 'Copy the selected address';
  }
  clearTimeout(timeout);
  timeout = setTimeout(() => message.textContent = '', 3500);
});
