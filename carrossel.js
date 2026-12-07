const carousel = document.querySelector('.hero-carousel');
const viewport = carousel.querySelector('#destaques');
const slides = Array.from(viewport.querySelectorAll('.hero-visual'));
const controls = carousel.querySelector('.carousel-controls');
const counter = carousel.querySelector('.carousel-count');
const toggle = carousel.querySelector('#alternar-carrossel');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const slideDuration = 5500;
let slideIndex = 0;
let playing = !reduceMotion.matches;
let pointerOverPhoto = false;
let timer;

controls.hidden = false;

function moveSlide(step) {
  slides[slideIndex].hidden = true;
  slideIndex = (slideIndex + step + slides.length) % slides.length;
  slides[slideIndex].hidden = false;
  counter.textContent = `${slideIndex + 1} de ${slides.length}`;
}

function scheduleRotation() {
  window.clearInterval(timer);
  const rotating = playing && !pointerOverPhoto && !document.hidden;
  viewport.setAttribute('aria-live', rotating ? 'off' : 'polite');
  if (rotating) timer = window.setInterval(() => moveSlide(1), slideDuration);
}

function setPlaying(nextState) {
  playing = nextState;
  toggle.textContent = playing ? 'Pausar' : 'Reproduzir';
  toggle.setAttribute('aria-label', playing ? 'Pausar carrossel' : 'Reproduzir carrossel');
  scheduleRotation();
}

function moveManually(step) {
  setPlaying(false);
  moveSlide(step);
}

setPlaying(playing);
toggle.addEventListener('click', () => setPlaying(!playing));
controls.querySelectorAll('[data-slide-step]').forEach((button) => {
  button.addEventListener('click', () => moveManually(Number(button.dataset.slideStep)));
});

controls.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    moveManually(event.key === 'ArrowLeft' ? -1 : 1);
  }
});

viewport.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') {
    pointerOverPhoto = true;
    scheduleRotation();
  }
});
viewport.addEventListener('pointerleave', () => {
  pointerOverPhoto = false;
  scheduleRotation();
});
document.addEventListener('visibilitychange', scheduleRotation);
reduceMotion.addEventListener('change', (event) => {
  if (event.matches) setPlaying(false);
});
