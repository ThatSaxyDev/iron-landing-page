const macDesktop = /Macintosh|Mac OS X/.test(navigator.userAgent) && navigator.maxTouchPoints <= 1;
if (macDesktop) {
  document.documentElement.classList.add('is-macos');
  document.querySelectorAll('[data-macos-only]').forEach((element) => {
    element.hidden = false;
  });
}

const heroMotion = document.querySelector('[data-hero-motion]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const narrowScreen = window.matchMedia('(max-width: 670px)');
if (heroMotion) {
  const saveData = navigator.connection && navigator.connection.saveData;
  heroMotion.muted = true;
  const syncHeroMotion = () => {
    if (reduceMotion.matches || saveData) {
      heroMotion.pause();
      heroMotion.classList.remove('is-ready');
      return;
    }
    const source = narrowScreen.matches ? heroMotion.dataset.srcMobile : heroMotion.dataset.src;
    if (heroMotion.getAttribute('src') !== source) {
      heroMotion.src = source;
      heroMotion.load();
    }
    const attempt = heroMotion.play();
    if (attempt) attempt.catch(() => heroMotion.classList.remove('is-ready'));
  };
  heroMotion.addEventListener('playing', () => heroMotion.classList.add('is-ready'));
  heroMotion.addEventListener('error', () => heroMotion.classList.remove('is-ready'));
  syncHeroMotion();
  reduceMotion.addEventListener?.('change', syncHeroMotion);
  narrowScreen.addEventListener?.('change', syncHeroMotion);
}

const video = document.querySelector('#field-video');
const start = document.querySelector('.video-start');
const failure = document.querySelector('.video-error');

start.hidden = false;
async function playTrailer() {
  try {
    await video.play();
    start.hidden = true;
    video.focus({ preventScroll: true });
  } catch (error) {
    if (error.name !== 'AbortError') failure.hidden = false;
    start.hidden = true;
  }
}

start.addEventListener('click', playTrailer);
document.querySelector('[data-play-trailer]').addEventListener('click', playTrailer);
video.addEventListener('playing', () => {
  start.hidden = true;
  failure.hidden = true;
});
video.querySelector('source').addEventListener('error', () => {
  start.hidden = true;
  failure.hidden = false;
});
