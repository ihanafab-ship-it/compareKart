/* Shows the real products Google Lens finds for a photo, with their pictures, prices and shop links. */
const ExactSearch = (() => {
  let run = 0, failed = false;
  const on = () => !!window.EXACT_SEARCH_URL && !failed;
  const safe = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  function box() {
    let el = document.getElementById('imgExact');
    if (!el) { el = document.createElement('div'); el.id = 'imgExact'; document.getElementById('imgAnalysis').before(el); }
    return el;
  }
  /* The search accepts at most 500 KB, so make the photo smaller first */
  async function shrink(file) {
    const img = await createImageBitmap(file);
    for (let side = 1000; ; side *= 0.75) {
      const k = Math.min(1, side / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.85));
      if (blob.size < 480000) return blob;
    }
  }
  const card = m => `<article class="match">${m.same ? '<span class="opt-tag">✅ Same item</span>' : ''}
    <img src="${safe(m.picture)}" alt="${safe(m.title)}" loading="lazy" referrerpolicy="no-referrer">
    <h4>${safe(m.title)}</h4><p>${safe(m.shop)}${m.price ? ` · <b>${safe(m.price)}</b>` : ''}${m.inStock ? '' : ' · out of stock'}</p>
    <a class="btn btn-primary" href="${safe(m.link)}" target="_blank" rel="noopener noreferrer">View on shop ↗</a></article>`;
  async function search(file) {
    const mine = ++run;
    failed = false;
    if (!window.EXACT_SEARCH_URL) { const old = document.getElementById('imgExact'); if (old) old.innerHTML = ''; return; }
    box().innerHTML = '<div class="info-banner" role="status">🔎 Searching shops for your exact product… (your photo is sent to Google through SerpApi)</div>';
    try {
      const body = await shrink(file);
      const rank = m => (m.same ? 4 : 0) + (m.price ? 2 : 0) + (/₹/.test(m.price) || /\.in\b|flipkart|meesho|myntra|nykaa/i.test(m.link) ? 1 : 0);
      let list = [];
      for (let tries = 0; tries < 2 && !list.length; tries++) { // Google sometimes returns nothing the first time
        const r = await fetch(window.EXACT_SEARCH_URL, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body });
        const data = await r.json();
        if (mine !== run) return;
        if (!data.matches && /hasn't returned any results/i.test(data.error || '')) continue;
        if (!r.ok || !data.matches) throw new Error(data.error || 'search failed');
        list = data.matches.filter((m, i, all) => /^https?:/i.test(m.link) && all.findIndex(o => o.link === m.link || (o.title === m.title && o.shop === m.shop)) === i).sort((a, b) => rank(b) - rank(a)).slice(0, 12);
      }
      if (!list.length) throw new Error('no matches');
      box().innerHTML = `<div class="exact-box"><h3>🎯 Found from your photo</h3>
        <p>${list.some(m => m.same) ? 'Items marked “Same item” match your photo exactly. The others look like it.' : 'Google found no confirmed exact copy. These look closest, so compare the pictures.'}</p>
        <div class="matches">${list.map(card).join('')}</div></div>`;
    } catch (e) {
      if (mine !== run) return;
      console.warn('Exact search:', e);
      failed = true; // bring back the Google Lens button
      const why = e.message === 'no matches' ? 'Google found no shop listing for this photo. Try a photo that shows the whole item on a plain background.' : `The shop search did not work this time (${safe(e.message)}).`;
      box().innerHTML = `<div class="info-banner warn">😕 ${why} You can still use Google Lens below.</div>`;
      if (typeof rerenderAll === 'function') rerenderAll();
    }
  }
  /* Typed searches: each brand shows its own real pack, taken from a shop listing of that brand */
  const WEEK = 7 * 864e5, asked = {};
  function byName(name) {
    const key = 'ck_shop_' + name.toLowerCase();
    if (!asked[key]) asked[key] = (async () => {
      try { const old = JSON.parse(localStorage.getItem(key)); if (old && Date.now() - old.at < WEEK) return old.list; } catch (e) { /* no saved copy */ }
      const r = await fetch(window.EXACT_SEARCH_URL + '/?q=' + encodeURIComponent(name));
      const data = await r.json();
      if (!r.ok || !data.matches) throw new Error(data.error || 'search failed');
      try { localStorage.setItem(key, JSON.stringify({ at: Date.now(), list: data.matches })); } catch (e) { /* storage full */ }
      return data.matches;
    })().catch(e => { delete asked[key]; throw e; });
    return asked[key];
  }
  const words = s => String(s).toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(Boolean);
  /* The listing whose title has every word of the brand, preferring ones that also name the product */
  function packFor(list, brand, product) {
    const need = words(brand.replace(/\(.*?\)/g, '')), extra = words(brand), kind = words(product).map(w => w.replace(/s$/, ''));
    const score = m => { const t = words(m.title); if (!need.every(w => t.includes(w))) return 0;
      const named = kind.some(k => t.some(w => w.startsWith(k))); return named ? 1 + extra.filter(w => t.includes(w)).length : 0; };
    return list.map(m => [score(m), m]).filter(x => x[0]).sort((a, b) => b[0] - a[0])[0]?.[1];
  }
  function paint(box, m) {
    box.classList.remove('waiting'); box.classList.add('whole'); box.removeAttribute('data-ck-photo'); box.dataset.real = '1';
    box.innerHTML = `<img src="${safe(m.picture)}" alt="${safe(m.title)}" referrerpolicy="no-referrer"><span class="opt-example">Real pack</span>`;
  }
  /* Big Indian shopping apps are listed first, then everything else; lowest price first within each */
  const KNOWN = /blinkit|zepto|instamart|swiggy|bigbasket|jiomart|amazon|flipkart|nykaa|myntra|meesho|purplle|ajio|tira|croma|reliance/i;
  const rupees = p => +String(p).replace(/[^0-9.]/g, '') || Infinity;
  function choose(list) {
    const seen = new Set();
    return list.filter(m => { const k = m.title.toLowerCase() + '|' + m.shop.toLowerCase(); return /^https?:/i.test(m.link) && !seen.has(k) && seen.add(k); })
      .slice(0, 30).sort((a, b) => KNOWN.test(b.shop) - KNOWN.test(a.shop) || rupees(a.price) - rupees(b.price)).slice(0, 24);
  }
  /* Real products for whatever was typed, each with its own pack. The sample cards stay behind a button.
     cards: the element holding the option cards. listEl: where the real listings go (the home page has none) */
  async function packs(keys, cards, listEl) {
    if (!window.EXACT_SEARCH_URL || keys.length > 4) return; // "compare everything" would use up the free searches
    const sample = listEl ? cards : cards.querySelector('.opt-scroll');
    const host = listEl || cards, before = listEl ? host.querySelector(':scope > .est-note, :scope > .profile-pick, :scope > .shop-links, :scope > .opt-count') : sample;
    const slots = keys.map(key => {
      const item = CATALOG[key], product = item.label.replace(/\(.*?\)/g, '').trim(), slot = document.createElement('div');
      slot.className = 'exact-box';
      slot.innerHTML = `<p role="status">🔎 Finding real ${safe(product)} in the shops…</p>`;
      host.insertBefore(slot, before);
      return { item, product, slot };
    });
    sample.hidden = true;
    let found = 0;
    for (const { item, product, slot } of slots) {
      try {
        const list = await byName(product);
        if (!slot.isConnected) return; // a newer search replaced this one
        const show = choose(list);
        if (!show.length) throw new Error('no shop listing found');
        found++;
        slot.innerHTML = `<h3>🛍️ ${safe(product)}: ${show.length} real products</h3><p>Each picture, price and shop comes from the same listing, found through Google. Check the pack size before comparing. Delivery to your pincode is not checked.</p><div class="matches">${show.map(card).join('')}</div>`;
        cards.querySelectorAll('.opt-card .opt-img:not([data-real])').forEach(box => {
          if (!item.offers.some(o => o.brand === box.dataset.brand)) return;
          const m = packFor(list, box.dataset.brand, product), img = box.querySelector('img');
          if (m) paint(box, m);
          else if (img && !/openfoodfacts|openbeautyfacts/.test(img.src) && !box.querySelector('.opt-example')) box.insertAdjacentHTML('beforeend', '<span class="opt-example">Not the real pack</span>');
        });
      } catch (e) {
        console.warn('Pack search:', e);
        if (!slot.isConnected) return;
        slot.innerHTML = `<p>😕 Real products for ${safe(product)} could not be loaded (${safe(e.message)}). The sample prices are shown instead.</p>`;
      }
    }
    if (found < keys.length) { sample.hidden = false; return; }
    host.querySelectorAll(':scope > .opt-count, :scope > .est-note').forEach(el => el.remove());
    const savings = !listEl && document.getElementById('searchResultSavings');
    if (savings) savings.textContent = '';
    const toggle = document.createElement('button');
    toggle.className = 'btn btn-secondary sample-toggle';
    toggle.textContent = 'Show sample prices by app (for cart)';
    toggle.onclick = () => { sample.hidden = !sample.hidden; toggle.textContent = sample.hidden ? 'Show sample prices by app (for cart)' : 'Hide sample prices'; };
    host.insertBefore(toggle, listEl ? null : sample);
  }
  return { search, on, packs };
})();
