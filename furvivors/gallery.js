const viewer = document.querySelector('.screenshots dialog');
if (viewer && viewer.showModal) {
  const shots = [...document.querySelectorAll('.shots a')];
  const original = viewer.querySelector('.original');
  const picture = original.querySelector('img');
  const status = viewer.querySelector('[aria-live]');
  let current = 0;

  function show(index) {
    current = (index + shots.length) % shots.length;
    const shot = shots[current];
    picture.alt = shot.querySelector('img').alt;
    picture.src = original.href = shot.href;
    status.textContent = (current + 1) + ' / ' + shots.length;
  }

  shots.forEach((shot, index) => {
    shot.setAttribute('aria-haspopup', 'dialog');
    shot.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.querySelector('.arena video').pause();
      show(index);
      viewer.showModal();
    });
  });
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  viewer.querySelector('[data-prev]').onclick = () => show(current - 1);
  viewer.querySelector('[data-next]').onclick = () => show(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
}
