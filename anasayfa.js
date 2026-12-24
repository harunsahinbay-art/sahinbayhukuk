(() => {
  const menu = document.getElementById('menu'), dugme = document.querySelector('.ust button');
  dugme.addEventListener('click', () => dugme.setAttribute('aria-expanded', menu.classList.toggle('acik')));

  const sade = s => (s || '').replace(/[âîûÂÎÛ]/g, c => ({ 'â': 'a', 'î': 'i', 'û': 'u', 'Â': 'A', 'Î': 'İ', 'Û': 'U' }[c]));
  const aylar = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const gun = t => { const p = t.split(' '); return p.length === 3 ? p[2] * 10000 + aylar.indexOf(p[1]) * 100 + +p[0] : 0; };
  // Yeniden eskiye; aynı günkü yazılarda kaynaktaki sıra korunur.
  const yazilar = [...window.SITE_DATA.articles].sort((a, b) => gun(b.date) - gun(a.date));
  document.getElementById('kartlar').innerHTML = yazilar.slice(0, 6).map(y => `<li><a href="makale/${y.slug}.html"><span>${sade(y.category)}</span><h3>${sade(y.title)}</h3><p>${sade(y.excerpt)}</p><span>${y.date} · ${y.readTime}</span></a></li>`).join('');
})();
