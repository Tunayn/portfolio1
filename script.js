document.addEventListener('DOMContentLoaded', () => {

  /* ACTIVE NAV LINK */
  const navLinks = document.querySelectorAll('.nav a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(link => {
    if (link.getAttribute('href') === path) {
      link.classList.add('active');
    }
  });

  /* SLIDER */
  const slider = document.querySelector('.slider');
  if (!slider) return;

  const slides = slider.querySelector('.slides');
  const images = slider.querySelectorAll('.slides img');
  const prev = slider.querySelector('#prev');
  const next = slider.querySelector('#next');

  let index = 0;

  function showSlide(i) {
    if (i < 0) index = images.length - 1;
    else if (i >= images.length) index = 0;
    else index = i;

    slides.style.transform = `translateX(${-index * 100}%)`;
  }

  prev.addEventListener('click', () => showSlide(index - 1));
  next.addEventListener('click', () => showSlide(index + 1));

  // Auto-slide
  setInterval(() => showSlide(index + 1), 5000);
});
