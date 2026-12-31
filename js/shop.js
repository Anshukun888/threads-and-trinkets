// Products, prices and the WhatsApp number live here. Change them in this first part.
{
const WHATSAPP = '9779861806493';
const ASK = 'Price on request';
const COLOURS = { Red: '#d0142c', Pink: '#ee7b9d', White: '#fbf5ec', Yellow: '#f4b41f', Orange: '#ee6a1c', Purple: '#7d4a8c', Teal: '#1c8a8e', Green: '#4b5a2c', Blue: '#2f7fc4' };
// the colours each flower really comes in, for custom orders
const FLOWERS = {
  Laliguras: { img: 'hero2', thumb: 'earrings', colours: ['Red', 'Pink', 'White', 'Blue'] },
  Rose: { img: 'hoops', thumb: 'hoops', colours: ['Red', 'Pink'] },
  Sunflower: { img: 'sunflower', thumb: 'sunflower', colours: ['Yellow', 'Orange'] },
  Daisy: { img: 'daisies', thumb: 'daisies', colours: ['Red', 'Pink', 'White', 'Yellow', 'Purple', 'Teal', 'Green'] },
};
const SLIDE = 3000; // how long each carousel slide stays, in milliseconds
const P = {
  earrings: { name: 'Laliguras earrings', text: 'The best seller. Ruffled red petals over three green leaves, on a hook.', opt: ['Colour', ['Red', 'Pink', 'White']] },
  studs: { name: 'Laliguras studs', text: 'The same flower, sitting close to the ear.', opt: ['Colour', ['Red', 'Pink', 'White']] },
  mala: { name: 'Laliguras pearl mala', text: 'Pearl strands with a Laliguras at the centre. Lovely with a sari or kurta.', pos: '50% 100%' },
  brooch: { name: 'Laliguras brooch', text: 'For women and men. Pin it on a coat, shawl, scarf or bag. Price depends on size.', opt: ['Size', ['Small', 'Medium', 'Large']], pos: '50% 45%' },
  white: { name: 'White gurans', text: 'White petals with golden centres.', opt: ['Wear it as', ['Studs', 'Earrings']], pos: '50% 55%' },
  hoops: { name: 'Rose hoops', text: 'Roses on stainless steel hoops that resist tarnish.', pos: '50% 60%' },
  rosepearl: { name: 'Rose and pearl earrings', text: 'A clay rose with a pearl drop below it.', pos: '50% 85%' },
  sunrose: { name: 'Sun and rose drops', text: 'A small rose above a bright sunflower.', pos: '50% 80%' },
  sunflower: { name: 'Sunflower drops', text: 'Sunflowers with sparkling centres and leaves. Have them as earrings or a pendant.', opt: ['Wear it as', ['Earrings', 'Pendant']], pos: '50% 20%' },
  daisy: { name: 'Daisy set', text: 'Studs, an adjustable ring and a necklace that match. Choose your colour.', opt: ['Colour', ['Yellow', 'Red', 'Pink', 'White']], pos: '50% 70%' },
  momo: { name: 'Momo earrings', text: 'Tiny momo, pleated by hand. For the friend who always orders one more plate.', pos: '50% 60%' },
  vine: { name: 'Flower hair comb', text: 'Pearls, beads and small flowers on a comb. Custom designs available.', price: 'From Rs 250', pos: '50% 40%' },
};
const LOOKS = [
  { word: 'Gurans', cut: 'lali', title: 'Laliguras earrings', text: 'The one everybody asks for.', g: '#cde6fb', w: '#a0cdf2', set: ['earrings', 'studs', 'mala'] },
  { word: 'Rose', cut: 'rose', title: 'Rose hoops', text: 'Sculpted roses on slim gold-tone hoops.', g: '#dcecc9', w: '#b9d79a', set: ['hoops', 'rosepearl', 'vine'] },
  { word: 'Sunny', cut: 'sun', title: 'Sunflower drops', text: 'A little glitter, a lot of summer.', g: '#fbe6a2', w: '#f2cf6a', set: ['sunflower', 'sunrose', 'daisy'] },
  { word: 'Brooch', cut: 'brooch', title: 'Laliguras brooch', text: 'One big bloom for a coat, shawl or bag.', g: '#b5daf8', w: '#86bfee', set: ['brooch', 'white', 'momo'] },
];

const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const wa = (t) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;
const price = (p) => p.price || ASK, img = (k) => `img/${k}.webp`, pos = (p) => (p.pos ? ` style="object-position:${p.pos}"` : '');
const PLUS = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 2v12M2 8h12"/></svg>', TICK = '<svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.500l3.300 3.300L13 5"/></svg>';
const CLOSE = '<button class="x" type="button" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"><path d="M2 2l12 12M14 2L2 14"/></svg></button>';
const radios = (name, list, on, draw) => list.map((x) => `<label><input type="radio" name="${name}" value="${x}" aria-label="${x}"${x === on ? ' checked' : ''}>${draw ? draw(x) : `<b>${x}</b>`}</label>`).join('');
const dot = (x) => `<s style="--s:${COLOURS[x]}" title="${x}"></s>`;
const quick = (k) => `<button class="plus" type="button" data-add="${k}" aria-label="Add ${P[k].name} to bag">${PLUS}</button>`;
$$('[data-wa]').forEach((a) => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });

// ---------- the bag: [{ k, o, n }] kept in this browser
let bag = []; try { bag = JSON.parse(localStorage.getItem('tt-bag')) || []; } catch {}
bag = bag.filter((l) => l && l.n > 0 && (P[l.k] || l.k === 'custom'));
const count = () => bag.reduce((s, l) => s + l.n, 0), pieces = (n) => `${n} ${n === 1 ? 'piece' : 'pieces'}`;
const badge = $('.bagbtn b'), bagBox = $('#bag'), itemBox = $('#item');
function save() {
  try { localStorage.setItem('tt-bag', JSON.stringify(bag)); } catch {}
  const n = count(); badge.textContent = n || ''; $('.bagbtn').setAttribute('aria-label', `Open your bag, ${pieces(n)}`); drawBag();
}
const nameOf = (l) => (l.k === 'custom' ? 'Custom piece' : P[l.k].name);
function add(k, o = P[k]?.opt?.[1][0] || '', from, c) {
  const l = bag.find((x) => x.k === k && x.o === o); if (l) l.n++; else bag.push({ k, o, n: 1, c });
  save(); $('.bagbtn').classList.remove('bump'); void badge.offsetWidth; $('.bagbtn').classList.add('bump'); if (from && k !== 'custom') fly(k, from);
}
function fly(k, from) {
  if (calm.matches) return; const a = from.getBoundingClientRect(), b = $('.bagbtn').getBoundingClientRect(), f = new Image(); f.src = img(k); f.className = 'fly'; f.style.cssText = `left:${a.left + a.width / 2 - 34}px;top:${a.top + a.height / 2 - 34}px;width:68px;height:68px`; document.body.append(f);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
  f.animate([{ transform: 'none' }, { transform: `translate(${x * 0.35}px,${y * 0.6 - 70}px) scale(.9)`, offset: 0.45 }, { transform: `translate(${x}px,${y}px) scale(.15)`, opacity: 0.3 }], { duration: 750, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => f.remove();
}
function drawBag() {
  const n = count(), text = `Hello! I would like to order:\n${bag.map((l) => `${l.n} x ${nameOf(l)}${l.o ? ` (${l.o.toLowerCase()})` : ''}`).join('\n')}\nCould you tell me the total and the delivery charge?`;
  bagBox.innerHTML = `<div>${CLOSE}<h2 id="b-name">Your bag</h2>${n ? `<ul>${bag.map((l, i) => `<li>${l.k === 'custom' ? `<s style="--s:${COLOURS[l.c] || '#eee'}"></s>` : `<img src="${img(l.k)}" alt=""${pos(P[l.k])}>`}<div><b>${nameOf(l)}</b><i>${[l.o, l.k === 'custom' ? ASK : price(P[l.k])].filter(Boolean).join(' · ')}</i><div class="qty"><button data-q="-1" data-i="${i}" aria-label="One less">−</button><span>${l.n}</span><button data-q="1" data-i="${i}" aria-label="One more">+</button><button class="rm" data-q="0" data-i="${i}">Remove</button></div></div></li>`).join('')}</ul>
  <div class="pay"><p><span>We confirm the total and delivery charge on WhatsApp.</span><b>${pieces(n)}</b></p><a class="btn" href="${wa(text)}" target="_blank" rel="noopener">Send order on WhatsApp</a></div>` : `<div class="none"><img src="img/cut-lali.webp" alt=""><p>Nothing here yet.</p><button class="btn" data-close>Find a piece</button></div>`}</div>`;
}
$('.bagbtn').onclick = () => bagBox.showModal();
bagBox.onclick = (e) => {
  const b = e.target.closest('button'); if (e.target === bagBox || b?.matches('.x,[data-close]')) return bagBox.close(); if (!b?.dataset.q) return;
  const i = +b.dataset.i, q = +b.dataset.q; if (!q || bag[i].n + q < 1) bag.splice(i, 1); else bag[i].n += q; save();
  ($(`[data-i="${i}"][data-q="${q || 1}"]`, bagBox) || $('.x', bagBox)).focus();
};
const done = (b) => { b.classList.add('ok'); b.innerHTML = TICK; setTimeout(() => { b.classList.remove('ok'); b.innerHTML = PLUS; }, 1100); };

// ---------- one product
function view(k) {
  const p = P[k]; itemBox.innerHTML = `${CLOSE}<div class="in"><img src="${img(k)}" alt="${p.name}"${pos(p)}><form><h2 id="d-name">${p.name}</h2><p>${p.text}</p><b>${price(p)}</b>${p.opt ? `<fieldset><legend>${p.opt[0]}</legend><div class="opt">${radios('o', p.opt[1], p.opt[1][0], p.opt[0] === 'Colour' ? dot : 0)}</div>${p.opt[0] === 'Colour' ? `<small class="n">Photo shows ${p.opt[1][0].toLowerCase()}.</small>` : ''}</fieldset>` : ''}<button class="btn">Add to bag</button></form></div>`;
  $('form', itemBox).onsubmit = (e) => { e.preventDefault(); add(k, new FormData(e.target).get('o') || ''); itemBox.close(); bagBox.showModal(); };
  itemBox.showModal(); itemBox.scrollTop = 0;
}
itemBox.onclick = (e) => { if (e.target === itemBox || e.target.closest('.x')) itemBox.close(); };
document.addEventListener('click', (e) => { const a = e.target.closest('[data-add]'), v = e.target.closest('[data-view]'); if (a) { add(a.dataset.add, undefined, a); done(a); } else if (v) view(v.dataset.view); });

$('.grid').innerHTML = Object.entries(P).map(([k, p]) => `<article class="item"><button class="pic" type="button" data-view="${k}" aria-label="${p.name}"><img src="${img(k)}" alt=""${pos(p)} loading="lazy"></button><div><button type="button" data-view="${k}"><b>${p.name}</b><i>${price(p)}</i></button>${quick(k)}</div></article>`).join('');

// ---------- carousel
const looks = $('.looks'), stage = $('.piece'), word = $('.word'); let at = 0, busy = false;
$('.dots').innerHTML = LOOKS.map((l) => `<button type="button" aria-label="Show ${l.title}"><i></i></button>`).join(''); const dots = $$('.dots button');
function text() {
  const l = LOOKS[at]; looks.style.setProperty('--g', l.g); looks.style.setProperty('--w', l.w); word.textContent = l.word;
  $('.lh').innerHTML = `<h2>${l.title}</h2><p>${l.text}</p>`; dots.forEach((d, i) => d.setAttribute('aria-current', i === at));
  $('.rows').innerHTML = l.set.map((k) => `<div class="row"><button type="button" data-view="${k}"><img src="${img(k)}" alt=""${pos(P[k])}><span><b>${P[k].name}</b><i>${price(P[k])}</i></span></button>${quick(k)}</div>`).join('');
  $('.sum').innerHTML = `<div><b>All ${l.set.length} pieces</b><span>Shown here together</span></div><button class="btn" type="button">Add the set</button>`;
  $('.sum button').onclick = (e) => { l.set.forEach((k, i) => setTimeout(() => add(k, undefined, e.target), i * 130)); };
}
const pic = () => { const i = new Image(); i.src = `img/cut-${LOOKS[at].cut}.webp`; i.alt = LOOKS[at].title; return i; };
async function turn(d) {
  if (busy) return; const old = stage.firstElementChild; at = (at + d + LOOKS.length) % LOOKS.length; const n = pic();
  if (calm.matches) { text(); stage.replaceChildren(n); return; }
  busy = true; const o = { duration: 520, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'both' };
  try { await n.decode(); } catch {}
  await old.animate([{ transform: 'none' }, { transform: `translateX(${-d * 70}%) rotate(${-d * 14}deg) scale(.7)`, opacity: 0 }], { ...o, duration: 340 }).finished;
  text(); stage.replaceChildren(n);
  word.animate([{ opacity: 0, transform: `translate(${d * 9}%,-54%)` }, { opacity: 1, transform: 'translate(0,-54%)' }], { duration: 800, easing: 'cubic-bezier(.2,.75,.2,1)' });
  $$('.row,.sum,.lh', looks).forEach((x, i) => x.animate([{ opacity: 0, transform: 'translateX(26px)' }, { opacity: 1, transform: 'none' }], { duration: 480, delay: i * 55, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' }));
  await n.animate([{ transform: `translateX(${d * 70}%) rotate(${d * 14}deg) scale(.7)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { ...o, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'none' }).finished; busy = false;
}
text(); stage.append(pic());
const [prev, next] = $$('.go > button'); prev.onclick = () => turn(-1); next.onclick = () => turn(1); dots.forEach((d, i) => { d.onclick = () => i !== at && turn(i - at); });
// slides by itself; waits while someone points at it, taps it, or has a window open
{ const play = $('.play'), PAUSE = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3.500" y="2.500" width="3" height="11" rx="1"/><rect x="9.500" y="2.500" width="3" height="11" rx="1"/></svg>', GO = '<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M5 2.800v10.400a.6.6 0 0 0 .9.500l8-5.200a.6.6 0 0 0 0-1l-8-5.200a.6.6 0 0 0-.9.500z"/></svg>';
  let on = !calm.matches, seen = false, over = false, rest = 0, spent = 0, was = performance.now(), slide = at; looks.style.setProperty('--t', `${SLIDE}ms`);
  const label = () => { play.innerHTML = on ? PAUSE : GO; play.setAttribute('aria-label', on ? 'Pause the slides' : 'Play the slides'); looks.classList.toggle('auto', on); $('.lh').setAttribute('aria-live', on ? 'off' : 'polite'); }; label();
  play.onclick = () => { on = !on; spent = 0; rest = 0; over = false; label(); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.45 }).observe(looks);
  looks.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') over = !!e.target.closest('.rows,.sum,.go'); }); looks.addEventListener('pointerleave', () => { over = false; });
  looks.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') rest = performance.now() + 6000; });
  setInterval(() => { const now = performance.now(), dt = now - was; was = now; if (slide !== at) { slide = at; spent = 0; }
    const hold = !on || !seen || over || busy || now < rest || document.hidden || itemBox.open || bagBox.open || looks.contains($(':focus-visible')); looks.classList.toggle('hold', hold); if (hold) return;
    spent += Math.min(dt, 200); if (spent >= SLIDE) { spent = 0; turn(1); } }, 100);
}
looks.onkeydown = (e) => { if (e.key === 'ArrowLeft') turn(-1); if (e.key === 'ArrowRight') turn(1); };
{ let x0 = null, y0; looks.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; }); addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 60 && Math.abs(e.clientX - x0) > Math.abs(e.clientY - y0) * 1.5) turn(e.clientX < x0 ? 1 : -1); x0 = null; }); addEventListener('pointercancel', () => { x0 = null; }); }

// ---------- custom piece
const form = $('.custom form'), show = $('.show'); let shown = '';
$('#o-flower').innerHTML = radios('flower', Object.keys(FLOWERS), 'Laliguras', (x) => `<span><img src="${img(FLOWERS[x].thumb)}" alt="" loading="lazy">${x}</span>`);
$('#o-piece').innerHTML = radios('piece', ['Earrings', 'Studs', 'Pendant', 'Ring', 'Brooch'], 'Earrings');
const pickNow = () => {
  const f = Object.fromEntries(new FormData(form)), F = FLOWERS[f.flower];
  if (shown !== f.flower) {
    shown = f.flower; if (!F.colours.includes(f.colour)) f.colour = F.colours[0]; $('#o-colour').innerHTML = radios('colour', F.colours, f.colour, dot);
    const old = $('img', show), n = new Image(); n.src = img(F.img); n.alt = `${f.flower} pieces`; n.onload = () => { show.prepend(n); if (old) { n.before(old); setTimeout(() => old.remove(), 700); } };
  }
  const name = `${f.colour} ${f.flower === 'Laliguras' ? f.flower : f.flower.toLowerCase()} ${f.piece.toLowerCase()}`;
  $('.tag').innerHTML = `<s style="--s:${COLOURS[f.colour]}"></s><span><b>${name}</b><i>Made to order</i></span>`; return { name, colour: f.colour };
};
form.onchange = pickNow; pickNow();
form.onsubmit = (e) => { e.preventDefault(); const c = pickNow(); add('custom', c.name, null, c.colour); bagBox.showModal(); };

// ---------- hero: floating pieces, then each photo rises from a card into the full screen
const film = $('.film'), sc = $$('.sc'), pics = sc.map((x) => $('img', x)), caps = $$('.cap'), fl = $$('.fl'), kinds = $('.kinds'), head = $('header'), table = $('.table'), tableImg = $('.table img');
const clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, t) => a + (b - a) * t;
const FAR = [[-1, 0.15, 1], [1, -0.25, 0.7], [0.9, 0.5, 1.3]], ptr = { x: 0, y: 0, tx: 0, ty: 0 };
let s = null, last = 0, raf = 0;
function frame(now) {
  raf = 0; const box = film.getBoundingClientRect(), H = innerHeight, W = film.clientWidth, goal = clamp(-box.top / (box.height - H)) * 2.35, still = calm.matches;
  const dt = Math.min(now - last, 50), e = 1 - Math.exp(-dt / 110); last = now; s = s === null || still ? goal : s + (goal - s) * e; if (Math.abs(goal - s) < 0.0004) s = goal;
  ptr.x += (ptr.tx - ptr.x) * e * 0.6; ptr.y += (ptr.ty - ptr.y) * e * 0.6;
  sc.forEach((el, i) => {
    const show = i ? ease((s - i + 0.7) / 0.62) : 1;
    if (i) { const w = mix(Math.min(W - 40, W * 0.44 + 90), W, show), h = mix(H * 0.5, H, show), top = mix(H, 0, show), x = (W - w) / 2; el.style.clipPath = `inset(${top}px ${x}px ${Math.max(0, H - top - h)}px ${x}px round ${mix(28, 0, show)}px)`; el.style.visibility = show < 0.002 ? 'hidden' : 'visible'; }
    el.style.setProperty('--k', show); pics[i].style.transform = still ? '' : `translate(${i ? 0 : ptr.x * W * -0.007}px,${i ? 0 : ptr.y * H * -0.007}px) scale(${mix(1.16, 1.03, i ? show : 1) + clamp(s - i) * 0.1})`;
    const cin = i ? ease((s - i + 0.2) / 0.2) : 1, cout = i < 2 ? 1 - ease((s - i - (i ? 0.32 : 0.12)) / 0.2) : 1, c = Math.min(cin, cout);
    caps[i].style.opacity = c; caps[i].style.visibility = c < 0.02 ? 'hidden' : 'visible'; caps[i].style.transform = still ? '' : `translateY(${(1 - c) * (cin < 1 ? 30 : -18)}px)`;
  });
  const go = ease(s / 0.5); fl.forEach((f, i) => { const [dx, dy, d] = FAR[i]; f.style.transform = still ? '' : `translate(${dx * go * W * 0.3 + ptr.x * Math.min(26, W * 0.018) * d}px,${dy * go * H * 0.5 + ptr.y * 20 * d}px) rotate(${dx * go * 26}deg)`; f.style.opacity = 1 - go; f.style.visibility = go > 0.98 ? 'hidden' : 'visible'; }); kinds.style.opacity = 0.92 * (1 - ease(s / 0.25));
  if (!still) { const r = table.getBoundingClientRect(); if (r.top < H && r.bottom > 0) tableImg.style.transform = `translateY(${-clamp((H - r.top) / (H + r.height)) * r.height * 0.12}px)`; }
  if (s !== goal || Math.abs(ptr.tx - ptr.x) + Math.abs(ptr.ty - ptr.y) > 0.004) kick();
}
const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
const scroll = () => { head.classList.toggle('on', film.getBoundingClientRect().bottom < 60); kick(); };
addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || s > 1 || calm.matches) return; ptr.tx = (e.clientX / innerWidth) * 2 - 1; ptr.ty = (e.clientY / innerHeight) * 2 - 1; kick(); }, { passive: true });
addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', kick); scroll(); save();
}
