export class Lightbox {
  constructor(wrapper, engine) {
    const dialog = document.getElementById('photoLightbox');
    const image = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const subtitle = document.getElementById('lightboxSub');
    const closeButton = document.getElementById('closeLightboxBtn');
    let trigger;
    let wasPaused;

    const close = () => {
      if (!trigger) return;
      dialog.classList.add('hidden');
      dialog.classList.remove('flex');
      image.removeAttribute('src');
      trigger.focus();
      trigger = undefined;
      if (!wasPaused) engine.setPaused(false);
    };

    const activate = event => {
      const photo = event.target.closest('[data-photo-src]');
      if (!photo) return;
      event.preventDefault();
      event.stopPropagation();
      trigger = photo;
      wasPaused = engine.paused;
      engine.setPaused(true);
      image.src = photo.dataset.photoSrc;
      image.alt = title.textContent = photo.dataset.photoTitle;
      subtitle.textContent = photo.dataset.photoCaption;
      dialog.classList.remove('hidden');
      dialog.classList.add('flex');
      closeButton.focus();
    };

    wrapper.addEventListener('click', activate);
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') activate(event);
    });
    closeButton.addEventListener('click', close);
    dialog.addEventListener('click', event => {
      if (event.target === dialog) close();
    });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    });
  }
}
