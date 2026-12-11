let finishDive;

function underwaterDive(leaving, entering, overlay) {
  finishDive?.();
  overlay.replaceChildren();
  for (let index = 0; index < 24; index++) {
    const bubble = document.createElement('div');
    const size = 6 + Math.random() * 18;
    bubble.className = 'dive-bubble';
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = (4 + Math.random() * 92) + '%';
    bubble.style.bottom = (-15 + Math.random() * 25) + '%';
    bubble.style.animationDuration = (0.65 + Math.random() * 0.55) + 's';
    bubble.style.animationDelay = Math.random() * 0.25 + 's';
    overlay.append(bubble);
  }

  void overlay.offsetWidth;
  overlay.classList.add('active');
  leaving.classList.add('diving-surface-up');
  entering.classList.add('diving-submerge-in');

  const timer = setTimeout(() => finishDive(), 1150);
  finishDive = () => {
    clearTimeout(timer);
    overlay.classList.remove('active');
    leaving.classList.remove('diving-surface-up');
    entering.classList.remove('diving-submerge-in');
    finishDive = undefined;
  };
}

export const TRANSITIONS = { 'underwater-dive': underwaterDive };
