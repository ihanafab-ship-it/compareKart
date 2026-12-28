/* CompareKart "exact product" helper. This file does NOT run in the website: paste it into a free Cloudflare
   Worker (see SETUP-exact-search.md). It keeps the SerpApi key secret, sends the photo to Google Lens
   through SerpApi, and returns the matching products. Add the key as a Worker secret named SERPAPI_KEY. */
const ALLOWED = /^(https:\/\/ihanafab-ship-it\.github\.io|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?|null)$/; // "null": page opened from a folder
const web = u => /^https?:\/\//i.test(u || '') ? u : '';

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const headers = { 'Access-Control-Allow-Origin': ALLOWED.test(origin) ? origin : 'https://ihanafab-ship-it.github.io', 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type', Vary: 'Origin' };
    const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json' } });
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    const name = (new URL(request.url).searchParams.get('q') || '').trim().slice(0, 80);
    if (ALLOWED.test(origin) && request.method === 'GET' && name) { // search by name: real packs and prices
      const q = new URLSearchParams({ engine: 'google_shopping', q: name, gl: 'in', hl: 'en', google_domain: 'google.co.in', api_key: env.SERPAPI_KEY });
      const found = await (await fetch('https://serpapi.com/search.json?' + q)).json();
      if (found.error && !found.shopping_results) return reply({ error: found.error }, 502);
      return reply({ matches: (found.shopping_results || []).map(m => ({
        title: m.title || '', shop: m.source || '', link: web(m.product_link || m.link), picture: web(m.thumbnail), price: m.price || '', inStock: true, same: false,
      })).filter(m => m.link && m.picture).slice(0, 40) });
    }
    if (request.method !== 'POST' || !ALLOWED.test(origin)) return reply({ error: 'Not allowed' }, 403);
    const photo = await request.arrayBuffer();
    if (!photo.byteLength || photo.byteLength > 500000) return reply({ error: 'Photo must be under 500 KB' }, 413);

    const form = new FormData();
    form.append('image', new Blob([photo], { type: 'image/jpeg' }), 'photo.jpg');
    form.append('api_key', env.SERPAPI_KEY);
    const up = await (await fetch('https://serpapi.com/image', { method: 'POST', body: form })).json();
    if (!up.image_id) return reply({ error: up.error || 'Upload failed' }, 502);

    const q = new URLSearchParams({ engine: 'google_lens', image_id: up.image_id, country: 'in', hl: 'en', api_key: env.SERPAPI_KEY });
    const found = await (await fetch('https://serpapi.com/search.json?' + q)).json();
    if (found.error && !found.visual_matches) return reply({ error: found.error }, 502);
    const matches = (found.visual_matches || []).map(m => ({
      title: m.title || '', shop: m.source || '', link: web(m.link), picture: web(m.thumbnail || m.image),
      price: m.price?.value || '', inStock: m.in_stock !== false, same: !!m.exact_matches,
    })).filter(m => m.link && m.picture);
    return reply({ matches });
  },
};
