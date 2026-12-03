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
