/* ==========================================================
   CompareKart — Demo Catalogue (mock data, no live APIs)
   ========================================================== */
const U = id => `https://images.unsplash.com/${id}?w=400&auto=format&fit=crop&q=70`;

/* Pincode → delivery zone. Quick-commerce apps only deliver in metro zones. */
const ZONES = {
  A: { city: 'Delhi NCR', prefixes: ['11', '12', '20'] },
  B: { city: 'Mumbai',    prefixes: ['40', '41'] },
  C: { city: 'Bengaluru', prefixes: ['56'] },
};
function zoneFor(pin) {
  if (!/^\d{6}$/.test(pin || '')) return null;
  for (const [z, d] of Object.entries(ZONES)) if (d.prefixes.some(p => pin.startsWith(p))) return { zone: z, city: d.city };
  return { zone: 'X', city: 'your area' }; // outside metros: marketplaces only
}

/* quick = delivers only in metro zones · fast = arrives the same day */
const APPS = {
  Blinkit:   { color: '#F8CB46', icon: '⚡', eta: '10 min', fee: 30, freeAbove: 199, quick: true, fast: true },
  Zepto:     { color: '#7B2CBF', icon: '🟣', eta: '10 min', fee: 35, freeAbove: 249, quick: true, fast: true },
  Instamart: { color: '#FC8019', icon: '🧡', eta: '15 min', fee: 30, freeAbove: 199, quick: true, fast: true },
  BigBasket: { color: '#84C225', icon: '🌿', eta: '2 hrs',  fee: 40, freeAbove: 300, quick: true, fast: true },
  'Amazon Now': { color: '#C45500', icon: '🚀', eta: '15 min', fee: 30, freeAbove: 199, quick: true, fast: true },
  Milkbasket: { color: '#0A7CC4', icon: '🥛', eta: 'by 7 am tomorrow', fee: 10, freeAbove: 149, quick: true, fast: false, zones: ['A', 'C'] },
  Amazon:    { color: '#FF9900', icon: '🟡', eta: '1-2 days', fee: 40, freeAbove: 499, quick: false, fast: false },
  Meesho:    { color: '#9F2089', icon: '🛍️', eta: '3-5 days', fee: 0, freeAbove: 0, quick: false, fast: false },
  Nykaa:     { color: '#E80071', icon: '💄', eta: '2-3 days', fee: 70, freeAbove: 299, quick: false, fast: false },
  Myntra:    { color: '#F13AB1', icon: '👗', eta: '2-3 days', fee: 49, freeAbove: 799, quick: false, fast: false },
  Flipkart:  { color: '#2874F0', icon: '🔵', eta: '2-3 days', fee: 40, freeAbove: 499, quick: false, fast: false },
};

/* Bank cards & memberships used by the Family List auto-assigner */
const CARD_OFFERS = {
  'HDFC Millennia': { Amazon: 5, Flipkart: 5, Zepto: 5 },
  'SBI Cashback':   { Blinkit: 5, Zepto: 5, Instamart: 5, BigBasket: 5, Amazon: 5, Flipkart: 5, 'Amazon Now': 5, Milkbasket: 5, Meesho: 5, Nykaa: 5, Myntra: 5 },
  'Axis Flipkart':  { Flipkart: 7.5, Instamart: 4 },
  'ICICI Amazon Pay': { Amazon: 5 },
  'Swiggy HDFC':    { Instamart: 10 },
};
const PASSES = {
  'Zepto Pass': 'Zepto', 'Swiggy One': 'Instamart', 'Amazon Prime': 'Amazon',
  'Flipkart VIP': 'Flipkart', 'BB Star': 'BigBasket', 'Blinkit Plus': 'Blinkit',
};

const ALL = ['A', 'B', 'C'];
const EVERY = ['A', 'B', 'C', 'X'];

/* category: grocery | fashion | beauty | jewelry | electronics
   styled: true → always show images + brand for every option (user picks by style)
   sized:  'shoe' | 'cloth' | 'waist' → size quiz required, out-of-size items hidden */
const CATALOG = {
  milk: { label: 'Milk (1 L)', category: 'grocery', syn: ['milk', 'doodh'], offers: [
    { app: 'Blinkit', brand: 'Amul Taaza', price: 68, zones: ALL, img: U('photo-1563636619-e9143da7973b') },
    { app: 'Zepto', brand: 'Mother Dairy', price: 66, zones: ALL, img: U('photo-1550583724-b2692b85b150') },
    { app: 'Instamart', brand: 'Nandini', price: 54, zones: ['C'], img: U('photo-1563636619-e9143da7973b') },
    { app: 'BigBasket', brand: 'Amul Gold', price: 72, zones: ALL, img: U('photo-1550583724-b2692b85b150') },
    { app: 'Amazon', brand: 'Amul Taaza (Tetra)', price: 77, zones: EVERY, img: U('photo-1563636619-e9143da7973b') },
  ]},
  bread: { label: 'Bread', category: 'grocery', syn: ['bread', 'pav'], offers: [
    { app: 'Blinkit', brand: 'Harvest Gold', price: 50, zones: ALL, img: U('photo-1509440159596-0249088772ff') },
    { app: 'Zepto', brand: 'Britannia', price: 45, zones: ALL, img: U('photo-1509440159596-0249088772ff') },
    { app: 'BigBasket', brand: 'Modern', price: 42, zones: ALL, img: U('photo-1509440159596-0249088772ff') },
  ]},
  eggs: { label: 'Eggs (12 pcs)', category: 'grocery', syn: ['egg', 'eggs', 'anda'], offers: [
    { app: 'Blinkit', brand: 'Farm Fresh', price: 96, zones: ALL, img: U('photo-1582722872445-44dc5f7e3c8f') },
    { app: 'Zepto', brand: 'Eggoz', price: 119, zones: ALL, img: U('photo-1582722872445-44dc5f7e3c8f') },
    { app: 'Instamart', brand: 'Country Delight', price: 104, zones: ALL, img: U('photo-1582722872445-44dc5f7e3c8f') },
  ]},
  chicken: { label: 'Chicken curry cut (500 g)', category: 'grocery', syn: ['chicken'], offers: [
    { app: 'Zepto', brand: 'Licious', price: 189, zones: ALL, img: U('photo-1604503468506-a8da13d82791') },
    { app: 'Blinkit', brand: 'FreshToHome', price: 179, zones: ALL, img: U('photo-1604503468506-a8da13d82791') },
    { app: 'BigBasket', brand: 'Fresho', price: 165, zones: ALL, img: U('photo-1604503468506-a8da13d82791') },
  ]},
  butter: { label: 'Butter (100 g)', category: 'grocery', syn: ['butter', 'makhan'], offers: [
    { app: 'Blinkit', brand: 'Amul', price: 58, zones: ALL, img: U('photo-1589985270826-4b7bb135bc9d') },
    { app: 'Zepto', brand: 'Mother Dairy', price: 57, zones: ALL, img: U('photo-1589985270826-4b7bb135bc9d') },
    { app: 'Instamart', brand: 'Amul', price: 57, zones: ALL, img: U('photo-1589985270826-4b7bb135bc9d') },
  ]},
  cream: { label: 'Fresh cream (200 ml)', category: 'grocery', syn: ['cream', 'malai'], offers: [
    { app: 'Blinkit', brand: 'Amul', price: 68, zones: ALL, img: U('photo-1563636619-e9143da7973b') },
    { app: 'Zepto', brand: 'Milky Mist', price: 65, zones: ALL, img: U('photo-1563636619-e9143da7973b') },
  ]},
  tomato: { label: 'Tomatoes (500 g)', category: 'grocery', syn: ['tomato', 'tomatoes', 'tamatar'], offers: [
    { app: 'Blinkit', brand: 'Fresh', price: 24, zones: ALL, img: U('photo-1546094096-0df4bcaaa337') },
    { app: 'Zepto', brand: 'Fresh', price: 21, zones: ALL, img: U('photo-1546094096-0df4bcaaa337') },
    { app: 'BigBasket', brand: 'Fresho', price: 19, zones: ALL, img: U('photo-1546094096-0df4bcaaa337') },
  ]},
  onion: { label: 'Onions (1 kg)', category: 'grocery', syn: ['onion', 'onions', 'pyaaz'], offers: [
    { app: 'Blinkit', brand: 'Fresh', price: 42, zones: ALL, img: U('photo-1618512496248-a07fe83aa8cb') },
    { app: 'Zepto', brand: 'Fresh', price: 39, zones: ALL, img: U('photo-1618512496248-a07fe83aa8cb') },
    { app: 'Instamart', brand: 'Fresh', price: 44, zones: ALL, img: U('photo-1618512496248-a07fe83aa8cb') },
  ]},
  garam_masala: { label: 'Garam masala (100 g)', category: 'grocery', syn: ['garam masala', 'masala'], offers: [
    { app: 'Blinkit', brand: 'MDH', price: 92, zones: ALL, img: U('photo-1596040033229-a9821ebd058d') },
    { app: 'Zepto', brand: 'Everest', price: 85, zones: ALL, img: U('photo-1596040033229-a9821ebd058d') },
    { app: 'Amazon', brand: 'Catch', price: 79, zones: EVERY, img: U('photo-1596040033229-a9821ebd058d') },
  ]},
  cold_coffee: { label: 'Cold coffee (200 ml)', category: 'grocery', syn: ['cold coffee', 'iced coffee'], offers: [
    { app: 'Blinkit', brand: 'Amul Kool Café', price: 30, zones: ALL, img: U('photo-1461023058943-07fcbe16d735') },
    { app: 'Zepto', brand: 'Sleepy Owl', price: 70, zones: ALL, img: U('photo-1461023058943-07fcbe16d735') },
    { app: 'Instamart', brand: 'Starbucks Frappuccino', price: 99, zones: ['A', 'B'], img: U('photo-1461023058943-07fcbe16d735') },
  ]},
  maggi: { label: 'Instant noodles (4-pack)', category: 'grocery', syn: ['maggi', 'noodles'], offers: [
    { app: 'Blinkit', brand: 'Maggi', price: 60, zones: ALL, img: U('photo-1612929633738-8fe44f7ec841') },
    { app: 'Zepto', brand: 'Yippee', price: 52, zones: ALL, img: U('photo-1612929633738-8fe44f7ec841') },
    { app: 'Instamart', brand: 'Maggi', price: 58, zones: ALL, img: U('photo-1612929633738-8fe44f7ec841') },
  ]},
  typec_cable: { label: 'Type-C cable (1 m)', category: 'electronics', syn: ['type-c cable', 'type c cable', 'usb c cable', 'charging cable', 'cable'], offers: [
    { app: 'Blinkit', brand: 'Portronics', price: 249, zones: ALL, img: U('photo-1583863788434-e58a36330cf0') },
    { app: 'Zepto', brand: 'Ambrane', price: 199, zones: ALL, img: U('photo-1583863788434-e58a36330cf0') },
    { app: 'Amazon', brand: 'Anker', price: 449, zones: EVERY, img: U('photo-1583863788434-e58a36330cf0') },
    { app: 'Flipkart', brand: 'boAt', price: 279, zones: EVERY, img: U('photo-1583863788434-e58a36330cf0') },
  ]},
  earbuds: { label: 'Wireless earbuds', category: 'electronics', styled: true, syn: ['earbuds', 'headphones', 'airpods'], offers: [
    { app: 'Amazon', brand: 'boAt Airdopes 141', price: 1099, zones: EVERY, img: U('photo-1590658268037-6bf12165a8df') },
    { app: 'Flipkart', brand: 'Noise Buds VS104', price: 999, zones: EVERY, img: U('photo-1606220588913-b3aacb4d2f46') },
    { app: 'Blinkit', brand: 'JBL Wave 200', price: 2499, zones: ALL, img: U('photo-1572569511254-d8f925fe2cbb') },
  ]},
  shoes: { label: 'Sneakers', category: 'fashion', styled: true, sized: 'shoe', syn: ['shoes', 'shoe', 'sneakers', 'sneaker', 'trainers'], offers: [
    { app: 'Blinkit', brand: 'Puma Smash v2 (white)', price: 2299, zones: ALL, sizes: ['UK 7', 'UK 8', 'UK 9'], img: U('photo-1549298916-b41d501d3772') },
    { app: 'Zepto', brand: 'Campus North Plus (grey)', price: 1499, zones: ALL, sizes: ['UK 6', 'UK 7', 'UK 9', 'UK 10'], img: U('photo-1608231387042-66d1773070a5') },
    { app: 'Amazon', brand: 'Nike Revolution 6 (red)', price: 3295, zones: EVERY, sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'], img: U('photo-1542291026-7eec264c27ff') },
    { app: 'Flipkart', brand: 'Bata Power (black)', price: 1199, zones: EVERY, sizes: ['UK 8', 'UK 10'], img: U('photo-1460353581641-37baddab0fa2') },
    { app: 'Amazon', brand: 'Vans Old Skool', price: 4999, zones: EVERY, sizes: ['UK 5', 'UK 6', 'UK 7', 'UK 8'], img: U('photo-1525966222134-fcfa99b8ae77') },
  ]},
  tshirt: { label: 'T-shirt', category: 'fashion', styled: true, sized: 'cloth', syn: ['t-shirt', 'tshirt', 't shirt', 'tee', 'tees'], offers: [
    { app: 'Flipkart', brand: 'Roadster oversized (white)', price: 399, zones: EVERY, sizes: ['S', 'XL'], img: U('photo-1521572163474-6864f9cf17ab') },
    { app: 'Amazon', brand: 'Allen Solly polo (navy)', price: 749, zones: EVERY, sizes: ['S', 'M', 'L', 'XL'], img: U('photo-1576566588028-4147f3842f27') },
    { app: 'Blinkit', brand: 'Jockey crew (black)', price: 549, zones: ALL, sizes: ['M', 'L'], img: U('photo-1503341504253-dff4815485f1') },
    { app: 'Zepto', brand: 'Bewakoof graphic tee', price: 449, zones: ALL, sizes: ['M', 'L', 'XXL'], img: U('photo-1583743814966-8936f5b7be1a') },
  ]},
  jeans: { label: 'Jeans', category: 'fashion', styled: true, sized: 'waist', syn: ['jeans', 'denim'], offers: [
    { app: 'Amazon', brand: "Levi's 511 slim", price: 1899, zones: EVERY, sizes: ['30', '32', '34'], img: U('photo-1542272604-787c3835535d') },
    { app: 'Flipkart', brand: 'Wrangler straight', price: 1299, zones: EVERY, sizes: ['28', '36'], img: U('photo-1541099649105-f69ad21f3246') },
    { app: 'Zepto', brand: 'Snitch baggy fit', price: 999, zones: ALL, sizes: ['30', '32'], img: U('photo-1475178626620-a4d074967452') },
  ]},
  jacket: { label: 'Jacket', category: 'fashion', styled: true, sized: 'cloth', syn: ['jacket', 'hoodie'], offers: [
    { app: 'Amazon', brand: 'Puma bomber', price: 2799, zones: EVERY, sizes: ['M', 'L', 'XL'], img: U('photo-1551028719-00167b16eac5') },
    { app: 'Flipkart', brand: 'HRX puffer', price: 1699, zones: EVERY, sizes: ['S', 'M'], img: U('photo-1544022613-e87ca75a784a') },
  ]},
  lipstick: { label: 'Lipstick', category: 'beauty', styled: true, syn: ['lipstick', 'lip colour', 'lip color'], offers: [
    { app: 'Blinkit', brand: 'Maybelline SuperStay Matte Ink', price: 649, zones: ALL, img: U('photo-1586495777744-4413f21062fa') },
    { app: 'Zepto', brand: 'Lakmé 9to5 (Scarlet Surge)', price: 499, zones: ALL, img: U('photo-1631214540553-ff044a3ff1ea') },
    { app: 'Amazon', brand: 'MAC Retro Matte (Ruby Woo)', price: 1950, zones: EVERY, img: U('photo-1599733589046-10c0057387a6') },
    { app: 'Flipkart', brand: 'Sugar Smudge Me Not', price: 599, zones: EVERY, img: U('photo-1625093742435-6fa192b6fb10') },
  ]},
  foundation: { label: 'Foundation', category: 'beauty', styled: true, syn: ['foundation', 'makeup', 'make up'], offers: [
    { app: 'Amazon', brand: 'Maybelline Fit Me Matte', price: 499, zones: EVERY, img: U('photo-1512496015851-a90fb38ba796') },
    { app: 'Blinkit', brand: 'Revlon ColorStay', price: 999, zones: ALL, img: U('photo-1631730486572-226d1f595f2f') },
    { app: 'Zepto', brand: 'Maybelline Fit Me Luminous', price: 549, zones: ALL, img: U('photo-1596462502278-27bfdc403348') },
  ]},
  earrings: { label: 'Earrings', category: 'jewelry', styled: true, syn: ['earrings', 'earring', 'jewelry', 'jewellery', 'jhumka'], offers: [
    { app: 'Amazon', brand: 'Giva silver studs', price: 1499, zones: EVERY, img: U('photo-1535632066927-ab7c9ab60908') },
    { app: 'Flipkart', brand: 'Zaveri Pearls jhumka', price: 449, zones: EVERY, img: U('photo-1599643478518-a784e5dc4c8f') },
    { app: 'Blinkit', brand: 'Salty gold hoops', price: 699, zones: ALL, img: U('photo-1630019852942-f89202989a59') },
  ]},
  necklace: { label: 'Necklace', category: 'jewelry', styled: true, syn: ['necklace', 'chain', 'pendant'], offers: [
    { app: 'Amazon', brand: 'Giva heart pendant', price: 1899, zones: EVERY, img: U('photo-1515562141207-7a88fb7ce338') },
    { app: 'Flipkart', brand: 'Sukkhi layered chain', price: 599, zones: EVERY, img: U('photo-1611652022419-a9419f74343d') },
  ]},
  watch: { label: 'Watch', category: 'fashion', styled: true, syn: ['watch', 'smartwatch'], offers: [
    { app: 'Amazon', brand: 'Fastrack analog', price: 1695, zones: EVERY, img: U('photo-1524592094714-0f0654e20314') },
    { app: 'Flipkart', brand: 'Noise ColorFit Pro', price: 1999, zones: EVERY, img: U('photo-1523275335684-37898b6baf30') },
    { app: 'Blinkit', brand: 'boAt Wave Call', price: 1299, zones: ALL, img: U('photo-1546868871-7041f2a55e12') },
  ]},
};

/* Voice / list recipe expansions */
const RECIPES = {
  'butter chicken': ['chicken', 'butter', 'cream', 'tomato', 'onion', 'garam_masala'],
  'breakfast': ['bread', 'eggs', 'milk', 'butter'],
  'maggi night': ['maggi', 'cold_coffee'],
};

/* Major Indian sale cycles (month is 0-based) — used by the Price Advisor */
const SALES = [
  { name: 'Republic Day Sale', apps: ['Amazon', 'Flipkart'], month: 0, day: 13, len: 6, cats: ['electronics', 'fashion', 'beauty'], drop: 22 },
  { name: 'Holi Savings Days', apps: ['Flipkart', 'Blinkit'], month: 2, day: 10, len: 4, cats: ['beauty', 'grocery'], drop: 12 },
  { name: 'End of Reason Sale (Myntra)', apps: ['Myntra'], month: 5, day: 1, len: 8, cats: ['fashion', 'jewelry', 'beauty'], drop: 45 },
  { name: 'Prime Day', apps: ['Amazon'], month: 6, day: 12, len: 2, cats: ['electronics', 'fashion'], drop: 28 },
  { name: 'Independence Day Sale', apps: ['Amazon', 'Flipkart'], month: 7, day: 5, len: 5, cats: ['electronics', 'fashion'], drop: 20 },
  { name: 'Big Billion Days', apps: ['Flipkart'], month: 8, day: 26, len: 8, cats: ['electronics', 'fashion', 'jewelry', 'beauty'], drop: 40 },
  { name: 'Great Indian Festival', apps: ['Amazon'], month: 8, day: 27, len: 10, cats: ['electronics', 'fashion', 'jewelry', 'beauty'], drop: 38 },
  { name: 'End of Reason Sale (Winter)', apps: ['Myntra'], month: 11, day: 12, len: 7, cats: ['fashion', 'jewelry', 'beauty'], drop: 45 },
];

function nextSaleFor(category, from = new Date()) {
  let best = null;
  for (const s of SALES) {
    if (!s.cats.includes(category)) continue;
    for (const yr of [from.getFullYear(), from.getFullYear() + 1]) {
      const start = new Date(yr, s.month, s.day), end = new Date(yr, s.month, s.day + s.len);
      if (end < from) continue;
      const days = Math.max(0, Math.ceil((start - from) / 864e5));
      if (!best || days < best.days) best = { ...s, start, days, live: start <= from };
      break;
    }
  }
  return best;
}

/* Deterministic 12-month price history with dips during past sales */
function priceHistory(key, offer, months = 12) {
  const item = CATALOG[key], now = new Date(), out = [];
  let seed = [...(key + offer.brand)].reduce((a, c) => a + c.charCodeAt(0), 0);
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 15);
    const sale = SALES.find(s => s.month === d.getMonth() && s.cats.includes(item.category));
    let p = offer.price * (0.97 + rnd() * 0.1);
    if (sale && item.category !== 'grocery') p = offer.price * (1 - sale.drop / 100);
    out.push({ label: d.toLocaleString('en-IN', { month: 'short' }), price: Math.round(i === 0 ? offer.price : p), sale: sale?.name });
  }
  return out;
}

function findItemKey(text) {
  const t = text.toLowerCase().trim();
  let best = null, bestLen = 0;
  for (const [k, v] of Object.entries(CATALOG)) for (const s of v.syn) {
    const re = new RegExp('(^|[^a-z0-9])' + s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es)?([^a-z0-9]|$)');
    if (re.test(t) && s.length > bestLen) { best = k; bestLen = s.length; }
  }
  return best;
}
