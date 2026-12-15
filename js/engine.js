import { SLIDE_REGISTRY } from './slide-registry.js?v=intro-fade-3';
import { TRANSITIONS } from './transitions.js?v=intro-boundary-2';

const PLAY_ICON = '<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
const PAUSE_ICON = '<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';

export class DeckEngine {
  constructor({ wrapper, audio, editable, onPlaybackChange, onCopy }) {
    Object.assign(this, { wrapper, audio, editable, onPlaybackChange, onCopy });
    this.paused = true;
    this.lightboxOpen = false;
    this.started = false;
    this.progress = 0;

    const frame = document.getElementById('storyFrame');
    const controls = 'header, button, a, input, label, .interactive-el, [data-photo-src]';
    let touch;
    frame.addEventListener('touchstart', event => {
      touch = event.target.closest(controls) ? undefined : event.changedTouches[0];
    }, { passive: true });
    frame.addEventListener('touchend', event => {
      if (!touch) return;
      const end = event.changedTouches[0];
      const dx = end.screenX - touch.screenX;
      const dy = end.screenY - touch.screenY;
      touch = undefined;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (!this.started) this.start();
        this.step(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    frame.addEventListener('click', event => {
      const button = event.target.closest('button');
      switch (button?.id) {
        case 'pauseBtn':
          if (!this.started) this.start();
          else this.setPaused(!this.paused);
          return;
        case 'unmuteBannerBtn':
          this.audio.setMuted(false);
          this.start();
          return;
        case 'musicBtn':
          if (!this.audio.muted) this.audio.setMuted(true);
          else {
            this.audio.setMuted(false);
            this.start();
          }
          return;
        case 'replayBtn':
          this.goToSlide(0, { seek: false });
          this.audio.seek(0);
          this.start();
          return;
        case 'copyStatsBtn':
          this.onCopy(this.season);
          return;
      }
      if (event.target.closest(controls)) return;
      if (!this.started || this.paused) {
        this.start();
        return;
      }
      const rect = frame.getBoundingClientRect();
      const direction = event.clientX - rect.left < rect.width / 3 ? -1 : 1;
      const actProgress = this.active.hooks.onTap?.(this.active.element, direction);
      if (actProgress === undefined) this.step(direction);
      else {
        if (this.active.data.syncToAudio) this.audio.seek(actProgress / 100 * this.active.data.durationMs / 1000);
        this.updateProgress(actProgress);
      }
    });

    document.addEventListener('keydown', event => {
      if (this.lightboxOpen || event.defaultPrevented || event.target.closest('input, textarea, select, [role="dialog"]')) return;
      if (event.key === ' ' && event.target.closest('button, [role="button"]')) return;
      if (!['ArrowLeft', 'ArrowRight', ' '].includes(event.key)) return;
      event.preventDefault();
      if (!this.started) this.start();
      this.step(event.key === 'ArrowLeft' ? -1 : 1);
    });

    requestAnimationFrame(this.tick);
  }

  mount(season) {
    const previousId = this.active?.data.id;
    const previousProgress = this.progress;
    const slides = season.slides.map(slide => {
      const data = { ...slide, durationMs: slide.durationMs ?? season.meta.defaultSlideDurationMs };
      const hooks = Object.hasOwn(SLIDE_REGISTRY, data.type) ? SLIDE_REGISTRY[data.type] : null;
      if (!hooks) throw new Error('Unknown slide type: ' + data.type);
      return { data, hooks, element: hooks.render(data, season.meta, season.stats, this.editable) };
    });
    if (!slides.length) throw new Error('This season has no slides.');

    this.active?.hooks.onExit?.(this.active.element);
    this.active = undefined;
    this.season = season;
    this.slides = slides;
    this.wrapper.replaceChildren(...slides.map(slide => slide.element));
    const container = document.getElementById('progressContainer');
    container.style.gridTemplateColumns = 'repeat(' + slides.length + ', minmax(0, 1fr))';
    this.fills = [];
    this.tracks = slides.map(({ data }, index) => {
      const track = document.createElement('button');
      track.type = 'button';
      track.setAttribute('aria-label', 'Go to ' + data.id.replaceAll('-', ' '));
      track.className = 'h-1 rounded-full bg-white/30 overflow-hidden cursor-pointer';
      const fill = document.createElement('span');
      fill.className = 'block h-full bg-white rounded-full transition-none';
      track.append(fill);
      this.fills.push(fill);
      track.addEventListener('click', () => {
        if (!this.started) this.start();
        this.goToSlide(index);
      });
      return track;
    });
    container.replaceChildren(...this.tracks);

    const index = slides.findIndex(({ data }) => data.id === previousId);
    this.goToSlide(Math.max(0, index), { seek: false });
    if (index >= 0) this.updateProgress(previousProgress);
  }

  start() {
    this.started = true;
    this.setPaused(false);
  }

  setPaused(paused) {
    this.paused = paused;
    document.getElementById('pauseIcon').innerHTML = paused ? PLAY_ICON : PAUSE_ICON;
    if (paused) this.audio.pause();
    else this.audio.play();
    this.onPlaybackChange();
  }

  setLightboxOpen(open) {
    this.lightboxOpen = open;
    document.getElementById('storyFrame').inert = open;
  }

  goToSlide(index, { natural = false, seek = true } = {}) {
    const previous = this.active;
    const next = this.slides[index];
    if (!next) return;
    previous?.hooks.onExit?.(previous.element);
    previous?.element.classList.remove('active');
    if (previous) previous.element.inert = true;
    this.index = index;
    this.active = next;
    next.element.classList.add('active');
    next.element.inert = false;
    if (seek && next.data.syncToAudio) this.audio.seek(0);
    if (seek && next.data.seekAudioOnJump != null &&
        (!natural || !this.audio.isPlaying() || Math.abs(this.audio.getCurrentTime() - next.data.seekAudioOnJump) > 1.2)) {
      this.audio.seek(next.data.seekAudioOnJump);
    }

    const theme = next.data.theme || '#1DB954';
    const backdrop = document.getElementById('ambientBackdrop');
    backdrop.style.setProperty('--slide-theme', theme);
    const transitionOut = previous?.data.transitionOut ?? 'underwater-dive';
    if (previous && previous !== next && Object.hasOwn(TRANSITIONS, transitionOut)) {
      const types = [previous.data.type, next.data.type];
      const showFish = !(types.includes('opening-acts') && types.includes('title-drop'));
      TRANSITIONS[transitionOut](previous.element, next.element, document.getElementById('diveTransitionOverlay'), { showFish, showBubbles: showFish });
    }
    this.tracks.forEach((track, i) => track.setAttribute('aria-current', i === index ? 'step' : 'false'));
    next.hooks.onEnter?.(next.element, next.data, this.season);
    this.updateProgress(0);
    this.onPlaybackChange();
  }

  updateProgress(progress) {
    this.progress = Math.max(0, Math.min(100, progress));
    this.active.hooks.onTick?.(this.active.element, this.progress, this.active.data);
    this.fills.forEach((fill, index) => {
      fill.style.width = (index < this.index ? 100 : index === this.index ? this.progress : 0) + '%';
    });
    const overall = (this.index + this.progress / 100) / this.slides.length;
    document.getElementById('tacomaProgressMover').style.left = (5 + overall * 90) + '%';
  }

  step(direction, natural = false) {
    const index = this.index + direction;
    if (index >= this.slides.length) {
      this.updateProgress(100);
      this.setPaused(true);
    } else if (index < 0) {
      if (this.active.data.syncToAudio) this.audio.seek(0);
      this.updateProgress(0);
    } else {
      this.goToSlide(index, { natural });
    }
  }

  tick = timestamp => {
    const delta = timestamp - (this.lastTimestamp ?? timestamp);
    this.lastTimestamp = timestamp;
    if (!this.paused && !this.lightboxOpen && this.active) {
      const { syncToAudio, durationMs } = this.active.data;
      const canSync = syncToAudio && this.audio.isPlaying() && this.audio.getDuration() * 1000 > durationMs;
      const progress = canSync
        ? this.audio.getCurrentTime() * 100000 / durationMs
        : this.progress + delta * 100 / durationMs;
      if (progress >= 100) this.step(1, true);
      else this.updateProgress(progress);
    }
    requestAnimationFrame(this.tick);
  };
}
