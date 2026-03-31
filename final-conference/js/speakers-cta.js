// Patch to inject "View abstract / مشاهدهٔ چکیده" buttons into existing speaker cards
document.addEventListener('DOMContentLoaded', () => {
  const isFa = location.pathname.includes('/fa/');
  const dataUrl = isFa ? '../assets/data/speakers.json' : 'assets/data/speakers.json';

  // helper: normalize/slugify
  const mkSlug = s => (s || '')
    .toString()
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF]+/g, '-')
    .replace(/^-+|-+$/g, '');

  function inject(map) {
    // هر کارتِ موجود:
    document.querySelectorAll('.speaker-card').forEach(card => {
      const nameEl = card.querySelector('.speaker-content h3');
      if (!nameEl) return;

      const name = nameEl.textContent.trim();
      const key = name.toLowerCase();
      const rec = map.get(key);
      if (!rec) return;

      const hasAbs = rec.hasAbs;
      const slug   = rec.slug;

      if (!hasAbs || !slug) return;
      if (card.querySelector('.abstract-cta')) return; // دوباره‌کاری نکن

      const wrap = document.createElement('div');
      wrap.className = 'abstract-cta';
      const a = document.createElement('a');
      a.className = 'btn btn-cta btn-xs';
      a.href = `abstracts.html#${slug}`;
      a.textContent = isFa ? 'مشاهدهٔ چکیده' : 'View abstract';
      wrap.appendChild(a);

      const content = card.querySelector('.speaker-content') || card;
      content.appendChild(wrap);
    });
  }

  fetch(dataUrl, { cache: 'no-store' })
    .then(r => r.json())
    .then(db => {
      const items = Array.isArray(db) ? db : (db.items || []);
      const map = new Map();
      items.forEach(it => {
        if (!it) return;
        const nameFa = it.name_fa || '';
        const nameEn = it.name || '';
        const keyFa  = nameFa.trim().toLowerCase();
        const keyEn  = nameEn.trim().toLowerCase();
        const hasAbs = isFa ? !!it.abstract_fa : !!it.abstract;
        const slug   = it.slug || mkSlug(nameEn || nameFa);
        if (keyEn) map.set(keyEn, { hasAbs, slug });
        if (keyFa) map.set(keyFa, { hasAbs, slug });
      });

      // بعضی صفحات کارت‌ها را با تاخیر می‌سازند؛ کمی صبر کن
      const tryInject = () => inject(map);
      tryInject();
      setTimeout(tryInject, 50);
      setTimeout(tryInject, 200);
      setTimeout(tryInject, 600);
    })
    .catch(() => {});
});
