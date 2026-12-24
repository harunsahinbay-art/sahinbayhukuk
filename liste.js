// Makale listesi: konu düğmeleri ve arama
const kucuk = s => s.toLocaleLowerCase('tr').replace(/['’]/g, ''), ara = document.getElementById('ara');
const satirlar = [...document.querySelectorAll('#liste li')].map(li => [li, kucuk(li.textContent)]);
const dugmeler = [...document.querySelectorAll('.suz button')];
let konu = '0';
const suz = () => {
  const k = kucuk(ara.value).split(/\s+/).filter(Boolean);
  let n = 0;
  for (const [li, t] of satirlar) { li.hidden = !((konu === '0' || li.dataset.g === konu) && k.every(w => t.includes(w))); n += !li.hidden; }
  document.getElementById('yok').hidden = n > 0;
};
dugmeler.forEach(d => d.addEventListener('click', () => { konu = d.dataset.g; dugmeler.forEach(x => x.setAttribute('aria-pressed', x === d)); suz(); }));
ara.addEventListener('input', suz);
// Ana sayfadaki konu bağlantıları: makaleler.html#konu-3
const ac = () => { const m = location.hash.match(/^#konu-(\d)$/), d = m && dugmeler.find(x => x.dataset.g === m[1]); if (d) d.click(); };
addEventListener('hashchange', ac); ac();
