(() => {
  const timeline = document.getElementById('affiliations');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  if (!timeline || !('IntersectionObserver' in window)) return;

  const marker = timeline.querySelector('.career-present');
  // The timeline is newest first. Only its oldest entry is visible at the start.
  const steps = [...timeline.querySelectorAll('.degree, .branches > li')];
  const origin = steps.pop();
  steps.forEach(row => row.classList.add('timeline-step'));
  const center = element => {
    const box = element.getBoundingClientRect();
    return box.top + box.height / 2;
  };

  let revealTimer;
  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1];
    clearTimeout(revealTimer);
    // Rearm only out of view, so small scrolls never restart the animation.
    if (!entry.isIntersecting) {
      if (timeline.classList.contains('is-growing')) finish();
      timeline.classList.add('is-pending');
      return;
    }
    if (!timeline.classList.contains('is-pending')) return;
    const trigger = Math.min(entry.boundingClientRect.height * 0.84, innerHeight * 0.7);
    if (entry.intersectionRect.height >= trigger) {
      reveal();
    } else if (entry.intersectionRect.height >= Math.min(120, innerHeight * 0.25)) {
      // A jump to About can leave only the upper rows in view on narrow screens.
      revealTimer = setTimeout(reveal, 350);
    }
  }, { threshold: Array.from({ length: 18 }, (_, i) => i / 20) });

  function reveal() {
    if (timeline.matches(':focus-within')) return finish();

    // Schools sit directly on the line. Branches start one curve below their logo.
    const start = center(origin.querySelector('img'));
    const end = center(marker);
    const split = timeline.querySelector('.current-degree').getBoundingClientRect().bottom;
    const progress = y => (start - y) / (start - end);
    const times = steps.map(row => {
      const curve = row.classList.contains('degree') ? 0 : parseFloat(getComputedStyle(row, '::before').height);
      return progress(center(row.querySelector('img')) + curve);
    });

    timeline.style.setProperty('--split', progress(split));
    steps.forEach((row, i) => row.style.setProperty('--arrival', times[i]));
    timeline.classList.replace('is-pending', 'is-growing');
  }

  function finish() {
    clearTimeout(revealTimer);
    // A keyboard user can reach a link before its delayed transitions start.
    timeline.getAnimations?.({ subtree: true }).forEach(animation => animation.cancel());
    timeline.classList.remove('is-pending', 'is-growing');
    timeline.style.removeProperty('--split');
    steps.forEach(row => row.style.removeProperty('--arrival'));
  }

  function updateMotion() {
    if (motion.matches) {
      timeline.classList.add('is-pending');
      observer.observe(timeline);
    } else {
      observer.disconnect();
      finish();
    }
  }

  marker.addEventListener('transitionend', event => {
    if (event.propertyName === 'transform') finish();
  });
  timeline.addEventListener('focusin', finish);
  motion.addEventListener('change', updateMotion);
  updateMotion();
})();
