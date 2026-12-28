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
    'pillow': ['home-general', 399, '🛏️', 'Pillow'], 'bedsheet': ['home-general', 699, '🛏️', 'Bed sheet'], 'towel': ['home-general', 349, '🧖', 'Towel'], 'curtain': ['home-general', 799, '🪟', 'Curtain'], 'lamp': ['home-general', 899, '💡', ''],
    'book': ['home-general', 350, '📚', 'Book'], 'toy': ['home-general', 499, '🧸', 'Toy'], 'teddy bear': ['home-general', 599, '🧸', 'Teddy bear'], 'lego': ['home-general', 1999, '🧱', 'Lego'], 'umbrella': ['home-general', 449, '☂️', 'Umbrella'],
    'bicycle': ['home-general', 8999, '🚲', 'Bicycle'], 'cycle': ['home-general', 8999, '🚲', 'Bicycle'], 'cricket bat': ['home-general', 1499, '🏏', 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Kashmir_willow_Cricket_Bat.jpg/330px-Kashmir_willow_Cricket_Bat.jpg'], 'football': ['home-general', 599, '⚽', 'Ball (association football)'],
    'badminton racket': ['home-general', 799, '🏸', 'Badminton'], 'yoga mat': ['home-general', 599, '🧘', 'Yoga mat'], 'dumbbells': ['home-general', 1299, '🏋️', 'Dumbbell'], 
    'drone': ['electronics', 24999, '🚁', 'Unmanned aerial vehicle'], 'telescope': ['home-general', 5999, '🔭', 'Refracting telescope'], 'projector': ['electronics', 8999, '📽️', 'Video projector'],
    'hard disk': ['electronics', 4499, '💾', 'Hard disk drive'], 'ssd': ['electronics', 3999, '💾', 'Solid-state drive'], 'memory card': ['electronics', 599, '💾', 'SD card'], 'webcam': ['electronics', 1799, '📷', 'Webcam'], 'microphone': ['electronics', 1499, '🎤', 'Microphone'],
    'tripod': ['electronics', 999, '📷', 'Tripod (photography)'], 'calculator': ['electronics', 599, '🧮', 'Calculator'], 'graphics card': ['electronics', 29999, '🎮', 'Graphics card'], 'nintendo switch': ['electronics', 29999, '🎮', 'Nintendo Switch 2'],
    'air conditioner': ['electronics', 34999, '❄️', 'Air conditioning'], 'ac': ['electronics', 34999, '❄️', 'Air conditioning'], 'cooler': ['electronics', 6999, '❄️', 'Evaporative cooler'], 'heater': ['electronics', 1999, '🔥', 'Space heater'], 'geyser': ['electronics', 5999, '🚿', 'Water heating'],
    'vacuum cleaner': ['electronics', 5999, '🧹', 'Vacuum cleaner'], 'air fryer': ['electronics', 4999, '🍟', 'Air fryer'], 'kettle': ['electronics', 899, '🫖', 'Kettle'], 'toaster': ['electronics', 1499, '🍞', 'Toaster'], 'hair dryer': ['electronics', 1199, '💨', 'Hair dryer'], 'trimmer': ['electronics', 1199, '🪒', 'Hair clipper'],
    'scooter': ['home-general', 3499, '🛴', 'Kick scooter'], 'helmet': ['home-general', 1299, '⛑️', 'Motorcycle helmet'], 'skateboard': ['home-general', 1999, '🛹', 'Skateboard'], 'treadmill': ['home-general', 24999, '🏃', 'Treadmill'], 'tent': ['home-general', 2499, '⛺', 'Tent'],
    'basketball': ['home-general', 799, '🏀', 'Basketball (ball)'], 'tennis racket': ['home-general', 2499, '🎾', 'Racket (sports equipment)'], 'cricket ball': ['home-general', 399, '🏏', 'Cricket ball'], 'piano': ['home-general', 9999, '🎹', 'Digital piano'], 'violin': ['home-general', 4999, '🎻', 'Violin'],
    'blanket': ['home-general', 899, '🛏️', 'Blanket'], 'carpet': ['home-general', 1999, '🧶', 'Carpet'], 'clock': ['home-general', 699, '🕰️', 'Clock'], 'mirror': ['home-general', 999, '🪞', 'Mirror'], 'plant': ['home-general', 299, '🪴', 'Houseplant'], 'bucket': ['home-general', 299, '🪣', 'Bucket'],
    'stapler': ['home', 149, '📎', 'Stapler'], 'crayons': ['home', 120, '🖍️', 'Crayon'], 'dog food': ['home', 650, '🐶', 'Dog food'], 'cat food': ['home', 550, '🐱', 'Cat food'],
    'scarf': ['fashion', 499, '🧣', 'Scarf'], 'gloves': ['fashion', 399, '🧤', 'Glove'], 'tie': ['fashion', 499, '👔', 'Necktie'], 'suit': ['fashion', 5999, '🤵', 'Suit'], 'lehenga': ['fashion', 3999, '👗', 'Lehenga'], 'leggings': ['fashion', 399, '👖', 'Leggings'],
    'mascara': ['beauty', 399, '👁️', 'Mascara'], 'eyeliner': ['beauty', 299, '👁️', 'Eye liner'], 'body lotion': ['beauty', 280, '🧴', 'Lotion'], 'razor': ['beauty', 199, '🪒', 'Razor'],
    'kurkure': ['grocery', 20, '🍿', ''], 'bhujia': ['grocery', 90, '🍿', ''],
    'guitar': ['home-general', 4999, '🎸', 'Guitar'],
  };
  /* Which sites sell a kind of product. `general` = not everyday essentials. */
  function sellers(category, price, general, word) {
    const quick = ['Blinkit', 'Zepto', 'Instamart', 'Amazon Now'], market = ['Amazon', 'Flipkart'];
    if (category === 'grocery') return [...quick, 'BigBasket', 'Milkbasket', ...market];
    if (category === 'beauty') return [...quick, ...(general ? [] : ['BigBasket', 'Milkbasket']), ...market, 'Nykaa', 'Myntra', 'Meesho'];
    if (category === 'home' && !general) return [...quick, 'BigBasket', 'Milkbasket', ...market, 'Meesho'];
    if (category === 'fashion' || category === 'jewelry') return [...(price <= 2500 ? quick : []), ...market, 'Myntra', 'Nykaa', 'Meesho'];
    if (category === 'electronics' && ['phone', 'mobile', 'iphone', 'airpods', 'tablet', 'ipad'].includes(word)) return ['Blinkit', 'Instamart', 'Amazon Now', ...market, ...(price < 20000 ? ['Meesho'] : [])];
    return [...(price <= 3000 ? quick : []), ...market, ...(price <= 5000 ? ['Meesho'] : [])];
  }
  // Words that describe a product without making it a different product
  const PLAIN = new Set('fresh new best good cheap cheapest nice big small large medium local full toned pure white black red blue green pink brown grey gray men mens women womens boys girls kids ladies wireless bluetooth mobile smart android casual sports running a an the of my some pack packet bottle box'.split(' '));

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
  /* Brand and model names that never mention what the product is: "galaxy s24" is a phone */
  const MODELS = [
    [/\b(galaxy |samsung )?tab [as]?\d|\b(mi|xiaomi|redmi|oneplus|realme) pad\b/, 'tablet'],
    [/\bbuds\b|\bairdopes\b/, 'earbuds'], [/\b(ps ?[45])\b/, 'playstation'],
    [/\b(thinkpad|ideapad|vivobook|zenbook|inspiron|pavilion|aspire|chromebook|lenovo yoga|dell xps)\b/, 'laptop'],
    [/\b(galaxy|redmi|oneplus|one plus|realme|vivo|oppo|poco|moto|motorola|pixel|nothing phone|iqoo|infinix|tecno|xiaomi|nokia|samsung)\b/, 'phone'],
  ];
  const BRAND_PRICE = [[/\b(s2\d|z (fold|flip)|ultra|pro max)\b/, 3.6], [/\b(redmi|poco|realme|infinix|tecno|moto|nokia|narzo)\b/, 0.85], [/\b(oneplus|one plus|pixel|nothing|xiaomi)\b/, 2.2]];
  /* Any other product: which kind is it? [our category, typical price ₹, icon] for each group in product-types.js */
  const GROUPS = {
    'Animals & Pet Supplies': ['home', 399, '🐾'], 'Apparel & Accessories': ['fashion', 799, '👕'], 'Arts & Entertainment': ['home-general', 499, '🎨'], 'Baby & Toddler': ['home-general', 699, '🍼'],
    'Cameras & Optics': ['electronics', 2499, '📷'], 'Electronics': ['electronics', 1499, '🔌'], 'Food, Beverages & Tobacco': ['grocery', 99, '🛒'], 'Furniture': ['home-general', 3999, '🪑'],
    'Hardware': ['home-general', 499, '🔧'], 'Health & Beauty': ['beauty', 299, '🧴'], 'Home & Garden': ['home-general', 499, '🏠'], 'Luggage & Bags': ['fashion', 1499, '🧳'], 'Office Supplies': ['home', 149, '✏️'],
    'Religious & Ceremonial': ['home-general', 249, '🪔'], 'Sporting Goods': ['home-general', 799, '🏅'], 'Toys & Games': ['home-general', 299, '🧸'], 'Vehicles & Parts': ['home-general', 899, '🚗'],
  };
  const single = s => norm(s).replace(/(ss|us)$/, '$1 ').replace(/s$/, '').trim(), TYPES = new Map();
  for (const [g, list] of Object.entries(typeof PRODUCT_TYPES === 'undefined' ? {} : PRODUCT_TYPES)) for (const n of list.split('|')) if (GROUPS[g]) TYPES.set(single(n), g);
  function typeOf(t) { // the longest ending that is a known product: "blue camping tent" → "camping tent"
    const w = t.split(' ');
    for (let i = 0; i < w.length; i++) { const g = TYPES.get(single(w.slice(i).join(' '))); if (g) return { g, words: w.length - i }; }
    return null;
  }
  // "phone cover" is not a phone
  const EXTRA = /\b(?:covers?|cases?|holders?|stands?|straps?|pouch|stickers?|cleaners?|protectors?|keychains?|hooks?|racks?|organi[sz]ers?)$/;
  function describe(name) {
    const t = clean(name) || norm(name);
    let hit = wordRx.find(r => r[2].test(t));
    const type = hit ? null : typeOf(t), accessory = EXTRA.test(t);
    if (!hit && !accessory && !(type && type.words > 1)) hit = wordRx.find(r => r[1].test(t));
    if (!hit && !accessory && !(type && type.words > 1)) { const m = MODELS.find(x => x[0].test(t)); if (m) hit = [m[1]]; }
    if (!hit && (type || accessory)) {
      const [cat, base, emoji] = type ? GROUPS[type.g] : ['home-general', 249, '🛍️'];
      return { word: null, category: cat.replace('-general', ''), general: cat.endsWith('-general'), base: Math.round(base * (0.6 + hash(t) % 90 / 100)), emoji, photo: null };
    }
    if (!hit) return { word: null, category: 'home', general: false, base: 40 + hash(t) % 900, emoji: '🛍️', photo: null };
    const [cat, base, emoji, photo] = WORDS[hit[0]], general = cat.endsWith('-general'), category = cat.replace('-general', '');
    return { word: hit[0], category, base, emoji, photo, general };
  }
  /* Sample prices per app. The same name always gives the same prices. */
  function basePrice(name) {
    const d = describe(name), t = clean(name) || norm(name);
    const brand = d.word === 'phone' ? (BRAND_PRICE.find(b => b[0].test(t)) || [0, 1])[1] : 1;
    return d.word && d.word !== t ? d.base * brand * (0.9 + hash(t) % 30 / 100) : d.base;
  }
  function estimate(name) {
    const d = describe(name), t = clean(name) || norm(name), out = {}, base = basePrice(name);
    sellers(d.category, d.base, d.general, d.word).forEach(app => { out[app] = Math.max(5, Math.round(base * (0.93 + hash(app + t) % 15 / 100))); });
    return out;
  }

  /* ---------- Photos ---------- */
  let cache = {}; try { cache = JSON.parse(localStorage.getItem('ck_photos3') || '{}') || {}; } catch (e) {}
  try { localStorage.removeItem('ck_photos2'); } catch (e) {} // older photos, some of them wrong
  const pending = {};
  const API = 'https://en.wikipedia.org/w/api.php?format=json&origin=*&action=query&prop=pageimages&piprop=thumbnail&pithumbsize=320&redirects=1';
  async function ask(query) {
    const r = await fetch(API + query); if (!r.ok) throw new Error('photo lookup failed');
    const j = await r.json(); return Object.values((j.query && j.query.pages) || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  }
  const byTitle = async t => (await ask('&titles=' + encodeURIComponent(t)))[0];
  const VAGUE = new Set(['toy', 'gift', 'game', 'tool', 'bag', 'set', 'machine']); // a photo of just any toy would be the wrong toy
  async function lookup(name) {
    const d = describe(name), t = clean(name) || norm(name), exact = d.word && means(t, d.word);
    if (d.word && !d.photo) return ''; // no good photo known: keep the icon
    if (d.photo && d.photo.startsWith('https:')) return d.photo;
    if (d.photo && d.photo.startsWith('photo-')) return `https://images.unsplash.com/${d.photo}?w=400&auto=format&fit=crop&q=70`;
    if (exact) { const p = await byTitle(d.photo); if (p && p.thumbnail) return p.thumbnail.source; }
    // Only accept a page whose title contains the last word typed, so "nike shoes" never shows Nike's office
    const last = t.split(' ').pop().replace(/(es|s)$/, ''), fits = p => p && p.thumbnail && p.title.toLowerCase().includes(last);
    const p1 = await byTitle(t); if (fits(p1)) return p1.thumbnail.source;
    if (d.photo && !VAGUE.has(d.word)) { const p = await byTitle(d.photo); if (p && p.thumbnail) return p.thumbnail.source; }
    const found = (await ask('&generator=search&gsrlimit=6&gsrsearch=' + encodeURIComponent(t))).find(fits);
    return found ? found.thumbnail.source : '';
  }
  /* More photos of the same kind of product, so options don't all look alike */
  const MORE_OK = new Set(['water bottle', 'strawberry', 'pineapple', 'ice cream', 'eggplant', 'carrot', 'banana', 'orange', 'grapes', 'cabbage', 'spinach', 'teddy bear', 'candle', 'pencil', 'coffee', 'cookie', 'cucumber', 'potato', 'toothbrush']); // only products whose extra photos are good matches
  async function lookupMore(t) {
    const last = t.split(' ').pop().replace(/(es|s)$/, '');
    const r = await fetch('https://commons.wikimedia.org/w/api.php?format=json&origin=*&action=query&generator=search&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url&iiurlwidth=330&gsrsearch=' + encodeURIComponent(t + ' filetype:bitmap'));
    if (!r.ok) throw new Error('photo lookup failed');
    const j = await r.json();
    return Object.values((j.query && j.query.pages) || {}).sort((a, b) => a.index - b.index)
      .filter(p => p.title.toLowerCase().includes(last) && /\.(jpe?g|png)$/i.test(p.title) && !/\b(MET|museum|map|logo|painting|drawing|factory|ancient|poster|diagram|1[0-9]{3}s?)\b/i.test(p.title))
      .map(p => p.imageinfo[0].thumburl.split('?')[0]).slice(0, 4);
  }
  /* n = 0: the main photo. n = 1, 2…: a different one if there is one, otherwise the main photo. */
  async function photo(name, n) {
    if (!Number(n)) return mainPhoto(name);
    const d = describe(name), k = 'more:' + d.word;
    if (!d.word || !MORE_OK.has(d.word) || !d.photo || d.photo.startsWith('https:') || d.photo.startsWith('photo-')) return mainPhoto(name);
    const t = d.photo.replace(/\s*\(.*\)/, '').toLowerCase();
    if (!(k in cache)) {
      pending[k] = pending[k] || lookupMore(t).then(l => { cache[k] = l; try { localStorage.setItem('ck_photos3', JSON.stringify(cache)); } catch (e) {} }).catch(() => {}).finally(() => { delete pending[k]; });
      await pending[k];
    }
    return (cache[k] || [])[n - 1] || mainPhoto(name);
  }
  function mainPhoto(name) {
    const k = clean(name) || norm(name);
    if (k in cache) return Promise.resolve(cache[k]);
    return pending[k] || (pending[k] = lookup(name).then(u => {
      if (Object.keys(cache).length > 400) cache = {};
      cache[k] = u; try { localStorage.setItem('ck_photos3', JSON.stringify(cache)); } catch (e) {}
      return u;
    }).catch(() => '').finally(() => { delete pending[k]; }));
  }
  /* Put a photo in every element with data-ck-photo="product name". The emoji inside stays if there is no photo. */
  function fillPhotos(root) {
    (root || document).querySelectorAll('[data-ck-photo]').forEach(el => {
      if (el.querySelector('img')) return;
      photo(el.dataset.ckPhoto, el.dataset.ckN).then(u => {
        if (!u || el.querySelector('img')) return;
        const i = new Image(); i.alt = el.dataset.ckPhoto; i.onerror = () => i.remove(); i.src = u; el.appendChild(i);
      });
    });
  }

  /* ---------- Spelling: "neclace" → "necklace" ---------- */
  // Real words that look like a typo of a product but are not one
  const NOT_TYPOS = new Set('beard boats boat house horse paint brush glass glasses steak blouse sheet sheets shower stove'.split(' '));
  function distance(a, b) { // letters missing, added, wrong or swapped
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  /* `more` = other words the page knows, such as brands. Returns the text unchanged when nothing looks misspelt. */
  function fixSpelling(text, more) {
    const known = new Set([...byLength, ...TYPES.keys(), ...(more || [])].flatMap(w => norm(w).split(/[^a-z0-9-]+/)).filter(w => w.length > 2));
    return String(text).replace(/[a-z-]{5,}/gi, raw => {
      const w = raw.toLowerCase(), one = w.replace(/s$/, '');
      if ([w, one, w.replace(/es$/, '')].some(x => known.has(x) || PLAIN.has(x) || NOT_TYPOS.has(x))) return raw;
      let best = null, bestD = w.length >= 8 ? 3 : 2; // short words: one mistake, long words: two
      for (const k of known) {
        if (k[0] !== w[0] || k.length < 4 || Math.abs(k.length - w.length) > 2) continue;
        const n = Math.min(distance(w, k), distance(one, k)); if (n < bestD) { bestD = n; best = k; }
      }
      return best || raw;
    });
  }

  /* "milk, bread and shampoo" → ['milk', 'bread', 'shampoo'] */
  const splitList = text => String(text).split(/,|;|\n|\band\b|\bvs\.?\b|&/i).map(s => s.trim()).filter(Boolean);
  const title = s => { s = String(s).trim().slice(0, 60); return s.charAt(0).toUpperCase() + s.slice(1); };

  return { words: byLength, hash, clean, means, describe, sellers, basePrice, estimate, photo, fillPhotos, fixSpelling, splitList, title, rxEsc };
})();
