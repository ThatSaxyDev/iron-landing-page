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

const formats = document.querySelector('.cuts');
const buttons = formats.querySelectorAll('[data-cut]');
const monitor = video.closest('.monitor');
const source = video.querySelector('source');
let resumeAt = 0;

function selectCut(cut) {
  const portrait = cut === 'portrait';
  if (monitor.classList.contains('portrait') === portrait) return;
  const playing = !video.paused;
  if (video.readyState >= 1) resumeAt = video.ended ? 0 : video.currentTime;
  const base = 'assets/iron-freight-' + cut;
  monitor.classList.toggle('portrait', portrait);
  buttons.forEach(button => button.setAttribute('aria-pressed', button.dataset.cut === cut));
  monitor.querySelectorAll('a').forEach(link => link.href = base + '.mp4?v=2');
  failure.hidden = true;
  start.hidden = playing || resumeAt > 0;
  video.poster = base + '.webp?v=2';
  video.preload = resumeAt ? 'metadata' : 'none';
  video.src = base + '.mp4?v=2';
  if (playing) playTrailer();
}

video.addEventListener('loadedmetadata', () => {
  if (resumeAt) video.currentTime = resumeAt;
  resumeAt = 0;
});
async function playTrailer() {
  try {
    await video.play();
    video.focus({ preventScroll: true });
  } catch (error) {
    if (error.name === 'AbortError') return;
    start.hidden = true;
    failure.hidden = error.name === 'NotAllowedError';
  }
}
start.addEventListener('click', playTrailer);
document.querySelector('[data-play-trailer]').addEventListener('click', playTrailer);
video.addEventListener('playing', () => {
  start.hidden = true;
  failure.hidden = true;
});
function showFailure() {
  start.hidden = true;
  failure.hidden = false;
}
source.addEventListener('error', showFailure);
video.addEventListener('error', showFailure);
buttons.forEach(button => button.addEventListener('click', () => selectCut(button.dataset.cut)));
formats.hidden = false;
start.hidden = false;
if (matchMedia('(max-width: 670px) and (orientation: portrait)').matches) selectCut('portrait');

const gallery = document.querySelector('.field-chart');
const slot = gallery.parentElement;
const viewer = slot.querySelector('dialog');
const stage = gallery.querySelector('.gallery-stage');
const photo = stage.querySelector('img');
const expand = stage.querySelector('button');
const strip = gallery.querySelector('.filmstrip');
const nav = gallery.querySelector('.gallery-nav');
const caption = gallery.querySelector('figcaption div');
const scenes = [
  ['terminal', caption.firstElementChild.textContent, caption.lastElementChild.textContent, photo.alt],
  ['causeway', 'Salt Causeway', 'Route overview', 'The rail line crosses blue water between two enemy approaches'],
  ['pursuit', 'Harrow Viaduct', 'Rail pursuit', 'An explosion separates the train from a red pursuer on the viaduct'],
  ['narrows', 'Icebreak Narrows', 'Bridge crossing', 'The train rounds a tight bend over icy water between the pines'],
  ['mortar', 'Switchyard', 'Mortar strike', 'Two fast vehicles slip past a mortar blast on the road above the gun'],
  ['spiral', 'Monsoon Spiral', 'Route overview', 'A looping rail line winds between islands and hostile roads'],
  ['interceptors', 'Switchyard', 'Air interception', 'Three red interceptors dive toward the locomotive'],
  ['exchange', 'Harrow Viaduct', 'Arrival at Ravine Exchange', 'The locomotive pulls into the station where two rail lines converge'],
];
let scene = 0;
function showScene(index) {
  scene = (index + scenes.length) % scenes.length;
  const [file, map, action, description] = scenes[scene];
  photo.src = 'assets/gallery/' + file + '.webp';
  photo.alt = description;
  caption.firstElementChild.textContent = map;
  caption.lastElementChild.textContent = action;
  nav.firstElementChild.textContent = [scene + 1, scenes.length].map(n => String(n).padStart(2, '0')).join(' / ');
  Array.from(strip.children).forEach((button, i) => button.setAttribute('aria-current', i === scene));
}
scenes.forEach(([file, map, action], index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', (index + 1) + '. ' + map + ' — ' + action);
  const thumb = new Image();
  thumb.loading = 'lazy';
  thumb.alt = '';
  thumb.src = 'assets/gallery/' + file + '-sm.webp';
  button.append(thumb);
  button.addEventListener('click', () => showScene(index));
  strip.append(button);
});
showScene(0);
strip.hidden = nav.hidden = expand.hidden = false;
nav.querySelectorAll('button').forEach((button, i) => {
  button.addEventListener('click', () => showScene(scene + (i ? 1 : -1)));
});
gallery.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showScene(scene + (event.key === 'ArrowLeft' ? -1 : 1));
  if (strip.contains(event.target)) strip.children[scene].focus();
});

function toggleViewer() {
  if (viewer.open) return viewer.close();
  slot.style.minHeight = gallery.offsetHeight + 'px';
  viewer.append(gallery);
  expand.setAttribute('aria-label', 'Close gallery');
  viewer.showModal();
}
viewer.addEventListener('close', () => {
  slot.prepend(gallery);
  slot.style.minHeight = '';
  expand.setAttribute('aria-label', 'Expand gallery');
  expand.focus({preventScroll: true});
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
expand.addEventListener('click', toggleViewer);
let originX;
photo.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return;
  originX = event.clientX;
  photo.setPointerCapture(event.pointerId);
});
photo.addEventListener('pointercancel', () => originX = undefined);
photo.addEventListener('pointerup', event => {
  if (!event.isPrimary || originX === undefined) return;
  const dx = event.clientX - originX;
  originX = undefined;
  if (Math.abs(dx) > 40) showScene(scene + (dx < 0 ? 1 : -1));
  else if (Math.abs(dx) < 8 && event.button === 0) toggleViewer();
});
