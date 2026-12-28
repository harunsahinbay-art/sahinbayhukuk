// Ana sayfada makale araması: başlık, özet ve konu içinde arar
(() => {
  const kucuk = s => (s || '').toLocaleLowerCase('tr').replace(/['’]/g, ''), g = document.getElementById('bul'), y = document.getElementById('bul-sonuc');
  const parca = s => ' ' + kucuk(s).replace(/[^\p{L}\p{N}]+/gu, ' ');
  const l = window.SITE_DATA.articles.map(a => [a, parca(a.title), parca(a.category), parca(a.excerpt)]);
  // Kelime başından eşleşir; konu ve başlıkta geçen, özette geçenden önce gelir
  const puan = (x, k) => k.every(w => x.slice(1).some(t => t.includes(' ' + w))) ? k.reduce((n, w) => n + 3 * x[2].includes(' ' + w) + 2 * x[1].includes(' ' + w) + 1, 0) : 0;
  g.addEventListener('input', () => {
    const k = kucuk(g.value).split(/\s+/).filter(Boolean);
    const b = k.length ? l.map(x => [x[0], puan(x, k)]).filter(x => x[1]).sort((p, q) => q[1] - p[1]) : [];
    y.hidden = !k.length; y.replaceChildren();
    for (const [a] of b.slice(0, 4)) { const e = document.createElement('a'), s = document.createElement('span'); e.href = `makale/${a.slug}.html`; e.textContent = a.title; s.textContent = a.category; e.append(s); y.append(e); }
    if (k.length && !b.length) { const p = document.createElement('p'); p.textContent = 'Bu konuda yazı bulunamadı.'; y.append(p); }
    if (b.length > 4) { const e = document.createElement('a'); e.href = 'makaleler.html'; e.textContent = 'Bütün yazılara bak'; y.append(e); }
  });
  g.addEventListener('keydown', o => { if (o.key === 'Escape') { g.value = ''; y.hidden = true; } });
})();
