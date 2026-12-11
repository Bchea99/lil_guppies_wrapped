export class Lightbox {
  constructor(wrapper, engine) {
    const dialog = document.getElementById('photoLightbox');
    const image = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const subtitle = document.getElementById('lightboxSub');
    const closeButton = document.getElementById('closeLightboxBtn');
    let trigger;

    const close = () => {
      if (!trigger) return;
      dialog.classList.add('hidden');
      dialog.classList.remove('flex');
      image.removeAttribute('src');
      engine.setLightboxOpen(false);
      trigger.focus();
      trigger = undefined;
    };

    const activate = event => {
      const photo = event.target.closest('[data-photo-src]');
      if (!photo) return;
      event.preventDefault();
      event.stopPropagation();
      trigger = photo;
      engine.setLightboxOpen(true);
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
    document.addEventListener('keydown', event => {
      if (trigger && (event.key === 'Escape' || event.key === ' ')) {
        event.preventDefault();
        close();
      }
    });
  }
}
