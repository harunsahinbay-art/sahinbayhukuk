(() => {
  const menu = document.getElementById('menu'), dugme = document.querySelector('.ust button');
  dugme.addEventListener('click', () => dugme.setAttribute('aria-expanded', menu.classList.toggle('acik')));

  const sade = s => (s || '').replace(/[âîûÂÎÛ]/g, c => ({ 'â': 'a', 'î': 'i', 'û': 'u', 'Â': 'A', 'Î': 'İ', 'Û': 'U' }[c]));
  const kucuk = s => sade(s).toLocaleLowerCase('tr');
  const aylar = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const gun = t => { const p = t.split(' '); return p.length === 3 ? p[2] * 10000 + aylar.indexOf(p[1]) * 100 + +p[0] : 0; };
  // Yeniden eskiye; aynı günkü yazılarda kaynaktaki sıra korunur.
  const yazilar = [...window.SITE_DATA.articles].sort((a, b) => gun(b.date) - gun(a.date));
  const liste = document.getElementById('yazi-liste'), ara = document.getElementById('ara');
  const ciz = () => {
    const k = kucuk(ara ? ara.value : '').split(/\s+/).filter(Boolean);
    const s = k.length ? yazilar.filter(y => k.every(w => kucuk(y.title + ' ' + y.excerpt + ' ' + y.category).includes(w))) : yazilar.slice(0, +liste.dataset.adet || 8);
    liste.innerHTML = s.map(y => `<li><a href="makale/${y.slug}.html"><span>${sade(y.category)}</span><b>${sade(y.title)}</b><span>${gun(y.date) ? y.date : ''}</span></a></li>`).join('')
      || '<li style="padding:20px 0">Bu kelimeyle yazı bulunamadı. Başka bir kelime deneyin.</li>';
  };
  if (ara) ara.addEventListener('input', ciz);
  ciz();
})();
