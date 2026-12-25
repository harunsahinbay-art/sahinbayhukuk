// Form hazır metni WhatsApp'ta açar; ikinci düğme ziyaretçinin e-posta uygulamasını açar.
document.querySelectorAll('.form form').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const konu = form.dataset.konu || 'Randevu talebi';
  const metin = [...new FormData(form)].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
  const posta = e.submitter && e.submitter.value === 'posta', durum = form.querySelector('.durum');
  durum.textContent = `${posta ? 'E-posta uygulamanız' : 'WhatsApp'} açılıyor. Mesajı orada göndermeniz gerekir. Açılmazsa 0549 489 58 34 numarasından arayabilirsiniz.`;
  if (posta) location.href = `mailto:harunsahinbay@gmail.com?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(metin)}`;
  else window.open(`https://wa.me/905494895834?text=${encodeURIComponent(`Merhaba, sitenizden yazıyorum.\n${konu}\n\n${metin}`)}`, '_blank', 'noopener');
}));
