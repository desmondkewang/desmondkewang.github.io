document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  navigation.classList.toggle('is-open', !expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

const visual = document.querySelector('.hero-visual');
const motionButton = document.querySelector('.motion-toggle');
if (visual && motionButton) {
  const motionLabel = motionButton.querySelector('span');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let manuallyPaused = false;
  function syncMotion() {
    visual.classList.toggle('animation-paused', manuallyPaused || reducedMotion.matches);
    motionButton.hidden = reducedMotion.matches;
    motionButton.setAttribute('aria-pressed', String(manuallyPaused));
    const label = manuallyPaused ? 'Play animation' : 'Pause animation';
    motionLabel.textContent = label;
    motionButton.setAttribute('aria-label', label);
  }
  motionButton.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    syncMotion();
  });
  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();
}

// A team category appears only after real member cards have been added.
document.querySelectorAll('[data-team-group]').forEach(group => {
  group.hidden = !group.querySelector('.member-card');
});

// Native details keeps topic navigation usable without JavaScript.
const researchDisclosure = document.querySelector('.research-disclosure');
if (researchDisclosure) {
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    researchDisclosure.open = false;
  }));
  document.addEventListener('click', event => {
    if (!researchDisclosure.contains(event.target)) researchDisclosure.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && researchDisclosure.open) {
      researchDisclosure.open = false;
      // Preserve the mobile-menu focus restoration when it also closes.
      if (menuButton.getAttribute('aria-expanded') === 'true' || !menuButton.contains(document.activeElement)) {
        researchDisclosure.querySelector('summary').focus();
      }
    }
  });
}
