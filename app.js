{
  // ---- Shop settings -------------------------------------------------------
  const WHATSAPP = '916379259302'; // 91 = India, then the 10-digit number
  const PAGE = 16;                 // pieces shown before "Show more"

  const TYPES = {
    all: ['Everything', 'எல்லாம்', 117], chiffon: ['Chiffon and print', 'ஷிஃபான், பிரிண்ட்', 59], silk: ['Silk and zari', 'பட்டு, ஜரிகை', 123],
    fancy: ['Fancy', 'ஃபேன்ஸி', 103], cotton: ['Cotton', 'காட்டன்', 98], foil: ['Deepavali foil', 'தீபாவளி ஃபாயில்', 72],
    kurti: ['Kurtis', 'குர்த்தி', 10], night: ['Night dresses', 'நைட் டிரஸ்', 102]
  };
  const COLOURS = {
    red: ['Red', 'சிவப்பு', '#c4182d'], pink: ['Pink', 'பிங்க்', '#ea5a90'], orange: ['Orange', 'ஆரஞ்சு', '#f08a4b'],
    yellow: ['Yellow', 'மஞ்சள்', '#eebb1e'], green: ['Green', 'பச்சை', '#2f9355'], blue: ['Blue', 'நீலம்', '#2b7fce'],
    purple: ['Purple', 'ஊதா', '#7a44ab'], neutral: ['Neutral', 'மற்றவை', '#b6a596'], multi: ['Multi', 'பல நிறம்', 'conic-gradient(#d32a2a,#f0c51c,#1fae4a,#37b6c9,#b01e58,#d32a2a)']
  };
  const TA = {
    skip: 'சேலைகளுக்குச் செல்ல', navShop: 'கடை', navOrder: 'ஆர்டர் செய்வது எப்படி', navVisit: 'கடைக்கு வர', saved: 'பிடித்தவை', bag: 'பை', dockShelf: 'அலமாரி',
    h1: 'நிறத்தைச் சொல்லுங்கள். அலமாரியைத் திறக்கிறோம்.',
    sub: 'கந்திலியில் உள்ள எங்கள் கடையின் சேலைகள், குர்த்திகள், நைட் டிரஸ்கள். கீழே உள்ள ஒவ்வொரு மடிப்பும் ஒரு உண்மையான துணி. நிறத்தைத் தொட்டுப் பாருங்கள்.',
    offerH: 'ஷிஃபான், பிரிண்ட் சேலைகள்', offerP: 'பெரும்பாலான சேலைகளில் ₹170 சேமிப்பு.', prev: 'முந்தையது', next: 'அடுத்தது',
    shopH: 'கடையில் உள்ள அனைத்தும்', searchPh: 'நிறம், வகை அல்லது குறியீடு', priced: 'விலை உள்ளவை மட்டும்', clear: 'வடிகட்டலை நீக்கு',
    none: 'இதற்குப் பொருந்தும் துணி இல்லை. எங்களிடம் கேளுங்கள், கடையில் பார்த்துச் சொல்கிறோம்.', askWa: 'WhatsApp-ல் கேளுங்கள்', more: 'மேலும் காட்டு',
    orderH: 'ஒரே WhatsApp செய்தியில் ஆர்டர்', s1h: 'பையில் சேருங்கள்', s1p: 'பிடித்ததைச் சேருங்கள். “விலை கேளுங்கள்” என்று உள்ளவற்றையும் சேர்க்கலாம்.',
    s2h: 'எங்களுக்கு அனுப்புங்கள்', s2p: 'குறியீடு, எண்ணிக்கை, முகவரி எல்லாம் எழுதப்பட்டு WhatsApp திறக்கும்.',
    s3h: 'நாங்கள் உறுதி செய்கிறோம்', s3p: 'இருப்பு, விலை, டெலிவரி, கட்டணம் பற்றிப் பதில் சொல்வோம். இந்த இணையதளத்தில் பணம் செலுத்த வேண்டாம்.',
    visitH: 'நேரில் வந்து துணியைத் தொட்டுப் பாருங்கள்', map: 'வரைபடம்', visitP: 'டெலிவரி, ரிட்டர்ன், மாற்றம் பற்றி ஆர்டர் செய்வதற்கு முன் எங்களிடம் கேளுங்கள்.', toTop: 'மேலே செல்ல',
    add: 'பையில் சேர்', ask: 'விலை கேளுங்கள்', one: '1 துணி', count: '{n} துணிகள்', close: 'மூடு', save: 'பிடித்ததில் சேர்', added: 'பையில் சேர்க்கப்பட்டது', askThis: 'WhatsApp-ல் கேள்', share: 'இணைப்பை நகலெடு',
    copied: 'இணைப்பு நகலெடுக்கப்பட்டது', copyFail: 'நகலெடுக்க முடியவில்லை', like: 'இதே நிறத்தில்', bagEmpty: 'உங்கள் பை காலியாக உள்ளது.', savedEmpty: 'இதயத்தைத் தொட்டால் துணி இங்கே சேமிக்கப்படும்.', browse: 'கடையைப் பார்க்க',
    remove: 'நீக்கு', total: 'மொத்தம்', plusAsk: 'விலை கேட்க வேண்டியவை: {n}. WhatsApp-ல் விலை சொல்வோம்.', delivery: 'டெலிவரி கட்டணத்தை WhatsApp-ல் சொல்வோம்.', name: 'உங்கள் பெயர்', address: 'முகவரி, பின்கோடு', note: 'குறிப்பு (விருப்பம்)',
    send: 'WhatsApp-ல் ஆர்டரைத் திற', past: 'முந்தைய ஆர்டர் பட்டியல்கள்', again: 'மீண்டும் சேர்', less: 'குறை', plus: 'கூட்டு'
  };
  const EN = {
    add: 'Add to bag', ask: 'Ask price', one: '1 piece', count: '{n} pieces', close: 'Close', save: 'Save', added: 'Added to your bag', askThis: 'Ask on WhatsApp', share: 'Copy link', copied: 'Link copied', copyFail: 'Could not copy the link',
    like: 'More in this colour', bagEmpty: 'Your bag is empty.', savedEmpty: 'Tap the heart on any piece to keep it here.', browse: 'Browse the shop', remove: 'Remove', total: 'Total',
    plusAsk: 'Pieces to be priced: {n}. We will tell you on WhatsApp.', delivery: 'We will tell you the delivery charge on WhatsApp.', name: 'Your name', address: 'Address and PIN code', note: 'Note (optional)', send: 'Open order in WhatsApp',
    past: 'Your earlier order lists', again: 'Add again', less: 'One less', plus: 'One more', prev: 'Previous', next: 'Next'
  };

  // ---- Small helpers -------------------------------------------------------
  const $ = id => document.getElementById(id);
  const all = (sel, el = document) => [...el.querySelectorAll(sel)];
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('rsh-' + k)) ?? d; } catch { return d; } };
  const store = (k, v) => { try { localStorage.setItem('rsh-' + k, JSON.stringify(v)); } catch { /* private window */ } };
  const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const rupee = n => '₹' + n.toLocaleString('en-IN');
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  const byId = new Map(PRODUCTS.map(p => [p.id, p]));
  const code = p => 'RS' + String(p.id).padStart(3, '0');

  let lang = load('lang', 'en');
  let bag = load('bag', {});       // { id: quantity }
  let saved = load('saved', []);   // [ id ]
  let orders = load('orders', []); // [ { at, bag } ]
  const pieceWaiting = { list: PRODUCTS };
  for (const id in bag) if (!byId.has(+id)) delete bag[id];
  saved = saved.filter(id => byId.has(id));
  const f = { type: 'all', colour: '', q: '', priced: false, shown: PAGE };

  // Remember the English written in the page so it can be switched back.
  all('[data-t]').forEach(e => { EN[e.dataset.t] ??= e.textContent; });
  EN.searchPh = $('q').placeholder;
  const t = (k, n) => { if (k === 'count' && n === 1) k = 'one'; return ((lang === 'ta' && TA[k]) || EN[k] || k).replace('{n}', n); };
  const pick = pair => pair[lang === 'ta' ? 1 : 0];
  const title = p => lang === 'ta' ? `${COLOURS[p.colour][1]} – ${TYPES[p.cat][1]}` : p.name;

  // ---- Drawing -------------------------------------------------------------
  const priceRow = p => p.price
    ? `<span class="price">${rupee(p.price)}</span>${p.mrp ? `<s>${rupee(p.mrp)}</s>` : ''}`
    : `<span class="ask">${t('ask')}</span>`;
  const heart = p => `<button type="button" class="heart" data-save="${p.id}" aria-pressed="${saved.includes(p.id)}" aria-label="${t('save')}: ${title(p)}">${icon('heart')}</button>`;
  const card = p => `<article class="card">
    <button type="button" class="photo" data-piece="${p.id}" style="--c:${p.cloth}"><img src="images/small/${p.id}.webp" alt="${title(p)}" loading="lazy"></button>${heart(p)}
    <h3>${title(p)}</h3><div class="row">${priceRow(p)}<span class="code">${code(p)}</span></div>
    <button type="button" class="btn${p.price ? '' : ' line'}" data-add="${p.id}">${t('add')}</button></article>`;

  const matches = () => {
    const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);
    return PRODUCTS.filter(p => {
      if (f.type !== 'all' && p.cat !== f.type) return false;
      if (f.colour && p.colour !== f.colour) return false;
      if (f.priced && !p.price) return false;
      const kind = p.cat === 'kurti' ? 'kurthi top' : p.cat === 'night' ? 'nighty' : 'saree sari சேலை';
      const text = [p.name, code(p), ...TYPES[p.cat].slice(0, 2), ...COLOURS[p.colour].slice(0, 2), kind].join(' ').toLowerCase();
      return words.every(w => text.includes(w) || (w.length > 3 && w.endsWith('s') && text.includes(w.slice(0, -1))));
    });
  };

  function drawShelf() {
    $('shelf').innerHTML = [...Object.keys(COLOURS), 'all'].map(c => {
      const list = c === 'all' ? PRODUCTS.filter((p, i) => i % 11 === 3) : PRODUCTS.filter(p => p.colour === c);
      const folds = list.slice(0, 11).map(p => `<i class="fold" data-peek="${p.id}" style="--c:${p.cloth};--b:${p.border}"></i>`).join('');
      return `<button type="button" class="bay" data-colour="${c === 'all' ? '' : c}" aria-pressed="${c !== 'all' && f.colour === c}"><div class="folds" aria-hidden="true">${folds}</div><span>${pick(c === 'all' ? TYPES.all : COLOURS[c])}</span></button>`;
    }).join('');
  }
  function drawFilters() {
    $('types').innerHTML = Object.entries(TYPES).map(([k, v]) => {
      const n = k === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === k).length;
      return `<button type="button" data-type="${k}" aria-pressed="${f.type === k}"><i style="background-image:url(images/small/${v[2]}.webp)"></i>${pick(v)}<small>${n}</small></button>`;
    }).join('');
    $('dots').innerHTML = Object.entries(COLOURS).map(([k, v]) =>
      `<button type="button" data-dot="${k}" aria-pressed="${f.colour === k}" aria-label="${pick(v)}" title="${pick(v)}"><i style="background:${v[2]}"></i></button>`).join('');
  }
  function drawGrid() {
    const list = matches();
    pieceWaiting.list = list;
    $('grid').innerHTML = list.slice(0, f.shown).map(card).join('');
    $('count').textContent = t('count', list.length);
    $('empty').hidden = list.length > 0;
    $('more').hidden = list.length <= f.shown;
    $('clear').hidden = !(f.colour || f.q || f.priced || f.type !== 'all');
    all('[data-type]').forEach(b => b.setAttribute('aria-pressed', b.dataset.type === f.type));
    all('[data-dot]').forEach(b => b.setAttribute('aria-pressed', b.dataset.dot === f.colour));
    all('.bay').forEach(b => b.setAttribute('aria-pressed', !!f.colour && b.dataset.colour === f.colour));
  }
  function drawCounts() {
    const n = { bag: Object.values(bag).reduce((a, b) => a + b, 0), saved: saved.length };
    all('[data-count]').forEach(b => { b.textContent = n[b.dataset.count]; b.hidden = !n[b.dataset.count]; });
  }
  function hero(p) {
    $('heroImg').src = `images/${p.id}.webp`;
    $('heroImg').alt = title(p);
    $('heroCap').textContent = title(p);
    $('heroPhoto').dataset.piece = p.id;
  }
  function drawAll() {
    document.documentElement.lang = lang;
    $('lang').textContent = lang === 'ta' ? 'English' : 'தமிழ்';
    $('lang').lang = lang === 'ta' ? 'en' : 'ta';
    all('[data-t]').forEach(e => { e.textContent = t(e.dataset.t); });
    all('[data-label]').forEach(e => e.setAttribute('aria-label', t(e.dataset.label)));
    $('q').placeholder = t('searchPh');
    drawShelf(); drawFilters(); drawGrid(); drawCounts();
    $('rail').innerHTML = PRODUCTS.filter(p => p.price).map(card).join('');
    hero(byId.get(+$('heroPhoto').dataset.piece || 90));
  }

  // ---- One piece -----------------------------------------------------------
  let open = null;
  function showPiece(id) {
    const p = byId.get(id), d = $('piece');
    if (!p) return;
    open = id;
    const like = PRODUCTS.filter(x => x.colour === p.colour && x.id !== id).slice(0, 4);
    d.innerHTML = `<button type="button" class="close" data-close aria-label="${t('close')}">${icon('x')}</button>
      <div class="shot"><img src="images/${id}.webp" alt="${title(p)}">
        <button type="button" data-step="-1" aria-label="${t('prev')}">${icon('left')}</button><button type="button" data-step="1" aria-label="${t('next')}">${icon('right')}</button></div>
      <div class="info"><div class="fold swatch" style="--c:${p.cloth};--b:${p.border}"></div>
        <h2 id="pName">${title(p)}</h2><div class="code">${pick(TYPES[p.cat])}, ${code(p)}</div><div class="row">${priceRow(p)}</div>
        <button type="button" class="btn" data-add="${id}">${icon('bag')}${t('add')}</button>
        <div class="two"><a class="btn line" target="_blank" rel="noopener" href="${wa(`Hello Rohinth Silk House, I want to ask about ${code(p)}: ${p.name}.`)}">${t('askThis')}</a>
        <button type="button" class="btn line" data-share="${id}">${icon('link')}${t('share')}</button></div>
        <div class="like"><h3>${t('like')}</h3><div>${like.map(x => `<button type="button" class="photo" data-piece="${x.id}"><img src="images/small/${x.id}.webp" alt="${title(x)}"></button>`).join('')}</div></div></div>`;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    history.replaceState(null, '', '#' + code(p));
  }
  function step(n) {
    const list = pieceWaiting.list.some(p => p.id === open) ? pieceWaiting.list : PRODUCTS;
    const i = list.findIndex(p => p.id === open);
    showPiece(list[(i + n + list.length) % list.length].id);
  }

  // ---- Bag and saved -------------------------------------------------------
  let drawer = 'bag';
  const lines = b => Object.entries(b).map(([id, n]) => [byId.get(+id), n]).filter(([p]) => p);
  function showDrawer(kind) {
    drawer = kind;
    const d = $('drawer');
    const typed = Object.fromEntries(all('input,textarea', d).map(e => [e.id, e.value]));
    const focus = document.activeElement?.dataset?.key;
    const row = (p, foot) => `<div class="item"><button type="button" data-piece="${p.id}" aria-label="${title(p)}"><img src="images/small/${p.id}.webp" alt=""></button><div><h3>${title(p)}</h3><div class="row">${priceRow(p)} <span class="code">${code(p)}</span></div><div class="foot">${foot}</div></div></div>`;
    let body;
    const empty = k => `<p>${t(k)}</p><button type="button" class="btn" data-browse>${t('browse')}</button>`;
    if (kind === 'saved') {
      body = saved.length ? saved.map(id => row(byId.get(id), `<button type="button" class="btn" data-add="${id}">${t('add')}</button><button type="button" class="text" data-save="${id}">${t('remove')}</button>`)).join('') : empty('savedEmpty');
    } else {
      const ls = lines(bag), sum = ls.reduce((a, [p, n]) => a + (p.price || 0) * n, 0), asks = ls.filter(([p]) => !p.price).length;
      const me = load('me', {});
      const val = id => (typed[id] ?? me[id] ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      body = ls.length ? ls.map(([p, n]) => row(p, `<div class="qty"><button type="button" data-key="l${p.id}" data-qty="${p.id}" data-n="-1" aria-label="${t('less')}">−</button><b>${n}</b><button type="button" data-key="m${p.id}" data-qty="${p.id}" data-n="1" aria-label="${t('plus')}">+</button></div><button type="button" class="text" data-drop="${p.id}">${t('remove')}</button>`)).join('')
        + `${sum ? `<div class="total"><span>${t('total')}</span><span>${rupee(sum)}</span></div>` : ''}<p class="note">${asks ? t('plusAsk', asks) + ' ' : ''}${t('delivery')}</p>
        <form class="form" id="form"><label for="cName">${t('name')}<input id="cName" autocomplete="name" required value="${val('cName')}"></label>
        <label for="cAddr">${t('address')}<textarea id="cAddr" rows="3" autocomplete="street-address" required>${val('cAddr')}</textarea></label>
        <label for="cNote">${t('note')}<input id="cNote" value="${val('cNote')}"></label>
        <button class="btn">${icon('chat')}${t('send')}</button></form>` : empty('bagEmpty');
      if (orders.length) body += `<div class="past"><h3>${t('past')}</h3>${orders.map((o, i) => `<div><span>${new Date(o.at).toLocaleDateString(lang === 'ta' ? 'ta-IN' : 'en-IN', { day: 'numeric', month: 'short' })}, ${t('count', Object.values(o.bag).reduce((a, b) => a + b, 0))}</span><button type="button" class="text" data-again="${i}">${t('again')}</button></div>`).join('')}</div>`;
    }
    d.innerHTML = `<button type="button" class="close" data-close aria-label="${t('close')}">${icon('x')}</button><div class="in"><h2 id="dTitle">${t(kind)}</h2>${body}</div>`;
    if (!d.open) d.showModal();
    if (focus) d.querySelector(`[data-key="${focus}"]`)?.focus();
  }
  function setBag() { store('bag', bag); drawCounts(); if ($('drawer').open) showDrawer(drawer); }

  let timer;
  function toast(text) {
    const e = $('toast');
    // A modal dialog covers the page, so the message has to sit inside it.
    (all('dialog[open]').pop() || document.body).append(e);
    e.textContent = text; e.offsetWidth; e.classList.add('on');
    clearTimeout(timer); timer = setTimeout(() => e.classList.remove('on'), 2200);
  }
  function rescueToast() { document.body.append($('toast')); }

  function orderText(name, addr, note) {
    const ls = lines(bag), sum = ls.reduce((a, [p, n]) => a + (p.price || 0) * n, 0);
    return ['Hello Rohinth Silk House, I would like to order:', '',
      ...ls.map(([p, n]) => `• ${code(p)} ${p.name} × ${n}: ${p.price ? rupee(p.price * n) : 'please tell me the price'}`), '',
      ...(sum ? [`Total of priced pieces: ${rupee(sum)}`, ''] : []), `Name: ${name}`, `Address: ${addr}`, ...(note ? [`Note: ${note}`] : [])].join('\n');
  }

  // ---- Events --------------------------------------------------------------
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (e.target.tagName === 'DIALOG') return e.target.close();
    if (!b) return;
    const s = b.dataset;
    if (s.add) { bag[s.add] = (bag[s.add] || 0) + 1; setBag(); toast(t('added')); }
    else if (s.save) {
      const id = +s.save;
      saved = saved.includes(id) ? saved.filter(x => x !== id) : [id, ...saved];
      store('saved', saved); drawCounts();
      all(`.heart[data-save="${id}"]`).forEach(h => h.setAttribute('aria-pressed', saved.includes(id)));
      if ($('drawer').open) showDrawer(drawer);
    }
    else if (s.piece) { $('drawer').close(); showPiece(+s.piece); }
    else if (s.step) step(+s.step);
    else if (s.open) showDrawer(s.open);
    else if ('close' in s) b.closest('dialog').close();
    else if ('browse' in s) { $('drawer').close(); $('shop').scrollIntoView(); }
    else if (s.qty) { bag[s.qty] += +s.n; if (bag[s.qty] < 1) delete bag[s.qty]; setBag(); }
    else if (s.drop) { delete bag[s.drop]; setBag(); }
    else if (s.again) { for (const [p, n] of lines(orders[s.again].bag)) bag[p.id] = (bag[p.id] || 0) + n; setBag(); }
    else if (s.share) {
      const link = location.href.split('#')[0] + '#' + code(byId.get(+s.share));
      (navigator.clipboard?.writeText(link) ?? Promise.reject()).then(() => toast(t('copied')), () => toast(t('copyFail')));
    }
    else if ('colour' in s) { Object.assign(f, { type: 'all', q: '', priced: false, colour: s.colour, shown: PAGE }); $('q').value = ''; $('priced').checked = false; drawGrid(); $('shop').scrollIntoView(); }
    else if (s.type) { f.type = s.type; f.shown = PAGE; drawGrid(); }
    else if (s.dot) { f.colour = f.colour === s.dot ? '' : s.dot; f.shown = PAGE; drawGrid(); }
  });
  $('shelf').addEventListener('pointerover', e => { const x = e.target.closest('.bay'); if (x && e.pointerType === 'mouse') hero(byId.get(+(e.target.dataset.peek || x.querySelector('.fold').dataset.peek))); });
  $('lang').addEventListener('click', () => { lang = lang === 'ta' ? 'en' : 'ta'; store('lang', lang); drawAll(); });
  $('q').addEventListener('input', e => { f.q = e.target.value; f.shown = PAGE; drawGrid(); });
  $('priced').addEventListener('change', e => { f.priced = e.target.checked; f.shown = PAGE; drawGrid(); });
  $('clear').addEventListener('click', () => { Object.assign(f, { type: 'all', colour: '', q: '', priced: false, shown: PAGE }); $('q').value = ''; $('priced').checked = false; drawGrid(); });
  $('more').addEventListener('click', () => { const n = f.shown; f.shown += PAGE; drawGrid(); $('grid').children[n]?.querySelector('button').focus({ preventScroll: true }); });
  const slide = n => $('rail').scrollBy({ left: n * $('rail').clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  $('prev').addEventListener('click', () => slide(-1));
  $('next').addEventListener('click', () => slide(1));
  $('piece').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
  $('piece').addEventListener('close', () => { rescueToast(); history.replaceState(null, '', location.pathname + location.search); });
  $('drawer').addEventListener('close', rescueToast);
  $('drawer').addEventListener('submit', e => {
    e.preventDefault();
    const [cName, cAddr, cNote] = ['cName', 'cAddr', 'cNote'].map(i => $(i).value.trim());
    store('me', { cName, cAddr });
    window.open(wa(orderText(cName, cAddr, cNote)), '_blank', 'noopener');
    // The bag stays full: the order only counts once the customer presses send in WhatsApp.
    if (JSON.stringify(orders[0]?.bag) !== JSON.stringify(bag)) orders = [{ at: Date.now(), bag: { ...bag } }, ...orders].slice(0, 5);
    store('orders', orders);
    showDrawer('bag');
  });
  all('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa === 'hello' ? 'Hello Rohinth Silk House!' : 'Hello Rohinth Silk House, I am looking for something I could not find on your website: '); });
  const fromLink = () => { const m = location.hash.match(/^#RS0*(\d+)$/i); if (m) showPiece(+m[1]); };
  window.addEventListener('hashchange', fromLink);

  $('year').textContent = new Date().getFullYear();
  drawAll();
  fromLink();
}
