(() => {
  const art = document.querySelector('article.prose');
  if (!art) return;
  const bar = document.createElement('div');
  bar.className = 'okuma-cubugu';
  document.body.append(bar);
  let heads = [...art.querySelectorAll('h2')];
  if (heads.length < 3) heads = [...art.querySelectorAll('h2, h3')];
  let nav = null;
  if (heads.length >= 3) {
  nav = document.createElement('details');
  nav.className = 'icindekiler';
  nav.open = window.matchMedia('(min-width: 1001px)').matches;
  nav.innerHTML = '<summary>İçindekiler</summary><ol></ol>';
  heads.forEach((h, i) => {
    h.id = h.id || 'bolum-' + (i + 1);
    const li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + h.id; a.textContent = h.textContent; li.append(a); nav.lastElementChild.append(li);
  });
  const wrap = document.createElement('div');
  wrap.className = 'okuma-duzeni';
  const main = document.createElement('div');
  art.parentNode.insertBefore(wrap, art);
  while (wrap.nextSibling) main.append(wrap.nextSibling);
  wrap.append(nav, main);
  }
  const links = nav ? [...nav.querySelectorAll('a')] : [];
  const update = () => {
    const r = art.getBoundingClientRect();
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, -r.top / (r.height - innerHeight || 1))) + ')';
    let now = 0;
    heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 160) now = i; });
    links.forEach((a, i) => a.classList.toggle('aktif', i === now));
  };
  addEventListener('scroll', update, { passive: true });
  update();
})();
