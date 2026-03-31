(function () {
  const isFa = location.pathname.includes('/fa/');
  const mount = document.getElementById('abstracts-list');
  if (!mount) return;

  // از ریشه بخوان تا در EN/FA مشکل مسیر نداشته باشیم
  const dataUrl = '/assets/data/speakers.json';

  // یکسان با speakers
  const mkSlug = s => (s || '').toString().toLowerCase()
    .replace(/[^\w\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '');

  // وجود PDF را با HEAD چک کن
  const exists = url => fetch(url, { method: 'HEAD', cache: 'no-store' })
    .then(r => r.ok).catch(() => false);

  fetch(dataUrl, { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(async db => {
      const items = (Array.isArray(db) ? db : (db.items || []))
        .filter(x => x && x.show !== false)
        .sort((a, b) => (a.order || 999) - (b.order || 999));

      // برای هر آیتم، PDF مناسب زبان را بساز و وجودش را چک کن
      const rows = await Promise.all(items.map(async s => {
        const slug = s.slug || mkSlug(s.name || s.title || s.talk || '');
        const pdf = isFa ? `/assets/abstracts/${slug}-fa.pdf` : `/assets/abstracts/${slug}.pdf`;
        const ok = await exists(pdf);
        return { s, slug, pdf, ok };
      }));

      // رندر
      const frag = document.createDocumentFragment();

      rows.forEach(({ s, slug, pdf, ok }) => {
        // عنوان
        const title = isFa ? (s.title_fa || s.title || s.talk || '') : (s.title || s.talk || s.title_fa || '');

        // نویسندگان/زیرعنوان: اگر authors(_fa) هست همان؛ وگرنه name (+ affiliation)
        const authors = isFa
          ? (s.authors_fa || [s.name_fa || s.name || '', s.affil_fa || s.affiliation || ''].filter(Boolean).join(' — '))
          : (s.authors    || [s.name    || s.name_fa || '', s.affiliation || s.affil_fa || ''].filter(Boolean).join(' — '));

        const row = document.createElement('section');
        row.className = 'abstract-row';
        row.id = slug;

        // متن
        const txt = document.createElement('div');
        txt.className = 'text';
        const h3 = document.createElement('h3');
        h3.className = 'abstract-title';
        h3.textContent = title;
        const sub = document.createElement('p');
        sub.className = 'abstract-sub';
        sub.setAttribute('dir', 'auto');
        sub.textContent = authors || '';
        txt.appendChild(h3);
        txt.appendChild(sub);

        // دکمه
        const actions = document.createElement('div');
        actions.className = 'abstract-actions';
        const a = document.createElement('a');
        a.className = 'btn btn-cta btn-lg';
        if (ok) {
          a.href = pdf;
          a.target = '_blank';
          a.rel = 'noopener';
          a.textContent = isFa ? 'دانلود چکیده (PDF)' : 'Download abstract (PDF)';
        } else {
          a.classList.add('disabled');
          a.textContent = isFa ? 'به‌زودی' : 'Coming soon';
        }
        actions.appendChild(a);

        row.appendChild(txt);
        row.appendChild(actions);
        frag.appendChild(row);
      });

      mount.innerHTML = '';
      mount.appendChild(frag);

      // اگر از speakers با #slug آمدیم
      if (location.hash) {
        const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      // اگر هیچ آیتمی رندر نشد
      if (!rows.length) {
        mount.textContent = isFa ? 'موردی برای نمایش نیست.' : 'No abstracts available yet.';
      }
    })
    .catch(err => {
      console.error('Abstracts load error:', err);
      mount.textContent = isFa ? 'خطا در بارگذاری چکیده‌ها.' : 'Failed to load abstracts.';
    });
})();
