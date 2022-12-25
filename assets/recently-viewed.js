(() => {
  const KEY = 'recently_viewed';
  const MAX = 12;
  const root = window.Shopify?.routes?.root || '/';

  const read = () => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  };

  const el = document.querySelector('[data-recently-viewed]');
  if (!el) return;

  const current = el.dataset.handle;
  const limit = Number(el.dataset.limit) || 4;
  const handles = read().filter((h) => h !== current);

  if (current) {
    localStorage.setItem(KEY, JSON.stringify([current, ...handles].slice(0, MAX)));
  }

  const show = handles.slice(0, limit);
  if (!show.length) return;

  Promise.all(
    show.map((h) =>
      fetch(`${root}products/${encodeURIComponent(h)}.js`)
        .then((r) => (r.ok ? r.json() : null))
        .catch(() => null)
    )
  ).then((products) => {
    const list = el.querySelector('[data-list]');
    const currency = window.Shopify?.currency?.active || 'USD';
    const fmt = new Intl.NumberFormat(undefined, { style: 'currency', currency });

    products.filter(Boolean).forEach((p) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = p.url;
      if (p.featured_image) {
        const img = document.createElement('img');
        img.src = p.featured_image + (p.featured_image.includes('?') ? '&' : '?') + 'width=300';
        img.alt = p.title;
        img.loading = 'lazy';
        a.append(img);
      }
      const title = document.createElement('span');
      title.textContent = p.title;
      const price = document.createElement('span');
      price.textContent = fmt.format(p.price / 100);
      a.append(title, price);
      li.append(a);
      list.append(li);
    });

    if (list.children.length) el.hidden = false;
  });
})();
