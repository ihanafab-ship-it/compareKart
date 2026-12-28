/* ==========================================================
   CompareKart — works out a category, sample price and photo
   for ANY product name. Used by index.html and smart-shop.html.
   Prices are estimates for the demo, not live prices.
   ========================================================== */
window.CK = (function () {
  /* word: [category, typical price ₹, emoji, photo]
     photo = a Wikipedia article title, a full https: address, an Unsplash id starting with "photo-",
   or '' to always show the emoji */
  const WORDS = {
    // Food & grocery
    'milk': ['grocery', 60, '🥛', 'photo-1563636619-e9143da7973b'], 'bread': ['grocery', 45, '🍞', 'photo-1509440159596-0249088772ff'],
    'egg': ['grocery', 90, '🥚', 'photo-1582722872445-44dc5f7e3c8f'], 'butter': ['grocery', 58, '🧈', 'photo-1589985270826-4b7bb135bc9d'],
    'peanut butter': ['grocery', 180, '🥜', 'Peanut butter'], 'cheese': ['grocery', 130, '🧀', 'Cheese'], 'paneer': ['grocery', 95, '🧀', 'Paneer'],
    'curd': ['grocery', 40, '🥣', 'Dahi (curd)'], 'yogurt': ['grocery', 45, '🥣', 'Yogurt'], 'ghee': ['grocery', 330, '🫙', 'Ghee'],
    'rice': ['grocery', 120, '🍚', 'White rice'], 'atta': ['grocery', 240, '🌾', 'Atta (flour)'], 'flour': ['grocery', 60, '🌾', 'Flour'],
    'dal': ['grocery', 140, '🫘', 'Dal'], 'sugar': ['grocery', 48, '🍬', 'Sugar'], 'salt': ['grocery', 25, '🧂', 'Salt'], 'oil': ['grocery', 160, '🫗', 'Cooking oil'],
    'tea': ['grocery', 150, '🍵', 'Masala chai'], 'coffee': ['grocery', 220, '☕', 'Coffee'], 'cold coffee': ['grocery', 45, '🥤', 'photo-1461023058943-07fcbe16d735'],
    'juice': ['grocery', 110, '🧃', 'Juice'], 'water': ['grocery', 20, '💧', 'Bottled water'], 'cola': ['grocery', 40, '🥤', 'Cola'], 'coke': ['grocery', 40, '🥤', 'Coca-Cola'],
    'chips': ['grocery', 20, '🍟', 'Potato chips'], 'biscuit': ['grocery', 30, '🍪', 'Biscuit'], 'cookie': ['grocery', 45, '🍪', 'Cookie'],
    'chocolate': ['grocery', 80, '🍫', 'Chocolate bar'], 'ice cream': ['grocery', 150, '🍨', 'Ice cream'], 'cake': ['grocery', 350, '🍰', 'Cake'],
    'noodles': ['grocery', 58, '🍜', 'photo-1612929633738-8fe44f7ec841'], 'pasta': ['grocery', 90, '🍝', 'Pasta'], 'ketchup': ['grocery', 110, '🍅', 'Ketchup'],
    'jam': ['grocery', 120, '🍓', 'Fruit preserves'], 'honey': ['grocery', 200, '🍯', 'Honey'], 'oats': ['grocery', 170, '🥣', 'Oatmeal'], 'cereal': ['grocery', 190, '🥣', 'Breakfast cereal'],
    'almonds': ['grocery', 420, '🌰', 'Almond'], 'cashew': ['grocery', 450, '🌰', 'Cashew'], 'popcorn': ['grocery', 40, '🍿', 'Popcorn'], 'pizza': ['grocery', 250, '🍕', 'Pizza'],
    'chicken': ['grocery', 180, '🍗', 'photo-1604503468506-a8da13d82791'], 'fish': ['grocery', 320, '🐟', 'Fish as food'], 'masala': ['grocery', 85, '🌶️', 'photo-1596040033229-a9821ebd058d'],
    'apple': ['grocery', 155, '🍎', 'Apple'], 'banana': ['grocery', 50, '🍌', 'Banana'], 'mango': ['grocery', 180, '🥭', 'Mango'], 'orange': ['grocery', 110, '🍊', 'Orange (fruit)'],
    'grapes': ['grocery', 90, '🍇', 'Grape'], 'pineapple': ['grocery', 80, '🍍', 'Pineapple'], 'watermelon': ['grocery', 60, '🍉', 'Watermelon'], 'strawberry': ['grocery', 120, '🍓', 'Strawberry'],
    'lemon': ['grocery', 30, '🍋', 'Lemon'], 'potato': ['grocery', 32, '🥔', 'Potato'], 'tomato': ['grocery', 27, '🍅', 'photo-1546094096-0df4bcaaa337'],
    'onion': ['grocery', 42, '🧅', 'photo-1618512496248-a07fe83aa8cb'], 'carrot': ['grocery', 45, '🥕', 'Carrot'], 'cucumber': ['grocery', 35, '🥒', 'Cucumber'],
    'spinach': ['grocery', 25, '🥬', 'Spinach'], 'cabbage': ['grocery', 30, '🥬', 'Cabbage'], 'cauliflower': ['grocery', 40, '🥦', 'Cauliflower'], 'capsicum': ['grocery', 45, '🫑', 'Bell pepper'],
    'garlic': ['grocery', 50, '🧄', 'Garlic'], 'ginger': ['grocery', 35, '🫚', 'Ginger'], 'eggplant': ['grocery', 40, '🍆', 'Eggplant'],
    // Home & personal care (quick-commerce apps stock these too)
    'shampoo': ['beauty', 380, '🧴', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Shampoo_Bottle_made_of_PLA-Blend_Bio-Flex.jpg/330px-Shampoo_Bottle_made_of_PLA-Blend_Bio-Flex.jpg'], 'conditioner': ['beauty', 320, '🧴', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Gee_Your_Hair_Smells_Terrific.jpg/330px-Gee_Your_Hair_Smells_Terrific.jpg'], 'soap': ['beauty', 45, '🧼', 'Soap'],
    'face wash': ['beauty', 220, '🧴', ''], 'facewash': ['beauty', 220, '🧴', ''], 'sunscreen': ['beauty', 450, '🧴', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/LRP_sunscreen_bottle.jpg/330px-LRP_sunscreen_bottle.jpg'],
    'moisturiser': ['beauty', 300, '🧴', 'Moisturizer'], 'moisturizer': ['beauty', 300, '🧴', 'Moisturizer'], 'face cream': ['beauty', 280, '🧴', 'Cream (pharmacy)'],
    'toothpaste': ['beauty', 95, '🪥', 'Toothpaste'], 'toothbrush': ['beauty', 60, '🪥', 'Toothbrush'], 'deodorant': ['beauty', 210, '🧴', 'Deodorant'],
    'lipstick': ['beauty', 550, '💄', 'photo-1586495777744-4413f21062fa'], 'foundation': ['beauty', 500, '💄', 'photo-1512496015851-a90fb38ba796'],
    'kajal': ['beauty', 180, '👁️', 'Kohl (cosmetics)'], 'nail polish': ['beauty', 150, '💅', 'Nail polish'], 'hair oil': ['beauty', 160, '🧴', ''],
    'detergent': ['home', 230, '🧺', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Liquid_detergent.JPG/330px-Liquid_detergent.JPG'], 'dish soap': ['home', 110, '🧽', 'Dishwashing liquid'], 'tissue': ['home', 80, '🧻', 'Facial tissue'],
    'toilet paper': ['home', 120, '🧻', 'Toilet paper'], 'diapers': ['home', 550, '👶', 'Diaper'], 'battery': ['home', 80, '🔋', 'Electric battery'],
    'candle': ['home', 150, '🕯️', 'Candle'], 'pen': ['home', 50, '🖊️', 'Ballpoint pen'], 'pencil': ['home', 40, '✏️', 'Pencil'], 'notebook': ['home', 80, '📓', 'Notebook'],
    // Electronics
    'phone': ['electronics', 17999, '📱', 'Smartphone'], 'mobile': ['electronics', 17999, '📱', 'Smartphone'], 'iphone': ['electronics', 62999, '📱', 'IPhone'],
    'laptop': ['electronics', 52999, '💻', 'Laptop'], 'macbook': ['electronics', 94999, '💻', 'MacBook'], 'tablet': ['electronics', 18999, '📱', 'Tablet computer'], 'ipad': ['electronics', 34999, '📱', 'IPad'],
    'tv': ['electronics', 24999, '📺', 'Smart TV'], 'television': ['electronics', 24999, '📺', 'Smart TV'], 'camera': ['electronics', 38999, '📷', 'Camera'],
    'headphones': ['electronics', 1499, '🎧', 'Headphones'], 'earphones': ['electronics', 599, '🎧', 'Headphones'], 'earbuds': ['electronics', 1099, '🎧', 'photo-1590658268037-6bf12165a8df'], 'airpods': ['electronics', 11999, '🎧', 'AirPods'],
    'speaker': ['electronics', 1799, '🔊', 'Wireless speaker'], 'smartwatch': ['electronics', 2399, '⌚', 'photo-1546868871-7041f2a55e12'], 'apple watch': ['electronics', 39999, '⌚', 'Apple Watch'],
    'mouse': ['electronics', 599, '🖱️', 'Computer mouse'], 'keyboard': ['electronics', 999, '⌨️', 'Computer keyboard'], 'monitor': ['electronics', 9999, '🖥️', 'Computer monitor'],
    'printer': ['electronics', 8999, '🖨️', 'Printer (computing)'], 'power bank': ['electronics', 1299, '🔋', 'Battery pack'], 'charger': ['electronics', 699, '🔌', 'Battery charger'],
    'phone charger': ['electronics', 699, '🔌', 'AC adapter'], 'cable': ['electronics', 249, '🔌', 'photo-1583863788434-e58a36330cf0'], 'pendrive': ['electronics', 499, '💾', 'USB flash drive'], 'pen drive': ['electronics', 499, '💾', 'USB flash drive'],
    'playstation': ['electronics', 49999, '🎮', 'PlayStation 5'], 'xbox': ['electronics', 49999, '🎮', 'Xbox Series X and Series S'], 'router': ['electronics', 1499, '📶', 'Wireless router'],
    'fridge': ['electronics', 24999, '🧊', 'Refrigerator'], 'refrigerator': ['electronics', 24999, '🧊', 'Refrigerator'], 'washing machine': ['electronics', 18999, '🧺', 'Washing machine'],
    'microwave': ['electronics', 7999, '🍲', 'Microwave oven'], 'mixer': ['electronics', 2999, '🥤', 'Blender'], 'fan': ['electronics', 1999, '🌀', 'Ceiling fan'], 'iron': ['electronics', 999, '👔', 'Clothes iron'], 'bulb': ['electronics', 120, '💡', 'LED lamp'],
    // Fashion & jewellery
    'shoes': ['fashion', 1999, '👟', 'photo-1542291026-7eec264c27ff'], 'shoe': ['fashion', 1999, '👟', 'photo-1542291026-7eec264c27ff'], 'sneaker': ['fashion', 2299, '👟', 'photo-1549298916-b41d501d3772'],
    'sandal': ['fashion', 799, '👡', 'Sandal'], 'boots': ['fashion', 2499, '🥾', 'Boot'], 'slippers': ['fashion', 349, '🩴', 'Flip-flops'], 'heels': ['fashion', 1499, '👠', 'High-heeled shoe'],
    'jeans': ['fashion', 1499, '👖', 'photo-1542272604-787c3835535d'], 't-shirt': ['fashion', 549, '👕', 'photo-1521572163474-6864f9cf17ab'], 'tshirt': ['fashion', 549, '👕', 'photo-1521572163474-6864f9cf17ab'],
    'shirt': ['fashion', 999, '👔', 'Dress shirt'], 'jacket': ['fashion', 2199, '🧥', 'photo-1551028719-00167b16eac5'], 'hoodie': ['fashion', 1299, '🧥', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Hoodie_m7agar.jpg/330px-Hoodie_m7agar.jpg'], 'sweater': ['fashion', 1199, '🧶', 'Sweater'],
    'dress': ['fashion', 1399, '👗', 'Dress'], 'kurta': ['fashion', 899, '👘', 'Kurta'], 'saree': ['fashion', 1599, '🥻', 'Sari'], 'skirt': ['fashion', 799, '👗', 'Skirt'], 'trousers': ['fashion', 1199, '👖', 'Trousers'], 'shorts': ['fashion', 599, '🩳', 'Shorts'],
    'socks': ['fashion', 199, '🧦', 'Sock'], 'cap': ['fashion', 399, '🧢', 'Baseball cap'], 'belt': ['fashion', 499, '👔', 'Belt (clothing)'], 'wallet': ['fashion', 699, '👛', 'Wallet'],
    'sunglasses': ['fashion', 999, '🕶️', 'Sunglasses'], 'watch': ['fashion', 1695, '⌚', 'photo-1524592094714-0f0654e20314'], 'perfume': ['beauty-general', 799, '🌸', 'Eau de Cologne'],
    'bag': ['fashion', 1199, '👜', 'Handbag'], 'handbag': ['fashion', 1399, '👜', 'Handbag'], 'backpack': ['fashion', 1299, '🎒', 'Backpack'], 'suitcase': ['fashion', 3499, '🧳', 'Suitcase'],
    'earring': ['jewelry', 699, '💍', 'photo-1535632066927-ab7c9ab60908'], 'necklace': ['jewelry', 999, '📿', 'photo-1515562141207-7a88fb7ce338'], 'ring': ['jewelry', 899, '💍', 'Ring (jewellery)'], 'bracelet': ['jewelry', 799, '📿', 'Bracelet'],
    // Home, sport & hobbies (marketplaces only)
    'water bottle': ['home-general', 340, '🍶', 'Water bottle'], 'waterbottle': ['home-general', 340, '🍶', 'Water bottle'], 'lunch box': ['home-general', 399, '🍱', 'Lunchbox'], 'pressure cooker': ['home-general', 1899, '🍲', 'Pressure cooker'],
    'frying pan': ['home-general', 899, '🍳', 'Frying pan'], 'mug': ['home-general', 249, '☕', 'Mug'], 'knife': ['home-general', 299, '🔪', 'Kitchen knife'],
    'chair': ['home-general', 3499, '🪑', 'Office chair'], 'table': ['home-general', 4499, '🪑', 'Table (furniture)'], 'sofa': ['home-general', 15999, '🛋️', 'Couch'], 'bed': ['home-general', 13999, '🛏️', 'Bed'], 'mattress': ['home-general', 7999, '🛏️', 'Mattress'],
    'pillow': ['home-general', 399, '🛏️', 'Pillow'], 'bedsheet': ['home-general', 699, '🛏️', 'Bed sheet'], 'towel': ['home-general', 349, '🧖', 'Towel'], 'curtain': ['home-general', 799, '🪟', 'Curtain'], 'lamp': ['home-general', 899, '💡', 'Electric light'],
    'book': ['home-general', 350, '📚', 'Book'], 'toy': ['home-general', 499, '🧸', 'Toy'], 'teddy bear': ['home-general', 599, '🧸', 'Teddy bear'], 'lego': ['home-general', 1999, '🧱', 'Lego'], 'umbrella': ['home-general', 449, '☂️', 'Umbrella'],
    'bicycle': ['home-general', 8999, '🚲', 'Bicycle'], 'cycle': ['home-general', 8999, '🚲', 'Bicycle'], 'cricket bat': ['home-general', 1499, '🏏', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Kashmir_willow_Cricket_Bat.jpg/330px-Kashmir_willow_Cricket_Bat.jpg'], 'football': ['home-general', 599, '⚽', 'Ball (association football)'],
    'badminton racket': ['home-general', 799, '🏸', 'Badminton'], 'yoga mat': ['home-general', 599, '🧘', 'Yoga mat'], 'dumbbells': ['home-general', 1299, '🏋️', 'Dumbbell'], 'guitar': ['home-general', 4999, '🎸', 'Guitar'],
  };
  const QUICK = ['Blinkit', 'Zepto', 'Instamart', 'BigBasket'], MARKET = ['Amazon', 'Flipkart'];
  // Words that describe a product without making it a different product
  const PLAIN = new Set('fresh new best good cheap cheapest nice big small large medium local full toned pure white black red blue green pink brown grey gray men mens women womens boys girls kids ladies wireless bluetooth casual sports running a an the of my some pack packet bottle box'.split(' '));

  const norm = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/\s+/g, ' ').trim();
  const rxEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const byLength = Object.keys(WORDS).sort((a, b) => b.length - a.length);
  const wordRx = byLength.map(w => [w, new RegExp('(?:^|[^a-z0-9])' + rxEsc(w) + '(?:s|es)?(?:[^a-z0-9]|$)'), new RegExp('(?:^|[^a-z0-9])' + rxEsc(w) + '(?:s|es)?$')]);
  function hash(s) { let h = 7; for (const c of s) h = (h * 31 + c.codePointAt(0)) >>> 0; return h; }

  /* Remove "2 kg", "500 ml", "under ₹300", "for men" so only the product name is left */
  function clean(text) {
    return norm(text)
      .replace(/\b(?:under|below|less than|within|up ?to)\s*(?:₹|rs\.?|inr)?\s*[\d,]+.*$/, ' ')
      .replace(/\bfor (?:men|women|boys|girls|kids|me|my \w+)\b/g, ' ')
      .replace(/\b\d+(?:\.\d+)?\s*(?:kg|kgs|g|gm|gms|grams?|ml|l|litres?|liters?|pcs|pieces?|packs?|packets?)\b/g, ' ')
      .replace(/^\s*(?:packs?|packets?|bottles?|box(?:es)?|cans?|kgs?|kilos?|litres?|liters?|pieces?)\s+(?:of\s+)?/, '')
      .replace(/\s+/g, ' ').trim();
  }
  /* True when `text` really means `word` (so "fresh milk" is milk, but "milkshake", "eggplant" or "apple watch" are not) */
  function means(text, word, extraWords) {
    const t = ' ' + clean(text) + ' ', w = norm(word);
    const m = t.match(new RegExp('[^a-z0-9]' + rxEsc(w) + '(?:s|es)?(?=[^a-z0-9])'));
    if (!m) return false;
    const extra = new Set(norm(extraWords || '').split(/[^a-z0-9]+/));
    return t.replace(m[0], ' ').split(/[^\p{L}\p{N}]+/u).filter(Boolean).every(x => PLAIN.has(x) || extra.has(x));
  }
  function describe(name) {
    const t = clean(name) || norm(name);
    const hit = wordRx.find(r => r[2].test(t)) || wordRx.find(r => r[1].test(t));
    if (!hit) return { word: null, category: 'home', quick: true, base: 40 + hash(t) % 900, emoji: '🛍️', photo: null };
    const [cat, base, emoji, photo] = WORDS[hit[0]], general = cat.endsWith('-general'), category = cat.replace('-general', '');
    return { word: hit[0], category, base, emoji, photo, quick: !general && !['electronics', 'fashion', 'jewelry'].includes(category) };
  }
  /* Sample prices per app. The same name always gives the same prices. */
  function estimate(name) {
    const d = describe(name), t = clean(name) || norm(name), out = {};
    const base = d.word && d.word !== t ? d.base * (0.9 + hash(t) % 30 / 100) : d.base;
    (d.quick ? QUICK.concat(MARKET) : MARKET).forEach(app => { out[app] = Math.max(5, Math.round(base * (0.93 + hash(app + t) % 15 / 100))); });
    return out;
  }

  /* ---------- Photos ---------- */
  let cache = {}; try { cache = JSON.parse(localStorage.getItem('ck_photos') || '{}') || {}; } catch (e) {}
  const pending = {};
  const API = 'https://en.wikipedia.org/w/api.php?format=json&origin=*&action=query&prop=pageimages&piprop=thumbnail&pithumbsize=320&redirects=1';
  async function ask(query) {
    const r = await fetch(API + query); if (!r.ok) throw new Error('photo lookup failed');
    const j = await r.json(); return Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  }
  const byTitle = async t => (await ask('&titles=' + encodeURIComponent(t)))[0];
  async function lookup(name) {
    const d = describe(name), t = clean(name) || norm(name), exact = d.word && means(t, d.word);
    if (d.word && !d.photo) return ''; // no good photo known: keep the icon
    if (d.photo && d.photo.startsWith('https:')) return d.photo;
    if (d.photo && d.photo.startsWith('photo-')) return `https://images.unsplash.com/${d.photo}?w=400&auto=format&fit=crop&q=70`;
    if (exact) { const p = await byTitle(d.photo); if (p && p.thumbnail) return p.thumbnail.source; }
    // Only accept a page whose title contains the last word typed, so "nike shoes" never shows Nike's office
    const last = t.split(' ').pop().replace(/(es|s)$/, ''), fits = p => p && p.thumbnail && p.title.toLowerCase().includes(last);
    const p1 = await byTitle(t); if (fits(p1)) return p1.thumbnail.source;
    if (d.photo) { const p = await byTitle(d.photo); if (p && p.thumbnail) return p.thumbnail.source; }
    const found = (await ask('&generator=search&gsrlimit=6&gsrsearch=' + encodeURIComponent(t))).find(fits);
    return found ? found.thumbnail.source : '';
  }
  function photo(name) {
    const k = clean(name) || norm(name);
    if (k in cache) return Promise.resolve(cache[k]);
    return pending[k] || (pending[k] = lookup(name).then(u => {
      if (Object.keys(cache).length > 400) cache = {};
      cache[k] = u; try { localStorage.setItem('ck_photos', JSON.stringify(cache)); } catch (e) {}
      return u;
    }).catch(() => '').finally(() => { delete pending[k]; }));
  }
  /* Put a photo in every element with data-ck-photo="product name". The emoji inside stays if there is no photo. */
  function fillPhotos(root) {
    (root || document).querySelectorAll('[data-ck-photo]').forEach(el => {
      if (el.querySelector('img')) return;
      photo(el.dataset.ckPhoto).then(u => {
        if (!u || el.querySelector('img')) return;
        const i = new Image(); i.alt = el.dataset.ckPhoto; i.onerror = () => i.remove(); i.src = u; el.appendChild(i);
      });
    });
  }

  /* "milk, bread and shampoo" → ['milk', 'bread', 'shampoo'] */
  const splitList = text => String(text).split(/,|;|\n|\band\b|\bvs\.?\b|&/i).map(s => s.trim()).filter(Boolean);
  const title = s => { s = String(s).trim().slice(0, 60); return s.charAt(0).toUpperCase() + s.slice(1); };

  return { words: byLength, hash, clean, means, describe, estimate, photo, fillPhotos, splitList, title, rxEsc };
})();
