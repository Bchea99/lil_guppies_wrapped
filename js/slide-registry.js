import { TEMPLATES } from './slide-templates.js';

const ACT_STARTS = [0, 33, 67, 100];
const openings = new WeakMap();
const counters = new WeakMap();

function hasValue(value) {
  return String(value ?? '').trim() !== '';
}

function formatTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

function tickOpening(element, progress, data) {
  const state = openings.get(element);
  const pct = Math.min(100, Math.max(0, progress));
  const active = pct < ACT_STARTS[1] ? 0 : pct < ACT_STARTS[2] ? 1 : 2;

  state.bars.forEach((bar, index) => {
    const start = ACT_STARTS[index];
    const length = ACT_STARTS[index + 1] - start;
    bar.style.width = Math.min(100, Math.max(0, (pct - start) / length * 100)) + '%';
  });
  const duration = data.durationMs / 1000;
  state.timer.textContent = formatTime(Math.floor(pct / 100 * duration)) + ' / ' + formatTime(Math.floor(duration));

  if (state.active !== active) {
    state.active = active;
    state.acts.forEach((act, index) => {
      act.classList.toggle('stage-active', index === active);
      act.classList.toggle('stage-exit', index < active);
      act.inert = index !== active;
    });
    element.style.background = data.acts[active].bg || data.background;
  }
}

function animateFishCounter(element, data, season) {
  const counter = element.querySelector('#fishCounter');
  const value = String(season.stats[data.hero.stat] ?? '0');
  const target = parseInt(value.replace(/\D/g, ''), 10);
  if (!(target > 0)) {
    counter.textContent = value;
    return;
  }
  const start = performance.now();
  const tick = now => {
    const progress = Math.min((now - start) / 900, 1);
    counter.textContent = progress === 1 ? value : Math.round(target * (1 - (1 - progress) ** 3)).toLocaleString();
    if (progress < 1) counters.set(element, requestAnimationFrame(tick));
  };
  tick(start);
}

const LIFECYCLES = {
  'opening-acts': {
    onEnter(element, data) {
      openings.set(element, {
        acts: [...element.querySelectorAll('[data-act]')],
        bars: ACT_STARTS.slice(0, -1).map((_, index) => element.querySelector('#actBar' + index)),
        timer: element.querySelector('#actFlowTimer'),
      });
      tickOpening(element, 0, data);
    },
    onTick: tickOpening,
    onTap(element, direction) {
      const active = openings.get(element).active;
      return ACT_STARTS[active + direction] < 100 ? ACT_STARTS[active + direction] : undefined;
    },
  },
  'big-totals': {
    onEnter: animateFishCounter,
    onExit(element) {
      cancelAnimationFrame(counters.get(element));
      counters.delete(element);
    },
  },
};

function assignPhotos(element, data, season, fields) {
  for (const trigger of element.querySelectorAll('[data-photo-slot]')) {
    const key = trigger.dataset.photoSlot;
    const photo = data.photos?.[key];
    const src = photo?.src?.trim();
    const image = trigger.querySelector('[data-photo-img]');
    if (src) {
      image.src = src;
      trigger.dataset.photoSrc = src;
      trigger.dataset.photoTitle = fields[trigger.dataset.photoTitleBind] || 'Club Catch Highlight';
      const angler = fields[trigger.dataset.photoSubBind];
      trigger.dataset.photoCaption = hasValue(angler)
        ? 'Caught by ' + angler
        : photo.caption?.replaceAll('{year}', season.meta.year) || season.meta.clubName + ' • ' + season.meta.year + ' Wrapped';
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('aria-label', 'Expand photo: ' + trigger.dataset.photoTitle);
      trigger.tabIndex = 0;
    }
    image.classList.toggle('hidden', !src);
    trigger.querySelector('[data-photo-badge]')?.classList.toggle('hidden', !src);
    if (key === 'photoClub' || key === 'photoLunker' || key.startsWith('photoExtra')) trigger.classList.toggle('hidden', !src);
  }
  for (const fallback of element.querySelectorAll('[data-photo-fallback]')) {
    fallback.classList.toggle('hidden', Boolean(data.photos?.[fallback.dataset.photoFallback]?.src?.trim()));
  }
  const gallery = element.querySelector('#extraGalleryStrip');
  gallery?.classList.toggle('hidden', !gallery.querySelector('[data-photo-src]'));
}

export const SLIDE_REGISTRY = Object.fromEntries(Object.entries(TEMPLATES).map(([type, template]) => [
  type,
  {
    ...LIFECYCLES[type],
    render(data, meta, stats, editable) {
      const fragment = document.createElement('template');
      fragment.innerHTML = template(data);
      const element = fragment.content.firstElementChild;
      element.dataset.slideId = data.id;
      element.dataset.slideType = type;
      element.style.background = data.background;
      element.inert = true;
      const fields = { ...stats, ...meta };
      for (const bound of element.querySelectorAll('[data-bind]')) {
        bound.textContent = fields[bound.dataset.bind] ?? '';
        if (!hasValue(bound.textContent)) bound.classList.add('hidden');
      }
      for (const conditional of element.querySelectorAll('[data-requires], [data-requires-any]')) {
        const { requires, requiresAny } = conditional.dataset;
        const present = key => hasValue(fields[key]);
        const show = requires ? requires.split(' ').every(present) : requiresAny.split(' ').some(present);
        if (!show) conditional.classList.add('hidden');
      }
      assignPhotos(element, data, { meta }, fields);
      if (!editable) element.querySelector('#outroCustomizeBtn')?.remove();
      return element;
    },
  },
]));
