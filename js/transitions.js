let finishDive;

function underwaterDive(leaving, entering, overlay, { showFish = true, showBubbles = true } = {}) {
  finishDive?.();
  overlay.replaceChildren();
  if (showFish) {
    const fish = document.createElement('div');
    fish.className = 'dive-fish';
    fish.setAttribute('aria-hidden', 'true');
    fish.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 280" fill="none">
  <path d="M565 140C530 73 421 42 302 65L248 26L258 77C215 88 185 104 160 120L35 45L62 140L35 235L160 160C205 193 263 211 330 211L303 250L382 207C466 196 528 179 565 140Z" fill="#075463" stroke="#67e8f9" stroke-width="4" stroke-linejoin="round"/>
  <path d="M165 137C270 91 411 84 523 130" stroke="#5eead4" stroke-opacity="0.5" stroke-width="7" stroke-linecap="round"/>
  <path class="dive-fish-fin" d="M345 140L272 183L326 126Z" fill="#0e8490" stroke="#67e8f9" stroke-width="3" stroke-linejoin="round"/>
  <path d="M463 101Q440 140 465 180" stroke="#67e8f9" stroke-opacity="0.65" stroke-width="4" stroke-linecap="round"/>
  <circle cx="501" cy="118" r="10" fill="#ecfeff"/>
  <circle cx="504" cy="118" r="5" fill="#083344"/>
  <path d="M541 150L557 146" stroke="#083344" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
    const school = document.createElement('div');
    school.className = 'dive-school';
    school.classList.toggle('reverse', Math.random() < 0.5);
    school.setAttribute('aria-hidden', 'true');
    // Vary the school on each crossing while keeping one shared swim direction.
    const formation = Array.from({ length: 60 }, () => [
      6 + Math.random() * 88,
      7 + Math.random() * 8,
      Math.random() * 0.2,
    ]);
    for (const [top, width, delay] of formation) {
      const member = fish.cloneNode(true);
      member.style.top = top + '%';
      member.style.width = width + '%';
      member.style.animationDelay = delay + 's';
      school.append(member);
    }
    overlay.append(school);
  }
  if (showBubbles) {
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
  }

  void overlay.offsetWidth;
  overlay.classList.add('active');
  leaving.classList.add('diving-surface-up');
  entering.classList.add('diving-submerge-in');

  const timer = setTimeout(() => finishDive(), 1150);
  finishDive = () => {
    clearTimeout(timer);
    overlay.classList.remove('active');
    overlay.replaceChildren();
    leaving.classList.remove('diving-surface-up');
    entering.classList.remove('diving-submerge-in');
    finishDive = undefined;
  };
}

export const TRANSITIONS = { 'underwater-dive': underwaterDive };
