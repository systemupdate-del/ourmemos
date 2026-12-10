const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  items.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 75}ms`;
    observer.observe(item);
  });
} else {
  items.forEach((item) => item.classList.add('visible'));
}

const song = document.getElementById('song');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const playIcon = musicToggle.querySelector('.play-icon');
musicToggle.addEventListener('click', async () => {
  if (song.paused) {
    try {
      await song.play();
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-label', 'Pause music');
      musicLabel.textContent = 'Pause our song';
      playIcon.textContent = 'Ⅱ';
    } catch (error) {
      musicLabel.textContent = 'Could not play audio';
    }
  } else {
    song.pause();
    musicToggle.classList.remove('playing');
    musicToggle.setAttribute('aria-label', 'Play music');
    musicLabel.textContent = 'Play our song';
    playIcon.textContent = '▶';
  }
});
