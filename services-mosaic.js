(() => {
  const dialog = document.querySelector('.services-lightbox');
  if (!dialog) return;
  const largeImage = dialog.querySelector('figure img');
  const caption = dialog.querySelector('figcaption');
  const closeButton = dialog.querySelector('.services-lightbox-close');

  document.querySelectorAll('.services-mosaic-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const label = tile.dataset.caption || '';
      largeImage.src = tile.dataset.full;
      largeImage.alt = label;
      caption.textContent = label;
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
