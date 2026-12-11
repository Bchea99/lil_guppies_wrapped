let youtubeApi;

function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  youtubeApi ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      script.remove();
      youtubeApi = undefined;
      reject(new Error('YouTube player could not load'));
    };
    document.head.append(script);
  });
  return youtubeApi;
}

function getYouTubeId(src) {
  try {
    const url = new URL(src);
    const host = url.hostname.replace(/^(www\.|m\.)/, '');
    const parts = url.pathname.split('/');
    const id = host === 'youtu.be' ? parts[1]
      : host === 'youtube.com' && parts[1] === 'watch' ? url.searchParams.get('v')
      : host === 'youtube.com' && ['embed', 'shorts'].includes(parts[1]) ? parts[2] : null;
    return /^[\w-]{11}$/.test(id ?? '') ? id : null;
  } catch {
    return null;
  }
}

export class AudioController {
  constructor(element, onChange) {
    this.element = element;
    this.onChange = onChange;
    this.src = '';
    this.volume = 45;
    this.muted = false;
    this.wantsPlayback = false;
    for (const event of ['play', 'playing', 'pause', 'ended', 'emptied', 'error']) {
      element.addEventListener(event, () => this.onChange());
    }
    element.addEventListener('loadedmetadata', () => {
      if (this.pendingSeek != null && !this.youtubeId) this.seek(this.pendingSeek);
    });
  }

  init({ src = '', volume = 45 }) {
    src = src.trim();
    if (src !== this.src) {
      this.player?.destroy();
      this.frame?.remove();
      this.seekableRequest?.abort();
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.seekableRequest = this.objectUrl = undefined;
      this.frame = this.player = this.ready = this.pendingSeek = undefined;
      this.src = src;
      this.youtubeId = getYouTubeId(src);
      this.element.pause();
      this.element.removeAttribute('src');
      if (src && !this.youtubeId) this.element.src = src;
      this.element.load();
      if (this.wantsPlayback) this.play();
    }
    this.setVolume(volume);
  }

  async play() {
    this.wantsPlayback = true;
    if (!this.src || this.muted) return this.onChange();
    if (this.youtubeId) {
      if (this.ready) {
        this.player.playVideo();
      } else if (!this.frame) {
        const src = this.src;
        try {
          const YT = await loadYouTube();
          if (this.src !== src || this.frame || !this.wantsPlayback || this.muted) return;
          const frame = document.createElement('div');
          frame.id = 'ytMusicFrame';
          document.body.append(frame);
          this.frame = frame;
          this.player = new YT.Player(frame, {
            width: 160,
            height: 90,
            videoId: this.youtubeId,
            playerVars: { loop: 1, playlist: this.youtubeId, origin: location.origin },
            events: {
              onReady: ({ target }) => {
                if (this.player !== target) return;
                this.ready = true;
                target.setVolume(this.volume);
                if (this.pendingSeek != null) this.seek(this.pendingSeek);
                if (this.wantsPlayback && !this.muted) target.playVideo();
                this.onChange();
              },
              onStateChange: () => this.onChange(),
              onError: () => this.onChange(),
            },
          });
        } catch {
          this.onChange();
        }
      }
    } else {
      try {
        await this.element.play();
      } catch {
        // Keep the start button available when autoplay is blocked.
      }
    }
    this.onChange();
  }

  stopPlayback() {
    if (this.ready) this.player.pauseVideo();
    this.element.pause();
    this.onChange();
  }

  pause() {
    this.wantsPlayback = false;
    this.stopPlayback();
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted) this.stopPlayback();
    else if (this.wantsPlayback) this.play();
    else this.onChange();
  }

  seek(seconds) {
    if (!this.src) return;
    const target = Math.max(0, Number(seconds) || 0);
    if (this.youtubeId && this.ready) {
      this.player.seekTo(target, true);
    } else if (!this.youtubeId && this.element.readyState >= 1) {
      const time = Math.min(target, this.element.duration || Infinity);
      const { seekable } = this.element;
      if (time > 0 && !this.objectUrl && (!seekable.length || seekable.end(seekable.length - 1) === 0)) {
        this.pendingSeek = target;
        this.enableFileSeeking();
        return;
      }
      this.element.currentTime = time;
    } else {
      this.pendingSeek = target;
      return;
    }
    this.pendingSeek = undefined;
  }

  async enableFileSeeking() {
    if (this.seekableRequest) return;
    const request = new AbortController();
    this.seekableRequest = request;
    try {
      const response = await fetch(this.src, { signal: request.signal });
      if (!response.ok) throw new Error('Soundtrack could not load');
      const blob = await response.blob();
      if (this.seekableRequest !== request || this.pendingSeek == null) return;
      this.objectUrl = URL.createObjectURL(blob);
      this.element.src = this.objectUrl;
      if (this.wantsPlayback) this.play();
    } catch {
      // A remote audio host without range requests may also disallow CORS.
      if (this.seekableRequest === request) this.pendingSeek = undefined;
    } finally {
      if (this.seekableRequest === request) this.seekableRequest = undefined;
    }
  }

  setVolume(pct) {
    this.volume = Number.isFinite(Number(pct)) ? Math.max(0, Math.min(100, Math.round(pct))) : 45;
    this.element.volume = this.volume / 100;
    if (this.ready) this.player.setVolume(this.volume);
    this.onChange();
  }

  getCurrentTime() {
    if (this.pendingSeek != null) return this.pendingSeek;
    return this.youtubeId ? (this.ready ? this.player.getCurrentTime() : 0) : this.element.currentTime;
  }

  getDuration() {
    return this.youtubeId ? (this.ready ? this.player.getDuration() : 0) : this.element.duration;
  }

  isPlaying() {
    return !this.muted && Boolean(this.src) && (this.youtubeId
      ? this.ready === true && this.player.getPlayerState() === 1
      : !this.element.paused && !this.element.ended);
  }
}
