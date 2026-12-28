/* ==========================================================
   CompareKart — Smart Shop logic (front-end demo, no backend)
   ========================================================== */
const $ = id => document.getElementById(id);
const SITE_URL = 'https://ihanafab-ship-it.github.io/compareKart/';
const CAT_EMOJI = { grocery: '🛒', fashion: '👟', beauty: '💄', jewelry: '💍', electronics: '🎧' };

let toastTimer;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3200);
}
function toggleDarkMode() {
  const d = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', d ? 'dark' : 'light');
  $('darkModeBtn').textContent = d ? '☀️' : '🌙';
}

/* ---------------- Tabs ---------------- */
const TABS = ['compare', 'image', 'sizes', 'family', 'advisor', 'voice', 'wrapped'];
function showTab(name) {
  if (!TABS.includes(name)) name = 'compare';
  TABS.forEach(t => {
    $('panel-' + t).hidden = t !== name;
    const b = $('tab-' + t); b.classList.toggle('active', t === name); b.setAttribute('aria-selected', t === name);
  });
  if (location.hash !== '#' + name && !location.hash.startsWith('#fam=')) history.replaceState(null, '', '#' + name);
  if (name === 'wrapped') startStory(); else clearTimeout(storyTimer);
}

/* ---------------- Pincode ---------------- */
function renderPinStatus() {
  const pin = store.get('pin', ''), l = loc(), s = $('pinStatus');
  if (!l) { s.textContent = 'Not set'; s.classList.remove('ok'); return; }
  $('pinInput').value = pin;
  s.textContent = l.zone === 'X' ? `✅ ${pin} · marketplaces only` : `✅ ${pin} · ${l.city}`;
  s.classList.add('ok');
}
function savePincode() {
  const pin = $('pinInput').value.trim();
  if (!/^\d{6}$/.test(pin)) { toast('Enter a valid 6-digit pincode'); return; }
  store.set('pin', pin); renderPinStatus();
  const l = loc();
  toast(l.zone === 'X' ? 'Quick-commerce apps are not in this area yet — showing Amazon, Flipkart, Myntra, Nykaa and Meesho' : `Delivering to ${l.city} ✔`);
  rerenderAll(); renderWrappedIfOpen();
}

/* ---------------- Sizes / profiles ---------------- */
const SHOE_SIZES = ['UK 3', 'UK 4', 'UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11', 'UK 12', 'UK 13'];
const CLOTH_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const WAIST_SIZES = ['28', '30', '32', '34', '36', '38'];

function profiles() { return store.get('profiles', []); }
function activeProfile() { const ps = profiles(), id = store.get('activeProfile', null); return ps.find(p => p.id === id) || ps[0] || null; }
function setActiveProfile(id) { store.set('activeProfile', Number(id)); renderProfiles(); }
function mySize(item, p) { if (!p) return null; return item.sized === 'shoe' ? p.shoe : item.sized === 'cloth' ? p.cloth : p.waist; }
function deleteProfile(id) { store.set('profiles', profiles().filter(p => p.id !== id)); renderProfiles(); rerenderAll(); }

function renderProfiles() {
  const ps = profiles(), act = activeProfile();
  $('profileList').innerHTML = ps.length ? ps.map(p => `
    <div class="profile ${act && act.id === p.id ? 'active' : ''}">
      <h4>${esc(p.name)}</h4>
      <div class="sz"><span>👟 ${esc(p.shoe)}</span><span>👕 ${esc(p.cloth)}</span><span>👖 ${esc(p.waist)}</span></div>
      <button class="btn btn-secondary" onclick="setActiveProfile(${p.id});rerenderAll()">${act && act.id === p.id ? '✔ In use' : 'Use this'}</button>
      <button class="btn btn-secondary" onclick="deleteProfile(${p.id})" aria-label="Delete profile">🗑</button>
    </div>`).join('') : '<div class="empty">No size profiles yet. Take the quick quiz so shoes and clothes only show what fits.</div>';
}

let quiz = null;
function openSizeQuiz() { quiz = { step: 0, data: { name: '', shoe: '', cloth: '', waist: '' } }; $('sizeModal').hidden = false; renderQuiz(); }
function closeSizeQuiz() { $('sizeModal').hidden = true; quiz = null; }
function renderQuiz() {
  const q = quiz, steps = 4;
  $('quizDots').innerHTML = Array.from({ length: steps }, (_, i) => `<i class="${i <= q.step ? 'on' : ''}"></i>`).join('');
  const back = q.step > 0 ? `<button class="btn btn-secondary" id="quizBack" onclick="quizBack()">← Back</button>` : '';
  const opts = (arr, field) => `<div class="opt-grid">${arr.map(s => `<button class="${q.data[field] === s ? 'sel' : ''}" onclick="quizPick('${field}','${s}')">${s.replace('UK ', '')}</button>`).join('')}</div>`;
  let h = '';
  if (q.step === 0) h = `<h3>👋 Who is this for?</h3><p>Each person has their own sizes — you can add family members too.</p>
    <input id="quizName" class="ss-input" style="width:100%;margin-bottom:1rem" placeholder="e.g. Me, Riya, Dad" value="${esc(q.data.name)}" maxlength="20" />
    <button class="btn btn-primary" id="quizNext" onclick="quizNext()">Next →</button>`;
  if (q.step === 1) h = `<h3>👟 Shoe size (UK)</h3><p>Pick the UK size you usually buy.</p>${opts(SHOE_SIZES, 'shoe')}
    <div class="size-guide"><b>Not sure?</b> Measure your foot heel to toe: 24 cm ≈ UK 6 · 25 cm ≈ UK 7 · 26 cm ≈ UK 8 · 27 cm ≈ UK 9 · 28 cm ≈ UK 10 · 29 cm ≈ UK 11.</div>${back}`;
  if (q.step === 2) h = `<h3>👕 Clothing size</h3><p>Tops, T-shirts, jackets and hoodies.</p>${opts(CLOTH_SIZES, 'cloth')}
    <div class="size-guide"><b>Chest guide:</b> S 36″ · M 38″ · L 40″ · XL 42″ · XXL 44″. Between sizes? Pick the bigger one.</div>${back}`;
  if (q.step === 3) h = `<h3>👖 Waist size (inches)</h3><p>Used for jeans and trousers.</p>${opts(WAIST_SIZES, 'waist')}
    <div class="size-guide"><b>Tip:</b> measure around your natural waistline, or check the tag on your best-fitting jeans.</div>${back}`;
  $('quizBody').innerHTML = h;
}
function quizPick(field, val) {
  quiz.data[field] = val;
  if (quiz.step < 3) { quiz.step++; renderQuiz(); return; }
  const p = { id: Date.now(), name: quiz.data.name || 'Me', shoe: quiz.data.shoe, cloth: quiz.data.cloth, waist: quiz.data.waist };
  const ps = profiles(); ps.push(p); store.set('profiles', ps); store.set('activeProfile', p.id);
  closeSizeQuiz(); renderProfiles(); rerenderAll();
  toast(`Saved ${p.name}: ${p.shoe}, ${p.cloth}, waist ${p.waist}`);
}
function quizNext() { quiz.data.name = $('quizName').value.trim(); quiz.step = 1; renderQuiz(); }
function quizBack() { quiz.step = Math.max(0, quiz.step - 1); renderQuiz(); }

/* ---------------- Rendering offers (shared by Compare + Image tabs) ---------------- */
const IDS = { cmp: ['cmpSizeNote', 'cmpResults'], img: ['imgNote', 'imgResults'] };
const ctx = { cmp: null, img: null };
function rerenderAll() { ['cmp', 'img'].forEach(w => { if (ctx[w]) renderKeys(ctx[w], w); }); }
function renderKey(key, which) { renderKeys([key], which); }

/* Shows one product, or many products one below the other */
function renderKeys(keys, which) {
  ctx[which] = keys;
  $(IDS[which][1]).hidden = false;
  const [noteId, resId] = IDS[which], l = loc();
  const pinNote = speedBar() + (l ? `<div class="info-banner" style="margin-top:.6rem">📍 Availability for <b>${esc(store.get('pin', ''))}</b> (${esc(l.city)}). ${l.zone === 'X' ? 'Quick-commerce apps do not deliver here yet.' : ''}</div>`
            : `<div class="info-banner warn" style="margin-top:.6rem">📍 Set your pincode above to see what is actually available near you.</div>`);
  const blocks = keys.map(offerBlock);
  if (keys.length === 1) {
    $(noteId).innerHTML = pinNote + blocks[0].note; $(resId).innerHTML = blocks[0].cards;
  } else {
    $(noteId).innerHTML = pinNote;
    $(resId).innerHTML = blocks.map((b, i) => `<div class="cmp-group"><h3>${CATALOG[keys[i]].emoji || CAT_EMOJI[CATALOG[keys[i]].category]} ${esc(CATALOG[keys[i]].label)}</h3>${b.note}</div>${b.cards}`).join('');
  }
  CK.fillPhotos($(resId));
  if (which === 'cmp') ExactSearch.packs(keys, $(resId), $(noteId));
  if (which === 'img' && imgUrl && keys.length === 1) addExactSearch(keys[0]);
}

/* Opens the real search on every site, so anything can be found, even products this demo has never seen */
const shopLinks = (name, sold) => `<div class="shop-links"><b>See every real “${esc(name)}” on:</b>${[...new Set(['Amazon', 'Flipkart', ...sold])].filter(a => a !== 'Amazon Now' && a !== 'Milkbasket').map(a => `<a href="${esc(siteLink(a, name))}" target="_blank" rel="noopener">${APPS[a].icon} ${a} ↗</a>`).join('')}</div>`;
function offerBlock(key) {
  const item = CATALOG[key];
  let mine = null, note = item.custom ? `<div class="info-banner est-note">🧮 <b>${esc(item.label)}</b>: these are <b>estimated prices</b> and example photos. Press <b>Real price ↗</b> to see today's price on that site.</div>` : '';
  if (item.sized) {
    const prof = activeProfile();
    if (!prof) {
      return { cards: '', note: note + `<div class="info-banner warn">${item.sized === 'shoe' ? '👟' : '👕'} Before showing <b>${esc(item.label)}</b> we need your size, otherwise the cheapest one might not come in your size. <br><br><button class="btn btn-primary" id="needQuizBtn" onclick="openSizeQuiz()">Take the 30-second size quiz</button></div>` };
    }
    mine = mySize(item, prof);
    const opts = profiles().map(p => `<option value="${p.id}" ${p.id === prof.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
    note += `<div class="profile-pick">Shopping for <select class="ss-input" style="max-width:180px" aria-label="Size profile" onchange="setActiveProfile(this.value);rerenderAll()">${opts}</select>
      size <b>${esc(mine)}</b> <button class="btn btn-secondary" style="padding:.35rem .8rem;font-size:.78rem" onclick="openSizeQuiz()">+ New profile</button></div>`;
  }
  const r = optionCards(key, { size: mine, rowButton: (idx, o) => `<button class="opt-add" aria-label="Add ${esc(o.brand)} from ${o.app} to cart" onclick="addToCart('${key}',${idx})">Add</button>`,
    cardButton: (idx, g) => `<button class="opt-buy" onclick="buyNow('${key}',${idx})">⚡ Order now from ${g[0].app}</button>` });
  if (item.custom) note += shopLinks(item.label, item.offers.map(o => o.app));
  if (r.count) note += `<p class="opt-count"><b>${r.count} option${r.count > 1 ? 's' : ''}</b> across <b>${r.sites} site${r.sites > 1 ? 's' : ''}</b>${mine ? ' in your size' : ''}, lowest price first.</p>`;
  return { note, cards: r.html };
}

function logOrder(o) { const a = store.get('orders', []); a.push({ ...o, ts: Date.now() }); store.set('orders', a); }
const sizeFor = key => (CATALOG[key].sized ? mySize(CATALOG[key], activeProfile()) : '');
function addToCart(key, idx) {
  const i = Cart.add(key, idx, { size: sizeFor(key) });
  toast(i.saved ? `Added ${i.brand} from ${i.app} · you save ${inr(i.saved)} vs the priciest site` : `Added ${i.brand} from ${i.app}`);
}
function buyNow(key, idx) { Cart.buyNow(key, idx, { size: sizeFor(key) }); }

/* ---------------- Compare tab ---------------- */
const SUGGEST = ['milk', 'eggs', 'bread', 'sneakers', 't-shirt', 'jeans', 'lipstick', 'earrings', 'watch', 'earbuds'];
function runCompare(exact, asked) {
  if (!asked && $('cmpInput').value.trim()) { askSpeed(() => runCompare(exact, true)); return; }
  const names = CK.splitList($('cmpInput').value);
  if (!names.length) { toast('Type something to compare'); return; }
  renderKeys([...new Set(names.map(n => resolveKey(n, exact)))], 'cmp');
  const typed = names.join(', '), fixed = names.map(fixText).join(', ');
  if (!exact && fixed !== typed) $('cmpSizeNote').insertAdjacentHTML('afterbegin', `<div class="info-banner">✏️ Showing results for <b>${esc(fixed)}</b>. <button class="link-btn" onclick="runCompare(true, true)">Search for “${esc(typed)}” instead</button></div>`);
}
function compareAll() { askSpeed(() => { $('cmpInput').value = ''; renderKeys(Object.keys(CATALOG).filter(k => !CATALOG[k].custom), 'cmp'); }); }

/* ---------------- Image & social search ---------------- */
let imgRun = 0, imgUrl = '', imgGuesses = [];
function handleFile(f) {
  if (!f || !f.type.startsWith('image/')) { toast('Please choose an image file'); return; }
  if (imgUrl) URL.revokeObjectURL(imgUrl);
  imgUrl = URL.createObjectURL(f);
  $('dropInner').innerHTML = `<img src="${imgUrl}" alt="Your upload" />`;
  $('imgNote').innerHTML = ''; $('imgResults').innerHTML = ''; ctx.img = null;
  ExactSearch.search(f);
  const net = navigator.connection || {};
  if (!ImageFinder.loaded && (net.saveData || net.type === 'cellular')) { // do not spend mobile data without asking
    $('imgAnalysis').innerHTML = `<div class="info-banner" style="margin-top:1rem">📶 To read photos, the app needs a one-time 100 MB download. You are on mobile data.<br><br><button class="btn btn-primary" onclick="readPhoto()">Download and read my photo</button></div>` + nameBox('Or type what it is:');
  } else readPhoto();
}
const nameBox = text => `<div class="img-name"><label for="imgName">${text}</label><div class="search-row"><input id="imgName" class="ss-input" placeholder="Type any product" onkeydown="if(event.key==='Enter')nameImgItem()"><button class="btn btn-primary" onclick="nameImgItem()">Find it</button></div></div>`;
async function readPhoto() {
  const run = ++imgRun, first = !ImageFinder.loaded;
  $('imgAnalysis').innerHTML = `<div class="scan" role="status"><span>🔍</span><div class="scan-bar"><i id="scanFill" style="width:${first ? 4 : 70}%"></i></div><span id="scanTxt">${first ? 'Getting the photo reader ready…' : 'Looking at your photo…'}</span></div>${first ? '<p class="hint">The first photo takes longer, because the reader (about 100 MB) downloads once. Your photo stays on this device.</p>' : ''}`;
  try {
    const best = await ImageFinder.name(imgUrl, part => {
      if (run !== imgRun || !$('scanFill')) return;
      $('scanFill').style.width = 4 + part * 86 + '%';
      $('scanTxt').textContent = part < 1 ? `Getting the photo reader ready… ${Math.round(part * 100)}%` : 'Looking at your photo…';
    });
    if (run !== imgRun) return;
    imgGuesses = best;
    $('imgAnalysis').innerHTML = `<div class="info-banner" style="margin-top:1rem">${best.sure ? '✅ This looks like' : '🤔 I am not sure, but this might be'} <b id="imgIs"></b>. Not right? Pick a closer match:<div class="chip-row" id="imgChips">${best.map((b, i) => `<button class="chip" onclick="pickImgItem(${i})">${esc(b.name)}</button>`).join('')}</div>${nameBox('Or type exactly what it is:')}</div>`;
    pickImgItem(0);
  } catch (e) {
    if (run !== imgRun) return;
    console.warn('Photo reader:', e);
    $('imgAnalysis').innerHTML = `<div class="info-banner warn" style="margin-top:1rem">${ImageFinder.loaded ? "😕 This picture could not be opened. Try a JPG or PNG, or a screenshot of it." : `😕 The photo reader could not start. Check your internet and <button class="link-btn" onclick="readPhoto()">try again</button>.`}${nameBox('Or type what is in the photo:')}</div>`;
  }
}
/* The reader can only say what KIND of thing it is. The exact item (same design, same maker) needs a search of
   every shop's pictures, which Google Lens does and a website like this cannot. So hand the photo over to it. */
const LENS = 'https://www.google.com/?olud';
const exactBox = () => ExactSearch.on() ? '' : `<div class="exact-box"><h3>🎯 Find this exact product</h3>
  <p>Google Lens looks for the same item as in your photo and shows pictures, prices and shop links.</p>
  <button class="btn btn-primary" onclick="findExact()">Copy my photo and open Google Lens</button>
  <p id="exactHelp" class="hint">Then press <b>Ctrl+V</b> there, or press <b>upload a file</b> and pick your photo. Your photo is sent to Google only when you do this.</p>
  ${navigator.canShare && matchMedia('(pointer: coarse)').matches ? '<button class="btn btn-secondary" onclick="sharePhoto()">📤 On a phone: share the photo to the Google app</button>' : ''}
  <p class="hint">Found it? Paste its product link or full name in the box above, and the app compares that exact item.</p></div>`;
const pngOf = url => new Promise((ok, bad) => {
  const i = new Image();
  i.onload = () => { const c = document.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; c.getContext('2d').drawImage(i, 0, 0); c.toBlob(b => b ? ok(b) : bad(new Error('no picture')), 'image/png'); };
  i.onerror = bad; i.src = url;
});
async function findExact() {
  let copied = true;
  try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngOf(imgUrl) })]); } catch (e) { copied = false; }
  const tab = window.open(LENS, '_blank');
  if (tab) tab.opener = null;
  $('exactHelp').innerHTML = `${copied ? '✅ Photo copied. In Google Lens press <b>Ctrl+V</b>, or press <b>upload a file</b> and pick your photo.' : 'In Google Lens press <b>upload a file</b> and pick your photo.'} <a href="${LENS}" target="_blank" rel="noopener">Open Google Lens ↗</a>`;
}
async function sharePhoto() {
  const file = new File([await pngOf(imgUrl)], 'product.png', { type: 'image/png' });
  try { await navigator.share({ files: [file] }); } catch (e) { if (e.name !== 'AbortError') toast('Sharing did not work. Use the Google Lens button.'); }
}
/* "amazon.in/Brass-Bedside-Table-Lamp/dp/B0…" → "Brass Bedside Table Lamp" */
function nameFromLink(text) {
  if (!/^https?:\/\//i.test(text)) return text;
  try {
    const slug = new URL(text).pathname.split('/').filter(p => p.split('-').length > 1).sort((a, b) => b.length - a.length)[0];
    return slug ? decodeURIComponent(slug).replace(/[-_+]+/g, ' ').replace(/\s+/g, ' ').trim() : '';
  } catch (e) { return ''; }
}
function showImgResults(name) { renderKey(resolveKey(name, true), 'img'); }
/* Called after every redraw of the photo results (renderKeys), so changing delivery speed keeps the box */
function addExactSearch(key) {
  const item = CATALOG[key], madeUp = item.custom && item.offers.every(o => !o.img); // no real listings for this one
  if (madeUp) {
    const note = $('imgNote').innerHTML, cards = $('imgResults').innerHTML;
    $('imgNote').innerHTML = exactBox() + `<details class="guess-prices"><summary>Only want a rough price for a ${esc(item.label.toLowerCase())}? (sample estimates, not real listings)</summary>${note}${cards}</details>`;
    $('imgResults').innerHTML = '';
    CK.fillPhotos($('imgNote'));
  } else $('imgNote').insertAdjacentHTML('afterbegin', exactBox());
}
function nameImgItem() {
  const typed = $('imgName').value.trim(); if (!typed) { toast('Type what is in the photo'); return; }
  const n = nameFromLink(typed); if (!n) { toast('That link has no product name in it. Type the name instead.'); return; }
  document.querySelectorAll('#imgChips .chip').forEach(c => c.classList.remove('active'));
  if ($('imgIs')) $('imgIs').textContent = n;
  renderKey(resolveKey(n), 'img');
}
function pickImgItem(i) {
  document.querySelectorAll('#imgChips .chip').forEach((c, n) => c.classList.toggle('active', n === i));
  $('imgIs').textContent = imgGuesses[i].name;
  showImgResults(imgGuesses[i].name);
}
/* Post links: only the words in the link can be read, because these apps do not share their photos with websites */
function finishSocial(hint, net) {
  const key = findItemKey(hint);
  imgRun++;
  $('imgAnalysis').innerHTML = key ? `<div class="info-banner" style="margin-top:1rem">✅ The ${net} link mentions <b>${esc(CATALOG[key].label)}</b>.${nameBox('Not right? Type what it is:')}</div>`
    : `<div class="info-banner warn" style="margin-top:1rem">🔒 ${net} does not let other websites see its photos. <b>Take a screenshot of the post and upload it above</b>, and the app will read it.${nameBox('Or type what it is:')}</div>`;
  if (key) renderKey(key, 'img'); else { $('imgNote').innerHTML = ''; $('imgResults').innerHTML = ''; ctx.img = null; }
}
function searchSocial() {
  const raw = $('socialUrl').value.trim();
  let u; try { u = new URL(raw); } catch (e) { toast('Paste a full link, e.g. https://www.instagram.com/p/…'); return; }
  const host = u.hostname.replace('www.', '');
  const net = /instagram/.test(host) ? 'Instagram' : /facebook|fb\./.test(host) ? 'Facebook' : /pinterest|pin\.it/.test(host) ? 'Pinterest' : null;
  if (!net) { toast('Please paste an Instagram, Facebook or Pinterest link'); return; }
  finishSocial(decodeURIComponent(u.pathname + ' ' + u.search).replace(/[-_/+=?&.]+/g, ' '), net);
}

/* ---------------- Family list ---------------- */
const AV = ['#00c853', '#7c4dff', '#ff007f', '#ff6200', '#00b0ff', '#c6a700'];
function members() { return store.get('members', []); }
function famItems() {
  return store.get('fam', []).filter(i => { if (!CATALOG[i.key] && i.name) i.key = ensureCustom(String(i.name)); return CATALOG[i.key]; });
}
function seedMembers() {
  if (store.get('seeded', false)) return;
  store.set('members', [
    { id: 1, name: 'Riya', cards: ['HDFC Millennia'], passes: ['Zepto Pass'] },
    { id: 2, name: 'Arjun', cards: ['Swiggy HDFC'], passes: ['Amazon Prime'] },
  ]);
  store.set('seeded', true);
}
function renderFamily() {
  const ms = members(), items = famItems();
  $('memberList').innerHTML = ms.length ? ms.map((m, i) => `
    <div class="member"><div class="av" style="background:${AV[i % AV.length]}">${esc(m.name[0] || '?').toUpperCase()}</div>
      <div><b>${esc(m.name)}</b><small>${[...m.cards, ...m.passes].map(esc).join(' · ') || 'No cards or passes'}</small></div>
      <button class="x" aria-label="Remove ${esc(m.name)}" onclick="removeMember(${m.id})">✕</button></div>`).join('') : '<div class="empty">Add the people who shop together.</div>';
  $('famBy').innerHTML = ms.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join('');
  $('famItems').innerHTML = items.length ? items.map(it => {
    const by = ms.find(m => m.id === it.by);
    return `<li><span>${it.qty > 1 ? it.qty + '× ' : ''}${esc(CATALOG[it.key].label)} <small>added by ${esc(by ? by.name : '—')}</small></span><button aria-label="Remove item" onclick="removeFamItem(${it.id})">✕</button></li>`;
  }).join('') : '<li class="empty" style="justify-content:center">The list is empty.</li>';
  $('memCards').innerHTML = Object.keys(CARD_OFFERS).map(c => `<button type="button" class="chip" data-v="${esc(c)}" onclick="this.classList.toggle('active')">${esc(c)}</button>`).join('');
  $('memPasses').innerHTML = Object.keys(PASSES).map(c => `<button type="button" class="chip" data-v="${esc(c)}" onclick="this.classList.toggle('active')">${esc(c)}</button>`).join('');
}
function addMember() {
  const name = $('memName').value.trim();
  if (!name) { toast('Enter a name'); return; }
  const pick = id => [...document.querySelectorAll('#' + id + ' .chip.active')].map(c => c.dataset.v);
  const ms = members(); ms.push({ id: Date.now(), name, cards: pick('memCards'), passes: pick('memPasses') });
  store.set('members', ms); $('memName').value = ''; renderFamily(); toast(`${name} added`);
}
function removeMember(id) { store.set('members', members().filter(m => m.id !== id)); renderFamily(); $('assignResult').innerHTML = ''; }
function parseQty(t) {
  const m = t.toLowerCase().match(/(?:^|\s)(\d+|one|two|three|four|five|six)\b(?!\s*(?:g|gm|gms|grams?|ml)\b)/);
  if (!m) return 1; const w = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 }; return Number(m[1]) || w[m[1]] || 1;
}
function addFamItem() {
  const text = $('famItem').value.trim(), by = Number($('famBy').value);
  if (!members().length) { toast('Add a member first'); return; }
  if (!text) { toast('Type an item'); return; }
  const name = text.replace(/^(\d+|one|two|three|four|five|six)\s*x?\s+(?!(?:g|gm|gms|grams?|ml)\b)/i, ''), key = resolveKey(name);
  if (CATALOG[key].sized) { toast('Shoes & clothes depend on each person\'s size — add them from the Compare tab'); return; }
  const a = famItems(); a.push({ id: Date.now(), key, by, qty: parseQty(text), name: CATALOG[key].custom ? CATALOG[key].label : undefined }); store.set('fam', a);
  $('famItem').value = ''; renderFamily();
}
function removeFamItem(id) { store.set('fam', famItems().filter(i => i.id !== id)); renderFamily(); }

function planFor(items, ms) {
  const apps = Object.keys(APPS);
  const cheapestAt = (it, app) => { const os = CATALOG[it.key].offers.filter(o => o.app === app && isAvail(o)); return os.length ? os.reduce((a, b) => b.price < a.price ? b : a) : null; };
  const cardFor = (m, app) => { let best = { pct: 0, name: '' }; m.cards.forEach(c => { const p = (CARD_OFFERS[c] || {})[app] || 0; if (p > best.pct) best = { pct: p, name: c }; }); return best; };
  const groupCost = (app, idxs) => {
    let best = null;
    for (const m of ms) {
      let sub = 0;
      const card = cardFor(m, app);
      for (const i of idxs) { const o = cheapestAt(items[i], app); if (!o) return { cost: Infinity }; sub += o.price * items[i].qty * (1 - card.pct / 100); }
      const pass = m.passes.some(p => PASSES[p] === app);
      const fee = pass || sub >= APPS[app].freeAbove ? 0 : APPS[app].fee;
      const r = { cost: sub + fee, sub, fee, member: m, card, pass, app, idxs };
      if (!best || r.cost < best.cost) best = r;
    }
    return best;
  };
  let assign = items.map(it => { let b = null; apps.forEach(a => { const o = cheapestAt(it, a); if (o && (!b || o.price < b.p)) b = { a, p: o.price }; }); return b.a; });
  const total = a => [...new Set(a)].reduce((t, app) => t + groupCost(app, a.map((x, i) => x === app ? i : -1).filter(i => i >= 0)).cost, 0);
  let cur = total(assign), improved = true, loops = 0;
  while (improved && loops++ < 6) {
    improved = false;
    for (let i = 0; i < items.length; i++) for (const app of apps) {
      if (app === assign[i]) continue;
      const t = assign.slice(); t[i] = app; const c = total(t);
      if (c < cur - 0.5) { assign = t; cur = c; improved = true; }
    }
  }
  const groups = [...new Set(assign)].map(app => groupCost(app, assign.map((x, i) => x === app ? i : -1).filter(i => i >= 0)));
  return { groups, total: cur, cheapestAt };
}

function autoAssign() {
  const ms = members(), all = famItems();
  if (!ms.length) { toast('Add at least one member'); return; }
  if (!all.length) { toast('Add some items to the list first'); return; }
  const items = all.filter(it => CATALOG[it.key].offers.some(isAvail)), dropped = all.length - items.length;
  if (!items.length) { $('assignResult').innerHTML = '<div class="info-banner warn">None of these items are available at your pincode.</div>'; return; }
  const plan = planFor(items, ms), plain = planFor(items, [{ id: 0, name: 'plain', cards: [], passes: [] }]);
  const saved = Math.max(0, plain.total - plan.total);
  const byMember = {};
  plan.groups.forEach(g => { (byMember[g.member.id] = byMember[g.member.id] || { m: g.member, gs: [] }).gs.push(g); });
  const cards = Object.values(byMember).map(({ m, gs }) => {
    const idx = ms.findIndex(x => x.id === m.id);
    const sub = gs.reduce((t, g) => t + g.cost, 0);
    return `<div class="assign-card"><h4><span class="av" style="display:inline-flex;width:30px;height:30px;border-radius:50%;background:${AV[idx % AV.length]};color:#fff;align-items:center;justify-content:center">${esc(m.name[0]).toUpperCase()}</span>${esc(m.name)} orders</h4>
      ${gs.map(g => `<p class="mini-label">${APPS[g.app].icon} ${g.app}</p><ul>${g.idxs.map(i => { const o = plan.cheapestAt(items[i], g.app); return `<li>${items[i].qty > 1 ? items[i].qty + '× ' : ''}${esc(o.brand)} — ${inr(o.price * items[i].qty)}</li>`; }).join('')}</ul>
        <div class="why">${[g.card.pct ? `💳 ${esc(g.card.name)} (${g.card.pct}% off)` : '', g.pass ? `🎟️ pass: free delivery` : (g.fee === 0 ? '🚚 free-delivery threshold reached' : `🚚 delivery ${inr(g.fee)}`)].filter(Boolean).join(' · ')}</div>`).join('')}
      <div class="tot">${inr(sub)}</div></div>`;
  }).join('');
  $('assignResult').innerHTML = `<div class="brand-summary" style="margin-top:1.2rem">⚡ <b>Optimised plan: ${inr(plan.total)}</b> instead of ${inr(plain.total)} if nobody used their cards or passes. <b>You save ${inr(saved)}.</b>${dropped ? `<br>${dropped} item(s) skipped — not deliverable at your pincode.` : ''}</div><div class="assign-grid">${cards}</div>`;
  logOrder({ key: 'family', label: 'Family list', brand: 'Auto-assigned', app: plan.groups[0].app, price: plan.total, saved });
}
function shareFamily() {
  const data = btoa(unescape(encodeURIComponent(JSON.stringify({ m: members(), f: famItems() }))));
  const url = location.origin + location.pathname + '#fam=' + data;
  if (navigator.share) navigator.share({ title: 'Our CompareKart list', url }).catch(() => {});
  else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied — send it to your flatmates'));
  else prompt('Copy this link', url);
}
function importFamily(hash) {
  try {
    const d = JSON.parse(decodeURIComponent(escape(atob(hash.slice(5)))));
    if (confirm('Open the shared family list? It will replace the list on this device.')) { store.set('members', d.m || []); store.set('fam', d.f || []); store.set('seeded', true); }
  } catch (e) { toast('That shared link looks broken'); }
}

/* ---------------- Price advisor ---------------- */
function nextOccurrence(s, now = new Date()) {
  for (const yr of [now.getFullYear(), now.getFullYear() + 1]) {
    const start = new Date(yr, s.month, s.day), end = new Date(yr, s.month, s.day + s.len);
    if (end >= now) return { start, days: Math.max(0, Math.ceil((start - now) / 864e5)), live: start <= now };
  }
}
function renderAdvisorStatic() {
  $('advItem').innerHTML = Object.keys(CATALOG).map(k => `<option value="${k}">${esc(CATALOG[k].label)}</option>`).join('');
  const cal = SALES.map(s => ({ s, ...nextOccurrence(s) })).sort((a, b) => a.days - b.days);
  $('saleCalendar').innerHTML = cal.map(c => `<div class="sale-item"><span>${c.s.apps.join(' · ')}</span><b>${esc(c.s.name)}</b><div class="d">${c.live ? 'LIVE now' : c.days + ' days'}</div><span>up to ~${c.s.drop}% off · ${c.s.cats.join(', ')}</span></div>`).join('');
}
function runAdvisor() {
  const key = $('advItem').value, item = CATALOG[key];
  const pool = item.offers.filter(isAvail);
  if (!pool.length) { $('advResult').innerHTML = '<div class="info-banner warn">Not available at your pincode.</div>'; return; }
  const o = pool.reduce((a, b) => b.price < a.price ? b : a);
  const hist = priceHistory(key, o), prices = hist.map(h => h.price);
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length, low = hist.reduce((a, b) => b.price < a.price ? b : a);
  const next = nextSaleFor(item.category);
  let cls = 'good', head, body;
  if (item.category !== 'grocery' && next && next.live) {
    cls = 'wait'; head = '🔥 A sale is live right now';
    body = `<b>${esc(next.name)}</b> is on. Check the apps for up to ~${next.drop}% off. Expected deal price ≈ <b>${inr(o.price * (1 - next.drop / 100))}</b>.`;
  } else if (item.category !== 'grocery' && next && next.days <= 30 && next.drop >= 15) {
    cls = 'wait'; head = `⏳ Wait — ${esc(next.name)} is ${next.days} days away`;
    body = `Past years, ${item.category} dropped ~${next.drop}% in this sale. ${inr(o.price)} today could become about <b>${inr(o.price * (1 - next.drop / 100))}</b>. Unless you need it urgently, wait.`;
  } else if (o.price <= avg * 0.97) {
    head = '✅ Genuinely good price'; body = `${inr(o.price)} is ${Math.round((1 - o.price / avg) * 100)}% below its 12-month average (${inr(avg)}). ${next && item.category !== 'grocery' ? `The next big sale is ${next.days} days away, but it may not beat this.` : 'Go for it.'}`;
  } else {
    cls = 'wait'; head = '🤔 Fair price, not a great one';
    body = `Today's ${inr(o.price)} is near the 12-month average (${inr(avg)}). ${next && item.category !== 'grocery' ? `${esc(next.name)} is in ${next.days} days.` : 'Prices on groceries change often — buy if you need it.'}`;
  }
  const max = Math.max(...prices);
  $('advResult').innerHTML = `<div class="verdict"><div class="verdict-box ${cls}"><div class="big">${head}</div><p>${body}</p>
    <p style="margin-top:.6rem"><b>Cheapest app:</b> ${o.app} (${esc(o.brand)}) · <b>12-month low:</b> ${inr(low.price)} in ${low.label}${low.sale ? ' (' + esc(low.sale) + ')' : ''}</p></div>
    <div class="chart" role="img" aria-label="12 month price chart">${hist.map((h, i) => `<div class="bar ${h.sale ? 'sale' : ''} ${i === hist.length - 1 ? 'now' : ''}" title="${h.label}: ${inr(h.price)}${h.sale ? ' — ' + esc(h.sale) : ''}"><span>${inr(h.price).replace('₹', '')}</span><i style="height:${Math.max(6, h.price / max * 100)}%"></i>${h.label}</div>`).join('')}</div></div>
    <p class="hint">Pink bars = past sale months. Yellow = today. History here is simulated from typical sale patterns.</p>`;
}

/* ---------------- Voice-to-Cart ---------------- */
const NUMW = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, dozen: 12 };
/* Speech has no commas ("milk bread eggs"), so we put one after every product word we know */
const KNOWN = [...new Set([...CK.words, ...Object.values(CATALOG).flatMap(c => c.syn)])].sort((a, b) => b.length - a.length);
const CAP = '(?:under|below|less than|within|up ?to|max(?:imum)?|budget of)\\s*₹?\\s*(\\d+)';
const KNOWN_RE = new RegExp('(^|[^a-z0-9-])((?:' + KNOWN.map(CK.rxEsc).join('|') + ')(?:s|es)?)(?![a-z0-9-])', 'g');
const CAP_NEXT = new RegExp('^\\s*' + CAP);
const WORDNUM = { hundred: 100, thousand: 1000 };

function parseVoice(raw) {
  let t = ' ' + raw.toLowerCase().replace(/(\d),(?=\d{2,3}\b)/g, '$1').replace(/\b(rupees?|rs\.?|inr)\s*/g, '₹').replace(/[!?]/g, ' ').replace(/\.(\s|$)/g, ', ') + ' ';
  t = t.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|\d+|a)\s+(hundred|thousand)\b/g, (_, n, u) => (Number(n) || NUMW[n]) * WORDNUM[u]);
  // Instructions: "start over" / "clear the list" forgets everything said before it
  t = ' ' + t.split(/\b(?:start (?:over|again)|clear (?:the |my )?(?:list|cart|everything))\b/).pop();
  const items = [], missing = [], removed = [];
  let pin = null;
  t = t.replace(/\b(?:my )?pin ?code(?: is| to)?\s*((?:\d\s*){6})/, (_, d) => { pin = d.replace(/\s/g, ''); return ' , '; });
  for (const name of Object.keys(RECIPES)) {
    const re = new RegExp('(?:ingredients\\s+)?(?:for\\s+|to make\\s+)?' + name, 'g');
    if (re.test(t)) { RECIPES[name].forEach(k => items.push({ key: k, qty: 1, cap: null, from: name })); t = t.replace(re, ' , '); }
  }
  t = t.replace(new RegExp(CAP, 'g'), '$&,');
  t = t.replace(KNOWN_RE, (m, _pre, _word, at, all) => CAP_NEXT.test(all.slice(at + m.length)) ? m : m + ','); // keeps "cable under 300" together
  const filler = /\b(?:i|we)\s*(?:need|want|would like|am looking for|also need|have to buy)\b|\b(?:get|give|order|bring|find|show) me\b|\b(?:please|some|buy|add|order|can you|could you|ingredients|okay|ok|so|um+|uh+|hello|hi|hey|thanks|thank you|the|my|also|too|to my (?:cart|list)|to (?:the )?(?:cart|list)|shopping list|compare(?: prices?)?(?: (?:of|for))?)\b/g;
  const nums = 'one|two|three|four|five|six|seven|eight|nine|ten|a couple of|a|an|\\d+';
  t.split(/,|;|\n|\band\b|\bthen\b|\balso\b|\bplus\b/).forEach(seg => {
    const rm = seg.match(/\b(?:remove|delete|cancel|without|don'?t (?:need|want|add|buy))\s+(.+)/);
    if (rm) { const k = resolveKey(rm[1].replace(/\b(?:the|any|from .*)\b/g, ' ')); removed.push(CATALOG[k].label); for (let i = items.length - 1; i >= 0; i--) if (items[i].key === k) items.splice(i, 1); return; }
    seg = seg.replace(filler, ' ').replace(/\s+/g, ' ').trim();
    if (!seg) return;
    let cap = null;
    const cm = seg.match(new RegExp(CAP));
    if (cm) { cap = Number(cm[1]); seg = seg.replace(cm[0], ' ').trim(); }
    let qty = 1, dozen = false;
    const qm = seg.match(new RegExp('^(?:(' + nums + ')\\s+)?(dozen\\s+)?(?=\\S)'));
    if (qm && qm[0]) {
      const weight = /^\d+\s*(?:g|gm|gms|grams?|ml)\b/.test(seg);
      if (!weight) { qty = qm[1] === 'a couple of' ? 2 : (Number(qm[1]) || NUMW[qm[1]] || 1); dozen = !!qm[2]; seg = seg.slice(qm[0].length); }
    }
    seg = CK.clean(seg);
    if (seg.length < 2) return;
    if (seg.split(' ').length > 4 && !findItemKey(seg)) { missing.push(seg); return; } // a sentence, not a product
    const key = resolveKey(seg);
    if (dozen && key !== 'eggs') qty *= 12; // eggs already come as a pack of 12
    items.push({ key, qty, cap, from: null });
  });
  const merged = [];
  items.forEach(it => { const m = merged.find(x => x.key === it.key && x.cap === it.cap); if (m) m.qty += it.qty; else merged.push({ ...it }); });
  return { items: merged, missing, removed, pin };
}

function buildCarts(items) {
  const prof = activeProfile(), lines = [], skipped = [];
  for (const it of items) {
    const item = CATALOG[it.key]; let pool = item.offers.filter(isAvail);
    if (pool.some(speedOk)) pool = pool.filter(speedOk); // otherwise offer the slower or faster sites
    if (item.sized) {
      if (!prof) { skipped.push({ it, why: 'needs your size — take the Size quiz first' }); continue; }
      const m = mySize(item, prof); pool = pool.filter(o => o.sizes.includes(m));
    }
    if (!pool.length) { skipped.push({ it, why: 'not available at your pincode' + (item.sized ? ' in your size' : '') }); continue; }
    if (it.cap) {
      const under = pool.filter(o => o.price <= it.cap);
      if (!under.length) { skipped.push({ it, why: `nothing under ${inr(it.cap)} (cheapest is ${inr(Math.min(...pool.map(o => o.price)))})` }); continue; }
      pool = under;
    }
    lines.push({ it, item, pool });
  }
  const cheapest = p => p.reduce((a, b) => b.price < a.price ? b : a);
  const cost = sel => {
    const by = {}; sel.forEach(s => { (by[s.offer.app] = by[s.offer.app] || []).push(s); });
    let sub = 0, fees = 0;
    Object.entries(by).forEach(([app, arr]) => { const s = arr.reduce((t, x) => t + x.offer.price * x.line.it.qty, 0); sub += s; fees += s >= APPS[app].freeAbove ? 0 : APPS[app].fee; });
    return { sub, fees, total: sub + fees };
  };
  const carts = [];
  if (lines.length) {
    const split = lines.map(line => ({ line, offer: cheapest(line.pool) }));
    carts.push({ title: '🧩 Split basket', note: 'Cheapest item from each app', sel: split, ...cost(split) });
    let bs = null;
    for (const app of Object.keys(APPS)) {
      const sel = []; let all = true;
      for (const line of lines) { const p = line.pool.filter(o => o.app === app); if (!p.length) { all = false; break; } sel.push({ line, offer: cheapest(p) }); }
      if (!all) continue;
      const c = cost(sel); if (!bs || c.total < bs.total) bs = { title: `📦 Everything from ${app}`, note: 'One delivery, one checkout', sel, ...c };
    }
    if (bs) carts.push(bs);
    carts.sort((a, b) => a.total - b.total);
  }
  return { carts, skipped };
}

let lastCarts = [];
function runVoiceCart(asked) {
  const text = $('voiceText').value.trim();
  if (!text) { toast('Say or type your list first'); return; }
  if (!asked) { askSpeed(() => runVoiceCart(true)); return; }
  const { items, missing, removed, pin } = parseVoice(text);
  if (pin && pin !== store.get('pin', '')) { $('pinInput').value = pin; savePincode(); }
  const { carts, skipped } = buildCarts(items);
  lastCarts = carts;
  let h = speedBar() + `<div class="parsed">${items.map(i => `<span>${i.qty > 1 ? i.qty + '× ' : ''}${esc(CATALOG[i.key].label)}${i.cap ? ' ≤ ' + inr(i.cap) : ''}</span>`).join('')}${missing.map(m => `<span class="miss" title="I could not tell which product this is">❓ ${esc(m)}</span>`).join('')}</div>`;
  if (removed.length) h += `<div class="info-banner">🗑️ Removed: ${removed.map(esc).join(', ')}</div>`;
  if (items.some(i => CATALOG[i.key].custom)) h += '<div class="info-banner">🧮 Prices marked ~ are estimates, for products outside our sample catalogue.</div>';
  if (!items.length) h += '<div class="info-banner warn">I couldn\'t find any products. Try: “two cold coffees, bread and eggs”.</div>';
  if (!loc() && items.length) h += '<div class="info-banner warn">📍 Set your pincode above for accurate availability.</div>';
  skipped.forEach(s => { h += `<div class="info-banner warn">⚠️ <b>${esc(CATALOG[s.it.key].label)}</b>: ${esc(s.why)}.</div>`; });
  h += `<div class="cart-options">${carts.map((c, ci) => `<div class="cart-opt ${ci === 0 ? 'win' : ''}"><h4>${c.title} ${ci === 0 ? '<span class="p-tag" style="position:static;margin-left:.4rem">Cheapest</span>' : ''}</h4><p class="hint" style="margin:-.3rem 0 .6rem">${c.note}</p>
      ${c.sel.map(s => `<div class="cart-line"><span>${s.line.it.qty > 1 ? s.line.it.qty + '× ' : ''}${esc(s.line.item.label)} · ${esc(s.offer.brand)} <small>(${s.offer.app})</small></span><b>${s.line.item.custom ? '~' : ''}${inr(s.offer.price * s.line.it.qty)}</b></div>`).join('')}
      <div class="cart-line"><span>Delivery fees</span><b>${c.fees ? inr(c.fees) : 'FREE'}</b></div>
      <div class="cart-total"><span>Total</span><span>${inr(c.total)}</span></div>
      <button class="btn btn-primary" style="width:100%;justify-content:center;margin-top:.8rem" onclick="preloadCart(${ci})">🛒 Put these in my cart</button></div>`).join('')}</div>`;
  $('voiceResult').innerHTML = h;
}
function preloadCart(ci) {
  const c = lastCarts[ci]; if (!c) return;
  c.sel.forEach(s => Cart.add(s.line.it.key, CATALOG[s.line.it.key].offers.indexOf(s.offer), { qty: s.line.it.qty, size: sizeFor(s.line.it.key) }));
  Cart.open('cart');
}
function voiceSample() {
  $('voiceText').value = 'I need ingredients for butter chicken, two cold coffees, and a Type-C cable under ₹300';
  runVoiceCart();
}
const MIC_ERRORS = {
  'not-allowed': 'The microphone is blocked. Click the 🔒 or 🎙 icon next to the web address, choose Allow, then tap the mic again.',
  'service-not-allowed': 'This browser does not allow voice typing here. Please open the page in Chrome or Edge.',
  'audio-capture': 'No microphone was found. Plug one in or check your sound settings, then tap the mic again.',
  'network': 'Voice typing needs the internet and a supported browser. Check your connection, or open the page in Chrome or Edge.',
  'no-speech': "I didn't hear anything. Tap the mic and speak a little louder.",
};
function initVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition, mic = $('micBtn'), help = $('voiceSupport');
  const say = (msg, warn) => { help.textContent = msg; help.classList.toggle('mic-warn', !!warn); };
  if (!SR) {
    say('This browser has no live speech recognition (e.g. Firefox). Tap the box and use your keyboard\'s 🎙 dictation key, or just type, then press “Build my carts”.');
    mic.addEventListener('click', () => { $('voiceText').focus(); toast('Live voice isn\'t available here — type or use keyboard dictation'); });
    return;
  }
  const READY = 'Tap the mic once, then speak. It stops by itself when you pause, or tap again to finish.';
  say(READY);
  let rec = null, quiet = null, heard = false, failed = false;
  const label = (on, text) => { mic.classList.toggle('on', on); mic.setAttribute('aria-pressed', on); $('micLabel').textContent = text; };
  const stopAfter = ms => { clearTimeout(quiet); quiet = setTimeout(() => { if (rec) rec.stop(); }, ms); };
  const start = () => {
    const before = $('voiceText').value.trim();
    heard = failed = false;
    rec = new SR(); rec.lang = 'en-IN'; rec.interimResults = true; rec.continuous = true;
    rec.onstart = () => { label(true, 'Listening… speak now'); say(READY); stopAfter(10000); };
    rec.onresult = ev => {
      const parts = [];
      for (const r of ev.results) {
        const s = r[0].transcript.trim(); if (!s) continue;
        // Android repeats earlier words in each new result, so replace instead of adding twice
        if (parts.length && s.toLowerCase().startsWith(parts[parts.length - 1].toLowerCase())) parts[parts.length - 1] = s; else parts.push(s);
      }
      heard = parts.length > 0;
      $('voiceText').value = [before, ...parts].filter(Boolean).join(', ');
      stopAfter(2500);
    };
    rec.onerror = ev => { if (ev.error === 'aborted') return; failed = true; say(MIC_ERRORS[ev.error] || 'Voice error: ' + ev.error, true); };
    rec.onend = () => {
      clearTimeout(quiet); rec = null; label(false, 'Tap to talk');
      if (heard) runVoiceCart(); else if (!failed) say(MIC_ERRORS['no-speech'], true);
    };
    label(true, 'Starting… allow the microphone if asked');
    try { rec.start(); } catch (err) { rec = null; label(false, 'Tap to talk'); say('The microphone could not start. Please try again.', true); }
  };
  mic.addEventListener('click', () => { if (rec) rec.stop(); else start(); });
}

/* ---------------- Savings Wrapped ---------------- */
let wrapPeriod = 'year', storyIdx = 0, storyTimer = null, storyCards = [];
function setWrapPeriod(p) {
  wrapPeriod = p;
  $('wrapYear').classList.toggle('active', p === 'year'); $('wrapMonth').classList.toggle('active', p === 'month');
  startStory();
}
function wrappedCards() {
  const now = new Date(), yr = now.getFullYear();
  const orders = store.get('orders', []).filter(o => { const d = new Date(o.ts); return d.getFullYear() === yr && (wrapPeriod === 'year' || d.getMonth() === now.getMonth()); });
  const demo = wrapPeriod === 'year'
    ? { saved: 4286, count: 37, topApp: 'Zepto', mid: { label: 'Maggi 4-pack', app: 'Zepto', price: 52, time: '1:42 AM' } }
    : { saved: 412, count: 4, topApp: 'Blinkit', mid: { label: 'Cold coffee', app: 'Blinkit', price: 30, time: '12:58 AM' } };
  const saved = demo.saved + orders.reduce((t, o) => t + (o.saved || 0), 0), count = demo.count + orders.length;
  const night = orders.filter(o => new Date(o.ts).getHours() < 5).sort((a, b) => a.price - b.price)[0];
  const mid = night ? { label: night.brand, app: night.app, price: night.price, time: new Date(night.ts).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }) } : demo.mid;
  const tally = {}; orders.forEach(o => tally[o.app] = (tally[o.app] || 0) + 1);
  const topApp = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0] || demo.topApp;
  const city = (loc() && loc().zone !== 'X') ? loc().city : 'your city';
  const scale = wrapPeriod === 'year' ? 60 : 8, pct = Math.min(99, Math.max(1, Math.round(100 - saved / scale)));
  const title = saved > 5000 ? 'Deal Legend' : saved > 2500 ? 'Deal Sniper' : saved > 800 ? 'Deal Hunter' : saved > 200 ? 'Smart Saver' : 'Bargain Rookie';
  const label = wrapPeriod === 'year' ? `${yr}` : now.toLocaleString('en-IN', { month: 'long' });
  const sample = orders.length === 0;
  return { sample, cards: [
    { g: ['#0f0c29', '#7b2ff7'], e: '🎁', k: `COMPAREKART · ${label}`, v: 'Your Savings Wrapped', s: sample ? 'Sample numbers — add items to cart and these become yours' : 'Here is how smart you shopped' },
    { g: ['#00b09b', '#0a6e4d'], e: '💸', k: 'You saved', v: inr(saved), s: `across ${count} orders by picking the right app, brand and size` },
    { g: ['#ff0844', '#7b2ff7'], e: '🌙', k: 'Cheapest midnight impulse buy', v: mid.label, s: `${inr(mid.price)} on ${mid.app} at ${mid.time}. No regrets.` },
    { g: ['#f7971e', '#e4308a'], e: APPS[topApp] ? APPS[topApp].icon : '🏆', k: 'Your go-to app', v: topApp, s: 'Where you found the best deals most often' },
    { g: ['#1e3c72', '#00c6ff'], e: '🏆', k: `Deal Hunter Rank · ${city}`, v: `Top ${pct}%`, s: `You're a “${title}” in ${city}`, rows: [['Rank title', title], ['Total saved', inr(saved)], ['Orders', String(count)]] },
    { g: ['#0f0c29', '#00ff66'], e: '✨', k: 'See you next time', v: 'Keep hunting', s: 'compare-kart · stop overpaying' },
  ] };
}
function cardHtml(c) {
  return `<div class="e">${c.e}</div><div class="k">${esc(c.k)}</div><div class="v" style="${c.v.length > 10 ? 'font-size:2.2rem' : ''}">${esc(c.v)}</div><div class="s">${esc(c.s)}</div>
    ${c.rows ? `<div class="rows">${c.rows.map(r => `<div><span>${esc(r[0])}</span><span>${esc(r[1])}</span></div>`).join('')}</div>` : ''}<div class="brandmark">✦ COMPAREKART</div>`;
}
function startStory() { storyCards = wrappedCards().cards; storyIdx = 0; renderStory(); }
function renderWrappedIfOpen() { if (!$('panel-wrapped').hidden) startStory(); }
function renderStory() {
  clearTimeout(storyTimer);
  const c = storyCards[storyIdx];
  $('story').style.background = `linear-gradient(160deg, ${c.g[0]}, ${c.g[1]})`;
  $('storyBars').innerHTML = storyCards.map((_, i) => `<i class="${i < storyIdx ? 'done' : i === storyIdx ? 'cur' : ''}"><b></b></i>`).join('');
  $('storyCard').innerHTML = cardHtml(c);
  if (storyIdx < storyCards.length - 1) storyTimer = setTimeout(() => storyStep(1), 5000);
  else $('storyBars').lastElementChild.classList.add('done'), $('storyBars').lastElementChild.classList.remove('cur');
}
function storyStep(d) { storyIdx = Math.min(storyCards.length - 1, Math.max(0, storyIdx + d)); renderStory(); }

function drawCard(c) {
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, W * 0.4, H); g.addColorStop(0, c.g[0]); g.addColorStop(1, c.g[1]);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = 'rgba(255,255,255,0.07)'; [[900, 300, 380], [150, 1500, 460], [980, 1700, 240]].forEach(([cx, cy, r]) => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); });
  x.textAlign = 'center'; x.fillStyle = '#fff';
  const F = "'Outfit','Segoe UI',sans-serif";
  x.font = `220px 'Segoe UI Emoji','Apple Color Emoji','Noto Color Emoji',sans-serif`; x.fillText(c.e, W / 2, 560);
  x.globalAlpha = 0.85; x.font = `800 42px ${F}`; x.fillText(c.k.toUpperCase(), W / 2, 720); x.globalAlpha = 1;
  let fs = 190; do { x.font = `900 ${fs}px ${F}`; fs -= 8; } while (x.measureText(c.v).width > W - 140 && fs > 60);
  x.fillText(c.v, W / 2, 940);
  x.font = `500 52px ${F}`; x.globalAlpha = 0.93;
  let line = '', y = 1060; const words = c.s.split(' ');
  for (const w of words) { const t = line ? line + ' ' + w : w; if (x.measureText(t).width > W - 200 && line) { x.fillText(line, W / 2, y); y += 72; line = w; } else line = t; }
  x.fillText(line, W / 2, y); x.globalAlpha = 1;
  if (c.rows) c.rows.forEach((r, i) => {
    const ry = 1300 + i * 120; x.fillStyle = 'rgba(255,255,255,0.18)'; x.beginPath(); x.roundRect ? x.roundRect(120, ry, W - 240, 92, 24) : x.rect(120, ry, W - 240, 92); x.fill();
    x.fillStyle = '#fff'; x.font = `700 40px ${F}`; x.textAlign = 'left'; x.fillText(r[0], 160, ry + 60); x.textAlign = 'right'; x.fillText(r[1], W - 160, ry + 60); x.textAlign = 'center';
  });
  x.globalAlpha = 0.9; x.font = `800 40px ${F}`; x.fillText('✦ COMPAREKART', W / 2, 1810); x.globalAlpha = 1;
  return cv;
}
/* Where each button goes. A website may open these apps, but it is not allowed to put the
   picture into the story itself, so we save the picture first and the person picks it. */
const STORY_APPS = {
  instagram: { name: 'Instagram', ios: 'instagram://story-camera', android: 'intent://story-camera#Intent;scheme=instagram;package=com.instagram.android;', web: 'https://www.instagram.com/',
    phone: 'In the story camera, open your gallery (bottom left) and pick the CompareKart picture.',
    desk: 'Instagram only lets you post stories from the phone app. Send the saved picture to your phone, or open this page on your phone.' },
  whatsapp: { name: 'WhatsApp', ios: 'whatsapp://', android: 'intent://send#Intent;scheme=whatsapp;package=com.whatsapp;', web: 'https://web.whatsapp.com/',
    phone: 'Go to Updates → My status, then pick the CompareKart picture.', desk: 'Open the Status tab, add a photo and pick the picture from Downloads.' },
  facebook: { name: 'Facebook', ios: 'fb://', android: 'intent://www.facebook.com/stories/create/#Intent;scheme=https;package=com.facebook.katana;', web: 'https://www.facebook.com/stories/create/',
    phone: 'Tap Create story, then pick the CompareKart picture.', desk: 'Choose “Create a photo story” and pick the picture from Downloads.' },
};
const IS_ANDROID = /android/i.test(navigator.userAgent), IS_IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function storyFile() {
  // Built in one go (no waiting), because browsers only open apps directly after a tap
  const bin = atob(drawCard(storyCards[storyIdx]).toDataURL('image/png').split(',')[1]), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new File([bytes], 'comparekart-wrapped.png', { type: 'image/png' });
}
function saveStory(file) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
function openStoryApp(app) {
  if (IS_ANDROID) { location.href = app.android + 'S.browser_fallback_url=' + encodeURIComponent(app.web) + ';end'; return; }
  if (IS_IOS) {
    location.href = app.ios;
    setTimeout(() => { if (!document.hidden) location.href = app.web; }, 2000); // app not installed
    return;
  }
  window.open(app.web, '_blank', 'noopener');
}
async function shareStory(kind) {
  if (!storyCards[storyIdx]) return;
  clearTimeout(storyTimer); // keep this card on screen while sharing
  const file = storyFile();
  if (kind === 'sheet') {
    const saved = wrappedCards().cards[1].v, text = `I've saved ${saved} with CompareKart 🛒 ${SITE_URL}`;
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'My CompareKart Savings Wrapped', text }); } catch (e) { if (e.name !== 'AbortError') toast('Sharing did not work — try Save image'); }
    } else { saveStory(file); toast('This browser has no share menu, so the image was saved instead'); }
    return;
  }
  saveStory(file);
  const app = STORY_APPS[kind];
  if (!app) { toast('Image saved ✔'); return; }
  const phone = IS_ANDROID || IS_IOS;
  $('shareHint').innerHTML = `✅ Picture saved. Opening ${app.name}…<br><b>Next:</b> ${phone ? app.phone : app.desk}<br><a href="${app.web}" target="_blank" rel="noopener">${app.name} didn't open? Tap here</a>`;
  if (phone) setTimeout(() => openStoryApp(app), 700); else openStoryApp(app); // give phones a moment to save first
}

/* ---------------- Init ---------------- */
function init() {
  onSpeedChange = () => { rerenderAll(); if ($('voiceResult').innerHTML) runVoiceCart(true); };
  $('darkModeBtn').textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  TABS.forEach(t => $('tab-' + t).addEventListener('click', () => showTab(t)));
  $('cmpChips').innerHTML = SUGGEST.map(s => `<button class="chip" onclick="$('cmpInput').value='${s}';runCompare()">${s}</button>`).join('') + '<button class="chip" onclick="compareAll()">✨ Show all products</button>';
  $('cmpInput').addEventListener('keydown', e => { if (e.key === 'Enter') runCompare(); });
  $('pinInput').addEventListener('keydown', e => { if (e.key === 'Enter') savePincode(); });
  $('imgFile').addEventListener('change', e => handleFile(e.target.files[0]));
  document.addEventListener('paste', e => { // Ctrl+V a copied picture on the photo tab
    const f = [...(e.clipboardData ? e.clipboardData.files : [])].find(x => x.type.startsWith('image/'));
    if (f && !$('panel-image').hidden) { e.preventDefault(); handleFile(f); }
  });
  const dz = $('dropZone');
  ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, e => { e.preventDefault(); dz.classList.remove('drag'); }));
  dz.addEventListener('drop', e => handleFile(e.dataTransfer.files[0]));
  if (location.hash.startsWith('#fam=')) importFamily(location.hash);
  seedMembers(); renderPinStatus(); renderProfiles(); renderFamily(); renderAdvisorStatic(); initVoice();
  const h = location.hash.replace('#', '');
  showTab(h.startsWith('fam=') ? 'family' : h || 'compare');
  const q = new URLSearchParams(location.search).get('q');
  if (q) { $('cmpInput').value = q; runCompare(false, store.get('speed', null) !== null); }
}
init();
