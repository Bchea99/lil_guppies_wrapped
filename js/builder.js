const MARKUP = '<h2 class="font-display">Customize Club Wrapped</h2>' +
  '<p>Changes preview live and are saved as a draft in this browser. For media, enter an HTTPS URL or a path to a file in assets/.</p>' +
  '<form id="editorFields"></form>' +
  '<div class="builder-actions"><button type="button" data-action="reset">Reset draft</button>' +
  '<button type="button" data-action="download">Download Season JSON</button>' +
  '<button type="button" data-action="done">Done</button></div>';

const labels = {
  src: 'Asset URL or path',
  bg: 'Background',
  comparison: 'Hours comparison',
};

function labelFor(key) {
  const label = labels[key] || key.replace(/([a-z])([A-Z\d])/g, '$1 $2');
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function addFields(container, object, label = '') {
  const parent = label ? document.createElement('fieldset') : container;
  if (label) {
    const legend = document.createElement('legend');
    legend.textContent = label;
    parent.append(legend);
    container.append(parent);
  }

  for (const [key, value] of Object.entries(object)) {
    if (['id', 'type', 'stat', 'transitionOut'].includes(key)) continue;
    const heading = Array.isArray(object) ? value.id || (label === 'Acts' ? 'Act ' : 'Item ') + (Number(key) + 1) : labelFor(key);
    if (value && typeof value === 'object') {
      addFields(parent, value, heading);
      continue;
    }

    const row = document.createElement('label');
    const input = document.createElement('input');
    row.append(heading, input);
    if (typeof value === 'boolean') {
      input.type = 'checkbox';
      input.checked = value;
    } else if (typeof value === 'number') {
      input.type = 'number';
      input.value = value;
      input.min = key.includes('Duration') || key === 'durationMs' ? 1 : 0;
      if (key === 'volume') input.max = 100;
    } else {
      input.value = value ?? '';
    }
    input.addEventListener('input', () => {
      if (key === 'src') {
        const valid = !input.value.trim() || /^(?:https:\/\/|(?:\.\/)?assets\/)/i.test(input.value.trim());
        input.setCustomValidity(valid ? '' : 'Use an HTTPS URL or a path inside assets/.');
        if (!valid) return;
      }
      if (!input.validity.valid || (input.type === 'number' && !input.value)) return;
      object[key] = input.type === 'checkbox' ? input.checked : input.type === 'number' ? input.valueAsNumber : input.value;
      parent.dispatchEvent(new Event('draftchange', { bubbles: true }));
    });
    parent.append(row);
  }
}

export function mountBuilder({ source, selected, render, engine, notify, audio }) {
  const storageKey = 'wrapped-season-draft:' + selected;
  let draft = structuredClone(source);
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const candidate = JSON.parse(saved);
      render(candidate);
      draft = candidate;
    } else {
      render(draft);
    }
  } catch {
    render(draft);
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'builder';
  dialog.setAttribute('aria-label', 'Customize Club Wrapped');
  dialog.innerHTML = MARKUP;
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  const refresh = () => {
    form.replaceChildren();
    addFields(form, draft);
  };
  const save = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(draft));
    } catch {
      notify('Draft could not be saved here. Download Season JSON to keep it.');
    }
  };

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('draftchange', () => {
    render(draft);
    save();
  });
  document.getElementById('volumeSlider').addEventListener('change', () => {
    draft.soundtrack.volume = audio.volume;
    save();
  });
  const open = () => {
    engine.setPaused(true);
    refresh();
    dialog.showModal();
  };
  document.getElementById('openEditorBtn').addEventListener('click', open);
  engine.wrapper.addEventListener('click', event => {
    if (event.target.closest('#outroCustomizeBtn')) open();
  });
  dialog.addEventListener('click', event => {
    switch (event.target.closest('[data-action]')?.dataset.action) {
      case 'reset':
        draft = structuredClone(source);
        render(draft);
        refresh();
        try {
          localStorage.removeItem(storageKey);
        } catch {
          notify('Draft could not be cleared from this browser.');
        }
        break;
      case 'download': {
        const url = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2) + '\n'], { type: 'application/json' }));
        const download = document.createElement('a');
        download.href = url;
        download.download = selected + '.json';
        download.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        break;
      }
      case 'done':
        dialog.close();
        engine.start();
        break;
    }
  });
}
