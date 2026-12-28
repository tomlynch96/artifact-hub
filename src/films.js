// Each animation starts when half of it is on screen, and rewinds once it has
// scrolled away. The button under it pauses and plays it. Visitors who ask for
// less motion have to press Play.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

const films = new Map()

function setPaused(film, paused) {
  film.paused = paused
  const word = paused ? 'Play' : 'Pause'
  film.button.textContent = word
  film.button.setAttribute('aria-label', `${word} the ${film.video.dataset.film} animation`)
}

function play(film) {
  film.video.play().catch((error) => {
    // The browser refused to start it, so offer the button instead.
    if (error.name === 'NotAllowedError') setPaused(film, true)
  })
}

function halfVisible(entry) {
  const screen = entry.rootBounds?.height ?? Infinity
  return entry.intersectionRatio >= 0.5 || entry.intersectionRect.height >= screen * 0.5
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const film = films.get(entry.target)
    if (!entry.isIntersecting) {
      film.started = false
      film.video.pause()
      film.video.currentTime = 0
    } else if (!film.started && halfVisible(entry)) {
      film.started = true
      if (!film.paused) play(film)
    }
  }
}, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6] })

for (const video of document.querySelectorAll('video[data-film]')) {
  const film = { video, button: video.closest('.film').querySelector('.film-toggle'), started: false }
  films.set(video, film)
  setPaused(film, reduceMotion)
  film.button.addEventListener('click', () => {
    setPaused(film, !film.paused)
    if (film.paused) video.pause()
    else play(film)
  })
  observer.observe(video)
}
