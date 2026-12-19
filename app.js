(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Sticky header
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // DYNAMIC Interactive Practice Areas Explorer (Home)
  const practiceList = document.getElementById('practice-list');
  const practicePanel = document.getElementById('practice-panel');
  if (practiceList && practicePanel) {
    let activeIdx = 0;
    function renderPanel(idx) {
      const s = data.services[idx];
      practicePanel.innerHTML = `
        <div>
          <span class="kicker">0${idx + 1} · Çalışma Alanı</span>
          <h3>${s.name}</h3>
          <p>${s.intro}</p>
          <ul>${s.items.map(it => `<li>${it}</li>`).join('')}</ul>
        </div>
        <div>
          <a class="btn btn-primary" href="calisma-alani/${s.slug}">Alanı İncele →</a>
        </div>
      `;
    }
    practiceList.innerHTML = data.services.map((s, idx) => `
      <button type="button" class="practice-row${idx === 0 ? ' active' : ''}" data-idx="${idx}">
        <span class="practice-row__left">
          <span class="practice-row__num">0${idx + 1}</span>
          <span class="practice-row__name">${s.name}</span>
        </span>
        <span class="practice-row__arrow">→</span>
      </button>
    `).join('');
    practiceList.querySelectorAll('.practice-row').forEach(btn => {
      const select = () => {
        const idx = Number(btn.dataset.idx);
        if (idx === activeIdx) return;
        activeIdx = idx;
        practiceList.querySelectorAll('.practice-row').forEach((b, i) => b.classList.toggle('active', i === idx));
        renderPanel(idx);
      };
      btn.addEventListener('click', select);
      btn.addEventListener('mouseenter', select);
    });
    renderPanel(0);
  }

  // Asymmetric Magazine Articles Layout (Home)
  const magRoot = document.getElementById('mag-articles');
  if (magRoot) {
    const lead = data.articles[0];
    const rest = data.articles.slice(1, 4);
    magRoot.innerHTML = `
      <article class="mag-lead">
        <div>
          <div class="article-meta" style="color:var(--silver);">
            <span style="color:var(--cream);">${lead.category}</span>
            <span>· ${lead.date}</span>
            <span>· ${lead.readTime}</span>
          </div>
          <h3>${lead.title}</h3>
          <p>${lead.excerpt}</p>
        </div>
        <div style="margin-top:28px;">
          <a class="btn btn-light" href="makale/${lead.slug}">Yazıyı Oku →</a>
        </div>
      </article>
      <div class="mag-list">
        ${rest.map(a => `
          <a class="mag-item" href="makale/${a.slug}">
            <div class="article-meta">
              <span class="article-cat">${a.category}</span>
              <span>· ${a.date}</span>
              <span>· ${a.readTime}</span>
            </div>
            <h4>${a.title}</h4>
            <p>${a.excerpt}</p>
          </a>
        `).join('')}
      </div>
    `;
  }

  // FAQ Accordion
  const faqRoot = document.getElementById('faq-list');
  if (faqRoot) {
    faqRoot.innerHTML = data.faqs.map((item, idx) => `
      <div class="faq-item${idx === 0 ? ' open' : ''}">
        <button class="faq-q" type="button">${item.q}</button>
        <div class="faq-a"><p>${item.a}</p></div>
      </div>
    `).join('');
    faqRoot.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
    });
  }

  // Detailed Services list on calisma-alanlari.html
  const servicesDetailRoot = document.getElementById('services-detail-list');
  if (servicesDetailRoot) {
    servicesDetailRoot.innerHTML = data.services.map((s, idx) => `
      <article class="card">
        <span class="kicker">0${idx + 1} · Çalışma Alanı</span>
        <h3>${s.name}</h3>
        <p style="margin:6px 0 12px;">${s.intro}</p>
        <ul style="margin:0 0 12px; padding-left:18px; color:var(--ink); font-size:0.94rem;">
          ${s.items.map(it => `<li style="margin-bottom:6px;">${it}</li>`).join('')}
        </ul>
        <a class="card-link" href="calisma-alani/${s.slug}">Sayfaya Git</a>
      </article>
    `).join('');
  }

  // Insights page with category filter
  const insightsRoot = document.getElementById('all-articles');
  const featuredRoot = document.getElementById('featured-article');
  const filterBar = document.getElementById('article-filters');
  if (featuredRoot) {
    const feat = data.articles.find(a => a.featured) || data.articles[0];
    featuredRoot.innerHTML = `
      <div class="featured-article">
        <span class="kicker kicker--light">Öne Çıkan Yazı · ${feat.category}</span>
        <h2>${feat.title}</h2>
        <p>${feat.excerpt}</p>
        <div class="btn-group">
          <a class="btn btn-light" href="makale/${feat.slug}">Yazıyı Oku →</a>
        </div>
      </div>
    `;
  }
  if (insightsRoot && filterBar) {
    const groups = [
      ['Tümü', null],
      ['İş Hukuku', ['İş Hukuku']],
      ['İcra, Borçlar ve Sözleşmeler', ['İcra ve İflas Hukuku', 'Borçlar Hukuku', 'Sözleşmeler', 'Tüketici Hukuku']],
      ['Gayrimenkul, Kira ve İnşaat', ['Gayrimenkul ve Eşya', 'İnşaat ve Gayrimenkul', 'Kira Hukuku']],
      ['Aile ve Miras', ['Aile Hukuku', 'Miras Hukuku']],
      ['Ceza ve Yargılama', ['Ceza Hukuku', 'Yargılama']],
      ['Medya, KVKK ve Sağlık', ['Medya ve KVKK', 'Sağlık Hukuku']]
    ];
    const rest = data.articles.filter(a => !groups.some(g => g[1] && g[1].includes(a.category))).map(a => a.category);
    if (rest.length) groups.push(['Diğer', [...new Set(rest)]]);
    const inGroup = (a, g) => !g[1] || g[1].includes(a.category);
    const fold = s => (s || '').toLocaleLowerCase('tr');
    let active = groups[0];
    const search = document.createElement('input');
    search.type = 'search';
    search.className = 'makale-ara';
    search.placeholder = 'Makalelerde ara (ör. kıdem, miras, itiraz)';
    search.setAttribute('aria-label', 'Makalelerde ara');
    filterBar.before(search);
    filterBar.className = 'konu-kutulari';
    function renderArticles() {
      const words = fold(search.value).split(/\s+/).filter(Boolean);
      const list = data.articles.filter(a => inGroup(a, active) &&
        words.every(w => fold(a.title + ' ' + a.excerpt + ' ' + a.category).includes(w)));
      if (featuredRoot) featuredRoot.hidden = words.length > 0 || active !== groups[0];
      insightsRoot.innerHTML = list.length ? list.map(a => `
        <article class="card">
          <div class="article-meta">
            <span class="article-cat">${a.category}</span>
            <span>· ${a.readTime}</span>
            <span>· ${a.date}</span>
          </div>
          <h4>${a.title}</h4>
          <p>${a.excerpt}</p>
          <a class="card-link" href="makale/${a.slug}">Yazıyı Oku</a>
        </article>
      `).join('') : '<p>Aramanızla eşleşen yazı bulunamadı.</p>';
    }
    filterBar.innerHTML = groups.map((g, i) => {
      const n = data.articles.filter(a => inGroup(a, g)).length;
      return `<button type="button" class="konu-kutu${i ? '' : ' active'}" data-i="${i}" aria-pressed="${!i}"><strong>${g[0]}</strong><span>${n} yazı</span></button>`;
    }).join('');
    filterBar.querySelectorAll('.konu-kutu').forEach(btn => {
      btn.addEventListener('click', () => {
        active = groups[btn.dataset.i];
        filterBar.querySelectorAll('.konu-kutu').forEach(b => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', b === btn);
        });
        renderArticles();
      });
    });
    search.addEventListener('input', renderArticles);
    renderArticles();
  }

  // Single Service Detail page
  const servicePage = document.getElementById('service-detail-page');
  if (servicePage) {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const s = data.services.find(x => x.slug === slug) || data.services[0];
    document.title = `${s.name} | ${data.firm.name}`;
    document.getElementById('sd-name').textContent = s.name;
    document.getElementById('sd-headline').textContent = s.headline;
    document.getElementById('sd-intro').textContent = s.intro;
    document.getElementById('sd-items').innerHTML = s.items.map(it => `<li>${it}</li>`).join('');
    document.getElementById('sd-faqs').innerHTML = s.faqs.map(f => `
      <div class="faq-item open">
        <div class="faq-q" style="cursor:default;">${f.q}</div>
        <div class="faq-a"><p>${f.a}</p></div>
      </div>
    `).join('');
    document.getElementById('sd-cta-title').textContent = `${s.name} hakkında görüşelim.`;
  }

  // Single Article Detail page
  const articlePage = document.getElementById('article-detail-page');
  if (articlePage) {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const a = data.articles.find(x => x.slug === slug) || data.articles[0];
    document.title = `${a.title} | ${data.firm.name}`;
    document.getElementById('ad-meta').textContent = `${a.category} · ${a.readTime} · ${a.date}`;
    document.getElementById('ad-title').textContent = a.title;
    document.getElementById('ad-excerpt').textContent = a.excerpt;
    document.getElementById('ad-author').textContent = `${a.author} — ${data.firm.name}`;
    const bodyEl = document.getElementById('ad-body');

    function renderFallback() {
      if (Array.isArray(a.sections) && a.sections.length) {
        bodyEl.innerHTML = a.sections.map(sec => {
          let html = '';
          if (sec.heading) html += `<h2>${sec.heading}</h2>`;
          if (Array.isArray(sec.paragraphs)) html += sec.paragraphs.map(p => `<p>${p}</p>`).join('');
          if (Array.isArray(sec.list) && sec.list.length) html += `<ul>${sec.list.map(li => `<li><span>${li}</span></li>`).join('')}</ul>`;
          if (sec.callout) html += `<div class="key-box"><strong>${sec.callout.title || 'Uygulamada Önemli Nokta'}</strong><p>${sec.callout.text}</p></div>`;
          return html;
        }).join('');
      } else if (Array.isArray(a.body)) {
        bodyEl.innerHTML = a.body.map(p => `<p>${p}</p>`).join('');
      }
    }

    if (a.externalFile) {
      bodyEl.innerHTML = '<p>Makale yükleniyor...</p>';
      fetch(`articles/${a.slug}.json?v=4`)
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(full => {
          let out = full.html || '';
          if (Array.isArray(full.footnotes) && full.footnotes.length) {
            out += `<section class="article-footnotes"><h2>Dipnotlar ve Atıflar (${full.footnotes.length})</h2><ol class="fn-list">` +
              full.footnotes.map(fn => `<li id="fn-${fn.num}">${fn.text} <a class="fn-back" href="#fnref-${fn.num}" aria-label="Metne dön">↩</a></li>`).join('') +
              `</ol></section>`;
          }
          if (Array.isArray(full.bibliography) && full.bibliography.length) {
            out += `<section class="article-bibliography"><h2>Kaynakça</h2><ul class="bib-list">` +
              full.bibliography.map(b => `<li>${b}</li>`).join('') +
              `</ul></section>`;
          }
          bodyEl.innerHTML = out;
        })
        .catch(() => renderFallback());
    } else {
      renderFallback();
    }
    const others = data.articles.filter(x => x.slug !== a.slug).slice(0, 3);
    document.getElementById('ad-more').innerHTML = others.map(o => `
      <article class="card">
        <div class="article-meta"><span class="article-cat">${o.category}</span><span>· ${o.readTime}</span></div>
        <h4>${o.title}</h4>
        <p>${o.excerpt}</p>
        <a class="card-link" href="makale/${o.slug}">Yazıyı Oku</a>
      </article>
    `).join('');
  }

  // Mailto forms
  document.querySelectorAll('form[data-mailto]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(form);
      const subject = form.dataset.subject || 'Web Sitesi İletişim Talebi';
      const lines = [];
      fd.forEach((v, k) => { if (v) lines.push(`${k}: ${v}`); });
      const mailto = `mailto:${data.firm.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      const status = form.querySelector('.form-status');
      if (status) {
        status.textContent = 'E-posta uygulamanız açılıyor. Açılmazsa harunsahinbay@gmail.com adresine yazabilir veya +90 (549) 489 58 34 numarasından ulaşabilirsiniz.';
        status.classList.add('show');
      }
      window.location.href = mailto;
    });
  });

  // Clean scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }
})();
