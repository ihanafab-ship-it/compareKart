/* ==========================================================
   CompareKart — reads a product photo and names what is in it.
   Runs entirely in the browser: the photo never leaves the device.
   Model: SigLIP (Google, Apache 2.0) through Transformers.js.
   It compares the photo with about 4,000 product types and brands
   listed in image-labels.js. The model (about 100 MB) downloads
   once, the first time a photo is used, then the browser keeps it.
   ========================================================== */
const ImageFinder = (() => {
  const LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1', MODEL = 'Xenova/siglip-base-patch16-224';
  let ready = null, labels = null;

  const addScript = src => new Promise((ok, bad) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => bad(new Error('Could not load ' + src)); document.head.appendChild(s); });
  function unpack() { // image-labels.js keeps the numbers as text to stay small
    const { names, groups, size, vectors, everyday } = window.IMAGE_LABELS, raw = atob(vectors), n = names.length;
    const v = new Float32Array(n * size);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < size; j++) { const x = raw.charCodeAt(i * size + j) << 24 >> 24; v[i * size + j] = x; sum += x * x; }
      const len = Math.sqrt(sum); for (let j = 0; j < size; j++) v[i * size + j] /= len;
    }
    labels = { names, groups, size, v, everyday }; window.IMAGE_LABELS = null;
  }
  async function start(onProgress) {
    const [T] = await Promise.all([import(LIB), labels ? null : addScript('image-labels.js').then(unpack)]);
    try { await caches.open('ck-test'); } catch (e) { T.env.useBrowserCache = false; } // pages opened straight from a folder have no cache
    const progress_callback = p => { if (p.status === 'progress' && /onnx/.test(p.file) && p.total) onProgress(p.loaded / p.total); };
    const [proc, model] = await Promise.all([T.AutoProcessor.from_pretrained(MODEL), T.SiglipVisionModel.from_pretrained(MODEL, { dtype: 'q8', device: 'wasm', progress_callback })]);
    return { T, proc, model };
  }
  function load(onProgress = () => {}) {
    if (!ready) ready = start(onProgress).catch(e => { ready = null; throw e; }); // a failed download can be tried again
    return ready;
  }

  /* "potato chips packet" → "potato chips": people search for the product, not its wrapping */
  const PACK = /\b(?:stick|block|box|tube|loaf) of\b|\b(?:packets?|jars?|bottles?|cartons?|loaf|tin|cans?|bag|tablets|makeup)\b/g;
  function searchName(i) {
    const n = labels.names[i];
    if (!/^(Food|Health)/.test(labels.groups[i]) || /mineral|feeding|makeup (?:brush|remover)|\bbottle\b.*\bbottle\b/i.test(n)) return n;
    return n.replace(new RegExp(PACK.source, 'gi'), ' ').replace(/\s+/g, ' ').trim() || n;
  }

  const SKIP = /jock strap|lingerie|underwear|condom|erotic|sexual|ammunition|rifle|firearm|\bguns?\b(?<!water gun)|tobacco|cigar|\bvapes?\b|wine|beer|liquor|whisk(?:e?y)|vodka|hookah|enema|incontinence|swabs|reeds?\b|\bnecks\b|headjoint|tetherball/i; // this is a school project

  /* Returns the best names for the photo, most likely first */
  async function name(url, onProgress, count = 6) {
    const { T, proc, model } = await load(onProgress);
    const photo = (await T.RawImage.read(url)).rgb();
    const out = (await model(await proc(photo))).pooler_output.data, { size, v, names, groups, everyday } = labels;
    let len = 0; for (const x of out) len += x * x; len = Math.sqrt(len);
    const scored = names.map((_, i) => { let d = 0; for (let j = 0; j < size; j++) d += out[j] * v[i * size + j]; return [d / len + (i < everyday && names[i] !== 'screen protector' ? 0.02 : 0), i]; }).filter(([, i]) => !SKIP.test(names[i])).sort((a, b) => b[0] - a[0]);
    /* A toy shaped like butter: "butter" may score highest, but if a longer name with the same word is just
       behind, and several other top guesses are the same kind of thing (toys), the longer name is right. */
    const top = scored[0], first = searchName(top[1]).toLowerCase(), near = scored.slice(0, 10).filter(x => x[0] > top[0] * 0.55);
    const better = near.find(([s, i]) => s > top[0] * 0.85 && groups[i] !== groups[top[1]] && names[i].toLowerCase().includes(first + ' ') && near.filter(x => groups[x[1]] === groups[i]).length >= 3);
    if (better) scored.unshift(better);
    const seen = new Set(), best = [];

    for (const [score, i] of scored) {
      if (score < top[0] * 0.6) break; // unlikely guesses only confuse
      if (i >= everyday && score < top[0] * 0.8) continue;
      const n = searchName(i), k = n.toLowerCase().replace(/s$/, '');
      if (!seen.has(k)) { seen.add(k); best.push({ name: n, group: groups[i], score }); }
      if (best.length === count) break;
    }
    best.sure = top[0] >= 0.09;
    return best;
  }
  return { name, load, get loaded() { return !!ready; } };
})();
