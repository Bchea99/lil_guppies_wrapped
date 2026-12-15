import { AudioController } from './audio.js';
import { DeckEngine } from './engine.js?v=intro-boundary-2';
import { Lightbox } from './lightbox.js';

const byId = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const editable = params.get('edit') === 'true';
let toastTimer;
let engine;

function notify(message) {
  const toast = byId('toastMsg');
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2400);
}

async function copySummary({ meta, stats }) {
  const value = key => String(stats[key] ?? '').trim();
  const detail = (label, name, extra) => name && label + name + (extra ? ' (' + extra + ')' : '');
  const effort = [
    value('totalTrips') && value('totalTrips') + ' trips',
    value('totalHours') && value('totalHours') + ' hrs',
  ].filter(Boolean).join(' / ');
  const species = [1, 2, 3].flatMap(rank => {
    const name = value('species' + rank + 'Name');
    return name ? [rank + '. ' + name] : [];
  }).join(' | ');
  const firstCast = [value('openingTripDate'), value('openingTripLocation')].filter(Boolean).join(' @ ');
  const text = [
    '🎣 ' + meta.clubName.toUpperCase() + ' — ' + meta.year + ' WRAPPED',
    detail('🐟 Total Fish: ', value('totalFish'), effort),
    species && '🥇 Top Species: ' + species,
    detail('🪝 MVP Lure: ', value('topLureName'), value('topLureCatches') && value('topLureCatches') + ' catches'),
    detail('🏆 Biggest Catch: ', value('biggestFishStat'), value('biggestFishAngler')),
    detail('📍 #1 Home Water: ', value('location1Name')),
    detail('⭐ Angler of the Year: ', value('anglerOfYear')),
    firstCast && '📅 First Cast of ' + meta.nextYear + ': ' + firstCast,
  ].filter(Boolean).join('\n');
  try {
    await navigator.clipboard.writeText(text);
    notify('Wrapped summary copied for your club chat!');
  } catch {
    notify('Could not copy automatically.');
  }
}

async function readJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error('Could not load ' + path);
  return response.json();
}

function refreshPlaybackUI() {
  const playing = audio.isPlaying();
  byId('eqBars').classList.toggle('paused', !playing);
  const controls = byId('musicControlGroup');
  controls.classList.toggle('hidden', !audio.src);
  controls.classList.toggle('flex', Boolean(audio.src));
  byId('musicSoundWaves').classList.toggle('hidden', audio.muted);
  byId('musicMuteCross').classList.toggle('hidden', !audio.muted);
  const musicLabel = audio.muted ? 'Unmute background music' : 'Mute background music';
  byId('musicBtn').setAttribute('aria-label', musicLabel);
  byId('musicBtn').title = musicLabel;
  byId('volumeSlider').value = audio.volume;
  for (const banner of document.querySelectorAll('#unmuteBannerBtn')) {
    banner.classList.toggle('hidden', !!engine?.started && (!audio.src || playing || audio.muted));
  }
}

const audio = new AudioController(byId('bgMusic'), refreshPlaybackUI);

async function boot() {
  const versions = await readJson('./seasons/index.json');
  const selected = params.get('season') ?? versions.at(-1);
  if (!versions.includes(selected) || !/^\d{4}$/.test(selected)) throw new Error('Season not found: ' + (selected ?? ''));
  const source = await readJson('./seasons/' + selected + '.json');
  const wrapper = byId('slidesWrapper');
  engine = new DeckEngine({ wrapper, audio, editable, onPlaybackChange: refreshPlaybackUI, onCopy: copySummary });
  new Lightbox(wrapper, engine);

  const render = season => {
    engine.mount(season);
    byId('headerClubLabel').textContent = season.meta.clubName + ' • ' + season.meta.year;
    document.title = season.meta.clubName + ' ' + season.meta.year + ' Wrapped';
    audio.init(season.soundtrack);
  };
  const builder = editable ? await import('./builder.js') : null;
  if (builder) {
    builder.mountBuilder({ source, selected, render, engine, notify, audio });
    byId('openEditorBtn').hidden = false;
  } else {
    render(source);
  }

  byId('volumeSlider').addEventListener('input', event => {
    audio.setVolume(event.target.value);
    engine.season.soundtrack.volume = audio.volume;
  });
}

boot().catch(error => {
  const status = document.createElement('p');
  status.className = 'deck-load-error';
  status.setAttribute('role', 'alert');
  status.textContent = error.message;
  byId('slidesWrapper').replaceChildren(status);
});
