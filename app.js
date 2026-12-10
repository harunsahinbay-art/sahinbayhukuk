(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  // Mobile menu toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Sticky header elevation on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Render FAQ list
  const faqRoot = document.getElementById('faq-list');
  if (faqRoot) {
    faqRoot.innerHTML = data.faqs.map((item, idx) => `
      <div class="faq-item${idx === 0 ? ' open' : ''}">
        <button class="faq-q" type="button">${item.q}</button>
        <div class="faq-a"><p>${item.a}</p></div>
      </div>
    `).join('');
    faqRoot.querySelectorAll('.faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('open');
      });
    });
  }

  // Render Services grid (Home or Services page)
  const servicesRoot = document.getElementById('services-grid');
  if (servicesRoot) {
    servicesRoot.innerHTML = data.services.map(s => `
      <article class="card">
        <h4>${s.name}</h4>
        <p>${s.summary}</p>
        <a class="card-link" href="calisma-alani.html?slug=${s.slug}">Detaylı Bilgi</a>
      </article>
    `).join('');
  }

  // Render detailed Services list on calisma-alanlari.html
  const servicesDetailRoot = document.getElementById('services-detail-list');
  if (servicesDetailRoot) {
    servicesDetailRoot.innerHTML = data.services.map(s => `
      <article class="card" style="padding:32px;">
        <span class="eyebrow" style="margin-bottom:8px;">Çalışma Alanı</span>
        <h3>${s.name}</h3>
        <p style="margin:6px 0 12px;">${s.intro}</p>
        <ul style="margin:0 0 12px; padding-left:18px; color:var(--text-primary); font-size:0.94rem;">
          ${s.items.map(it => `<li style="margin-bottom:6px;">${it}</li>`).join('')}
        </ul>
        <a class="card-link" href="calisma-alani.html?slug=${s.slug}">Sayfaya Git</a>
      </article>
    `).join('');
  }

  // Render Latest Articles (Home - first 3)
  const latestRoot = document.getElementById('latest-articles');
  if (latestRoot) {
    latestRoot.innerHTML = data.articles.slice(0, 3).map(a => `
      <article class="card">
        <div class="article-meta">
          <span class="article-cat">${a.category}</span>
          <span>${a.readTime}</span>
          <span>· ${a.date}</span>
        </div>
        <h4>${a.title}</h4>
        <p>${a.excerpt}</p>
        <a class="card-link" href="makale.html?slug=${a.slug}">Yazıyı Oku</a>
      </article>
    `).join('');
  }

  // Render Insights page with category filter
  const insightsRoot = document.getElementById('all-articles');
  const featuredRoot = document.getElementById('featured-article');
  const filterBar = document.getElementById('article-filters');
  if (featuredRoot) {
    const feat = data.articles.find(a => a.featured) || data.articles[0];
    featuredRoot.innerHTML = `
      <div class="featured-article">
        <span class="eyebrow eyebrow--light">Öne Çıkan Yazı · ${feat.category}</span>
        <h2>${feat.title}</h2>
        <p>${feat.excerpt}</p>
        <div class="btn-group">
          <a class="btn btn-light" href="makale.html?slug=${feat.slug}">Yazıyı Oku</a>
        </div>
      </div>
    `;
  }
  if (insightsRoot && filterBar) {
    const cats = ['Tümü', ...new Set(data.articles.map(a => a.category))];
    let activeCat = 'Tümü';
    function renderArticles() {
      const list = activeCat === 'Tümü' ? data.articles : data.articles.filter(a => a.category === activeCat);
      insightsRoot.innerHTML = list.map(a => `
        <article class="card">
          <div class="article-meta">
            <span class="article-cat">${a.category}</span>
            <span>${a.readTime}</span>
            <span>· ${a.date}</span>
          </div>
          <h4>${a.title}</h4>
          <p>${a.excerpt}</p>
          <a class="card-link" href="makale.html?slug=${a.slug}">Yazıyı Oku</a>
        </article>
      `).join('');
    }
    filterBar.innerHTML = cats.map(c => `<button type="button" class="filter-btn${c === 'Tümü' ? ' active' : ''}" data-cat="${c}">${c}</button>`).join('');
    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.cat;
        filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b === btn));
        renderArticles();
      });
    });
    renderArticles();
  }

  // Single Service Detail page (calisma-alani.html)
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

  // Single Article Detail page (makale.html)
  const articlePage = document.getElementById('article-detail-page');
  if (articlePage) {
    const slug = new URLSearchParams(window.location.search).get('slug');
    const a = data.articles.find(x => x.slug === slug) || data.articles[0];
    document.title = `${a.title} | ${data.firm.name}`;
    document.getElementById('ad-meta').textContent = `${a.category} · ${a.readTime} · ${a.date}`;
    document.getElementById('ad-title').textContent = a.title;
    document.getElementById('ad-excerpt').textContent = a.excerpt;
    document.getElementById('ad-author').textContent = `${a.author} — ${data.firm.name}`;
    document.getElementById('ad-body').innerHTML = a.body.map(p => `<p>${p}</p>`).join('');
    const others = data.articles.filter(x => x.slug !== a.slug).slice(0, 3);
    document.getElementById('ad-more').innerHTML = others.map(o => `
      <article class="card">
        <div class="article-meta"><span class="article-cat">${o.category}</span><span>${o.readTime}</span></div>
        <h4>${o.title}</h4>
        <p>${o.excerpt}</p>
        <a class="card-link" href="makale.html?slug=${o.slug}">Yazıyı Oku</a>
      </article>
    `).join('');
  }

  // Forms (mailto fallback so it works out of the box with zero backend cost)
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
        status.textContent = 'E-posta uygulamanız açılıyor. Açılmazsa doğrudan harunsahinbay@gmail.com adresine yazabilir veya +90 (549) 489 58 34 numarasından ulaşabilirsiniz.';
        status.classList.add('show');
      }
      window.location.href = mailto;
    });
  });

  // Framer-style subtle scroll reveal
  const targets = document.querySelectorAll('.card, .founder-card, .cta-banner, .section-header, .about-visual, .featured-article');
  if ('IntersectionObserver' in window && targets.length) {
    targets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 3) * 65}ms`;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(el => io.observe(el));
  }
})();
