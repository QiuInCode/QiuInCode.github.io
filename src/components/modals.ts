export function enableGallery() {
  const dialog = document.querySelector('dialog');
  if (dialog) {
    const shots = Array.from(document.querySelectorAll<HTMLAnchorElement>('.shot'));
    const image = dialog.querySelector('img')!;
    const caption = dialog.querySelector('figcaption')!;
    let index = 0;
    const select = (i: number) => {
      index = (i + shots.length) % shots.length;
      const shot = shots[index];
      image.src = shot.href;
      image.alt = shot.querySelector('img')!.alt;
      caption.textContent = `${index + 1} / ${shots.length} · ${shot.nextElementSibling!.textContent}`;
    };
    shots.forEach((a, i) => {
      a.onclick = (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        select(i);
        dialog.showModal();
      };
    });
    dialog.querySelector<HTMLButtonElement>('[data-prev]')!.onclick = () => select(index - 1);
    dialog.querySelector<HTMLButtonElement>('[data-next]')!.onclick = () => select(index + 1);
    dialog.querySelector<HTMLButtonElement>('[data-close]')!.onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.onkeydown = (e) => {
      if (e.key === 'ArrowLeft') select(index - 1);
      if (e.key === 'ArrowRight') select(index + 1);
    };
    let x = 0;
    image.ontouchstart = (e) => {
      x = e.touches[0].clientX;
    };
    image.ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - x;
      if (Math.abs(dx) > 55) select(index + (dx < 0 ? 1 : -1));
    };
  }
}
