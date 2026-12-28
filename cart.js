/* ==========================================================
   CompareKart — cart, checkout and My Orders.
   Used by index.html and smart-shop.html, after options.js.
   Demo checkout: orders are saved on this device only. No shop
   receives them and no money is taken, so every order also has
   a link to buy the item on the real site.
   ========================================================== */
const Cart = (() => {
  const items = () => store.get('cart', []), orders = () => store.get('myOrders', []);
  const same = (a, b) => a.key === b.key && a.brand === b.brand && a.app === b.app && a.size === b.size;
  const count = () => items().reduce((t, i) => t + i.qty, 0);
  let view = 'cart', box = null, opener = null, shownOrder = null;

  /* One group per site, because each site charges its own delivery fee */
  function groups(list) {
    return [...new Set(list.map(i => i.app))].map(app => {
      const mine = list.filter(i => i.app === app), a = APPS[app], sub = mine.reduce((t, i) => t + i.price * i.qty, 0);
      return { app, a, mine, sub, fee: sub >= a.freeAbove ? 0 : a.fee };
    });
  }
  const totals = list => { const g = groups(list), sub = g.reduce((t, x) => t + x.sub, 0), fees = g.reduce((t, x) => t + x.fee, 0); return { sub, fees, total: sub + fees, saved: list.reduce((t, i) => t + i.saved * i.qty, 0) }; };

  function add(key, idx, { qty = 1, size } = {}) {
    const item = CATALOG[key], o = item.offers[idx];
    const pool = item.offers.filter(x => x.brand === o.brand && isAvail(x) && (!size || x.sizes.includes(size))); // the same thing on other sites
    const line = { key, label: item.label, brand: o.brand, app: o.app, price: o.price, saved: Math.max(0, Math.max(o.price, ...pool.map(x => x.price)) - o.price), size: size || '', img: o.img || '', emoji: item.emoji || CK.describe(item.syn[0] || item.label).emoji, qty };
    const list = items(), old = list.find(i => same(i, line));
    if (old) old.qty += qty; else list.push(line);
    store.set('cart', list); badge();
    return line;
  }
  function buyNow(key, idx, opts) { add(key, idx, opts); open('cart'); }
  function change(n, by) {
    const list = items(); list[n].qty += by;
    if (list[n].qty < 1) list.splice(n, 1);
    store.set('cart', list); badge(); draw();
  }

  function badge() {
    const b = document.getElementById('cartBtn'); if (!b) return;
    const n = count(); b.querySelector('b').textContent = n; b.querySelector('b').hidden = !n;
    b.setAttribute('aria-label', `Open cart, ${n} item${n === 1 ? '' : 's'}`);
  }

  const thumb = i => `<span class="ct-img">${i.emoji}${i.img ? photoImg(i.img, "") : ''}</span>`;
  const buyLink = i => `<a href="${esc(siteLink(i.app, i.brand))}" target="_blank" rel="noopener">Buy on ${i.app} ↗</a>`;
  const billHtml = t => `<div class="ct-bill"><p><span>Items</span><span>${inr(t.sub)}</span></p><p><span>Delivery fees</span><span>${t.fees ? inr(t.fees) : 'FREE'}</span></p><p class="ct-total"><span>Total</span><span>${inr(t.total)}</span></p>${t.saved ? `<p class="ct-saved">You save ${inr(t.saved)} by picking these sites</p>` : ''}</div>`;

  function cartHtml() {
    const list = items();
    if (!list.length) return '<div class="ct-empty"><span>🛒</span><p>Your cart is empty.</p><small>Compare any product and press Add.</small></div>';
    return groups(list).map(g => `<section class="ct-group" style="--c:${g.a.color}"><h4>${g.a.icon} ${g.app}<small>${g.a.eta} · ${g.fee ? `delivery ${inr(g.fee)}, free above ${inr(g.a.freeAbove)}` : 'free delivery'}</small></h4>
      ${g.mine.map(i => { const n = list.indexOf(i); return `<div class="ct-line">${thumb(i)}<div><b>${esc(i.brand)}</b><small>${esc(i.label)}${i.size ? ' · ' + esc(i.size) : ''}</small>
        <span class="ct-qty"><button data-n="${n}" data-by="-1" aria-label="One less ${esc(i.brand)}">−</button>${i.qty}<button data-n="${n}" data-by="1" aria-label="One more ${esc(i.brand)}">+</button></span></div><strong>${inr(i.price * i.qty)}</strong></div>`; }).join('')}</section>`).join('')
      + billHtml(totals(list)) + '<button class="btn btn-primary ct-main" data-go="checkout">Continue to checkout</button>';
  }

  function checkoutHtml() {
    const a = store.get('address', {}), t = totals(items());
    const field = (id, label, val, attrs) => `<label>${label}<input class="ct-input" name="${id}" value="${esc(val || '')}" required ${attrs}></label>`;
    return `<form id="ctForm"><button type="button" class="ct-back" data-go="cart">← Back to cart</button>
      ${field('name', 'Full name', a.name, 'maxlength="60" autocomplete="name"')}
      ${field('phone', 'Mobile number', a.phone, 'inputmode="numeric" pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number" maxlength="10" autocomplete="tel-national"')}
      ${field('street', 'House, street and area', a.street, 'maxlength="160" autocomplete="street-address"')}
      ${field('pin', 'Pincode', store.get('pin', '') || a.pin, 'inputmode="numeric" pattern="[1-9][0-9]{5}" title="6-digit pincode" maxlength="6" autocomplete="postal-code"')}
      <fieldset><legend>Payment</legend><label class="ct-pay"><input type="radio" name="pay" value="Cash on delivery" checked> 💵 Cash on delivery</label><label class="ct-pay"><input type="radio" name="pay" value="UPI on delivery"> 📱 UPI on delivery</label></fieldset>
      ${billHtml(t)}<p class="ct-note">🧪 <b>Demo order.</b> It is saved on this device only. No shop receives it, nothing is charged and nothing will be delivered. After this step you get links to buy each item for real.</p>
      <p class="ct-err" role="alert"></p><button class="btn btn-primary ct-main">Place demo order · ${inr(t.total)}</button></form>`;
  }

  function place(form) {
    const f = Object.fromEntries(new FormData(form)), list = items();
    if (!list.length) return;
    Object.keys(f).forEach(k => { f[k] = f[k].trim(); });
    const err = form.querySelector('.ct-err');
    if (!f.name || !f.street) { err.textContent = 'Please fill in your name and address.'; return; }
    // prices and stock were chosen for one pincode, so check the new one delivers too
    const zone = zoneFor(f.pin), stuck = list.filter(i => { const a = APPS[i.app]; return !(a.zones || (a.quick ? ALL : EVERY)).includes(zone.zone); });
    if (stuck.length) { err.textContent = `${[...new Set(stuck.map(i => i.app))].join(' and ')} can't deliver to ${f.pin}. Go back and remove those items, or change the pincode.`; return; }
    const t = totals(list), id = 'CK' + Date.now().toString(36).toUpperCase();
    store.set('address', { name: f.name, phone: f.phone, street: f.street, pin: f.pin });
    store.set('myOrders', [{ id, ts: Date.now(), items: list.map(i => ({ ...i, done: false })), ...t, pay: f.pay, to: `${f.name}, ${f.street}, ${f.pin}` }, ...orders()]);
    // Savings Wrapped counts placed orders
    store.set('orders', [...store.get('orders', []), ...list.map(i => ({ orderId: id, key: i.key, label: i.label, brand: i.brand, app: i.app, price: i.price * i.qty, saved: i.saved * i.qty, ts: Date.now() }))]);
    store.set('cart', []); badge(); shownOrder = id; go('done');
  }

  const orderLines = o => o.items.map((i, n) => `<div class="ct-line ${i.done ? 'bought' : ''}">${thumb(i)}<div><b>${i.qty > 1 ? i.qty + '× ' : ''}${esc(i.brand)}</b><small>${i.app}${i.size ? ' · ' + esc(i.size) : ''}</small>${o.cancelled ? '' : `<span class="ct-links">${buyLink(i)}<label><input type="checkbox" data-order="${o.id}" data-item="${n}" ${i.done ? 'checked' : ''}> Bought</label></span>`}</div><strong>${inr(i.price * i.qty)}</strong></div>`).join('');
  function doneHtml() {
    const o = orders().find(x => x.id === shownOrder); if (!o) return ordersHtml();
    return `<div class="ct-ok"><span>✅</span><h3>Demo order ${o.id} placed</h3><p>${inr(o.total)} · ${esc(o.pay)}<br>${esc(o.to)}</p></div>
      <p class="ct-note"><b>To really get these items</b>, open each one on its site below and buy it there. Tick it once you have.</p>${orderLines(o)}<button class="btn btn-secondary ct-main" data-go="orders">See all my orders</button>`;
  }
  function ordersHtml() {
    const all = orders();
    if (!all.length) return '<div class="ct-empty"><span>📦</span><p>No orders yet.</p></div>';
    return all.map(o => { const left = o.items.filter(i => !i.done).length;
      return `<details class="ct-order" ${o.id === shownOrder ? 'open' : ''}><summary><b>${o.id}</b><span>${inr(o.total)}</span><small>${new Date(o.ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · ${o.cancelled ? '❌ Cancelled' : left ? `🧪 Demo order · ${left} left to buy` : '✅ All bought'}</small></summary>
        ${orderLines(o)}<p class="ct-to">${esc(o.pay)} · ${esc(o.to)}</p><div class="ct-acts"><button class="btn btn-secondary" data-again="${o.id}">🔁 Order again</button>${o.cancelled ? '' : `<button class="btn btn-secondary" data-cancel="${o.id}">Cancel order</button>`}</div></details>`; }).join('');
  }
  function again(id) {
    const list = items();
    orders().find(o => o.id === id).items.forEach(({ done, ...i }) => { const old = list.find(x => same(x, i)); if (old) old.qty += i.qty; else list.push(i); });
    store.set('cart', list); badge(); go('cart');
  }
  function edit(id, fn) { const all = orders(); fn(all.find(o => o.id === id)); store.set('myOrders', all); }

  function draw() {
    if (!box) return;
    const tab = view === 'orders' || view === 'done' ? 'orders' : 'cart';
    box.querySelectorAll('.ct-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.go === tab));
    box.querySelector('.ct-body').innerHTML = { cart: cartHtml, checkout: checkoutHtml, done: doneHtml, orders: ordersHtml }[view]();
  }
  function go(v) { view = v; if (v === 'checkout' && !items().length) view = 'cart'; draw(); box.querySelector('.ct-body').scrollTop = 0; }

  function open(v = 'cart') {
    if (!box) {
      opener = document.activeElement;
      box = document.createElement('div'); box.className = 'ct-bg';
      box.innerHTML = '<aside class="ct-panel" role="dialog" aria-modal="true" aria-label="Cart and orders"><header><div class="ct-tabs"><button data-go="cart">🛒 Cart</button><button data-go="orders">📦 My orders</button></div><button class="ct-x" aria-label="Close">✕</button></header><div class="ct-body"></div></aside>';
      box.addEventListener('click', onClick);
      box.addEventListener('change', e => { const d = e.target.dataset; if (d.order) { edit(d.order, o => { o.items[d.item].done = e.target.checked; }); e.target.closest('.ct-line').classList.toggle('bought', e.target.checked); } });
      box.addEventListener('submit', e => { e.preventDefault(); place(e.target); });
      document.addEventListener('keydown', onKey);
      document.body.appendChild(box); document.body.style.overflow = 'hidden';
    }
    go(v); box.querySelector('.ct-x').focus();
  }
  function close() {
    if (!box) return;
    box.remove(); box = null; document.body.style.overflow = ''; document.removeEventListener('keydown', onKey);
    if (opener && opener.isConnected) opener.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return; // keep the keyboard inside the panel
    const f = [...box.querySelectorAll('button,a,input,summary')].filter(x => x.offsetParent), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function onClick(e) {
    if (e.target === box || e.target.closest('.ct-x')) return close();
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.go) go(d.go);
    else if (d.by) change(Number(d.n), Number(d.by));
    else if (d.again) again(d.again);
    else if (d.cancel && confirm(`Cancel demo order ${d.cancel}?`)) {
      edit(d.cancel, o => { o.cancelled = true; }); store.set('orders', store.get('orders', []).filter(o => o.orderId !== d.cancel)); draw();
    }
  }

  const nav = document.querySelector('.navbar');
  if (nav) {
    const b = document.createElement('button'); b.id = 'cartBtn'; b.className = 'cart-btn'; b.innerHTML = '🛒<span>Cart</span><b hidden>0</b>';
    b.addEventListener('click', () => open('cart'));
    nav.insertBefore(b, nav.querySelector('.hamburger')); badge();
  }
  window.addEventListener('storage', e => { if (e.key === 'ck_cart') { badge(); draw(); } });
  return { add, buyNow, open, close, count, orders };
})();
