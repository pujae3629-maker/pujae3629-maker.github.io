{
  const $ = id => document.getElementById(id);
  const smooth = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth';

  // Hero: tabs follow swipes, and move the slides when pressed
  const track = $('track'), tabs = [...$('tabs').children];
  tabs.forEach((t, i) => t.onclick = () => track.scrollTo({ left: i * track.clientWidth, behavior: smooth }));
  track.addEventListener('scroll', () => {
    const n = Math.round(track.scrollLeft / track.clientWidth);
    tabs.forEach((t, i) => i === n ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current'));
  }, { passive: true });

  // Seven lands
  const lands = $('lands'), step = () => lands.firstElementChild.offsetWidth + 20;
  const ends = () => {
    $('prev').disabled = lands.scrollLeft < 8;
    $('next').disabled = lands.scrollLeft > lands.scrollWidth - lands.clientWidth - 8;
  };
  $('prev').onclick = () => lands.scrollBy({ left: -2 * step(), behavior: smooth });
  $('next').onclick = () => lands.scrollBy({ left: 2 * step(), behavior: smooth });
  lands.addEventListener('scroll', ends, { passive: true });
  addEventListener('resize', ends);
  ends();

  // Screenshots open large; without script the link opens the image
  const view = $('view');
  for (const box of document.querySelectorAll('.shots')) box.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || !view.showModal || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    $('big').src = a.href;
    $('big').alt = a.textContent;
    view.showModal();
  });
  view.addEventListener('click', e => { if (e.target === view) view.close(); });
}
