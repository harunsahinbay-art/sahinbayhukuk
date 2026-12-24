// Ziyaretçinin e-posta uygulaması hazır metinle açılır (eski sitedeki yöntem).
document.querySelectorAll('.form form').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const metin = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  form.querySelector('.durum').textContent = 'E-posta uygulamanız açılıyor. Açılmazsa 0549 489 58 34 numarasından ulaşabilirsiniz.';
  location.href = `mailto:harunsahinbay@gmail.com?subject=${encodeURIComponent(form.dataset.konu || 'Randevu talebi')}&body=${encodeURIComponent(metin)}`;
}));
