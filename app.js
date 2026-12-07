const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const U = (id, w = 1000) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// Photos are Unsplash images verified as taken in Aceh; places without a verified photo use a typographic card.
const PLACES = [
  { id: 'baiturrahman', name: 'Baiturrahman Grand Mosque', region: 'Banda Aceh', type: 'Heritage', img: '1599185106854-70374cac2cbf', by: 'Olya Wijaya',
    short: 'Black domes, white arches and a reflecting pool at the heart of the city.',
    text: 'Built in 1881 and expanded over the following century, the mosque is the symbol of Banda Aceh. It survived the 2004 tsunami and sheltered survivors. Visitors are welcome outside prayer times.',
    facts: { Hours: 'Outside prayer times', Entry: 'Free', Tip: 'Come at golden hour; modest dress, headscarf for women' }, tags: 'mosque masjid city architecture' },
  { id: 'tsunami-museum', name: 'Aceh Tsunami Museum', region: 'Banda Aceh', type: 'Heritage', img: '1599537504477-ec5a7bb32321', by: 'julianto saputra',
    short: 'A memorial and an escape building, designed by Ridwan Kamil.',
    text: 'The museum tells the story of the 2004 Indian Ocean tsunami through a dark entrance passage, a chamber of names and exhibits on disaster preparedness. Its roof doubles as an evacuation point.',
    facts: { Hours: 'Usually closed Fridays', Entry: 'Small ticket fee', Tip: 'Allow 90 minutes' }, tags: 'museum history memorial city' },
  { id: 'coast', name: 'Banda Aceh Coastline', region: 'Banda Aceh', type: 'Coast', img: '1464184644983-efe0b93442db', by: 'Arto Marttinen',
    short: 'Green hills fall into the sea just minutes from the city centre.',
    text: 'Drive west from the city for sunset views over the Indian Ocean, fresh grilled fish at seaside stalls, and the port where ferries leave for Sabang.',
    facts: { Best: 'Late afternoon', 'Getting there': '15 min by car or motorbike', Tip: 'Combine with Ulee Lheue port' }, tags: 'sea sunset ocean beach coast' },
  { id: 'west-beaches', name: 'West Coast Beaches', region: 'Aceh Besar', type: 'Coast', img: '1602084670279-ee6b2a51ab79', by: 'Irfannur Diah',
    short: 'Long sandy bays such as Lampuuk and Lhoknga, popular with surfers.',
    text: 'South-west of Banda Aceh the coast opens into wide beaches backed by limestone cliffs. Calm mornings are good for swimming; the swell picks up for surfing between October and April.',
    facts: { Best: 'Morning swim, sunset walk', 'Getting there': '30–40 min from Banda Aceh', Tip: 'Respect flags; currents can be strong' }, tags: 'beach surf sand lampuuk lhoknga' },
  { id: 'gayo', name: 'Gayo Highlands', region: 'Central Aceh', type: 'Highlands', img: '1693207616823-b23117c79bef', by: 'Teuku Muhammad Farhan',
    short: 'Cool air, Lake Laut Tawar and some of Indonesia’s best Arabica.',
    text: 'Around Takengon, coffee farms climb the hillsides above Lake Laut Tawar. Visit a farm to see picking and roasting, then taste Gayo Arabica where it is grown.',
    facts: { Climate: '18–25 °C', 'Getting there': '≈ 7 h drive or a short flight', Tip: 'Bring a jacket for the evenings' }, tags: 'coffee kopi lake takengon mountain gayo' },
  { id: 'weh', name: 'Weh Island (Sabang)', region: 'Sabang', type: 'Coast', img: null,
    short: 'Indonesia’s northernmost island: coral reefs, clear water and Kilometre Zero.',
    text: 'A 45-minute fast ferry from Banda Aceh brings you to Weh. Snorkel at Iboih and Rubiah, visit the Kilometre Zero monument and watch the sun set over the Andaman Sea.',
    facts: { Best: 'March – August, calmer seas', 'Getting there': 'Ferry from Ulee Lheue', Tip: 'Book the fast ferry early on weekends' }, tags: 'island snorkel diving beach sabang reef' },
];
const FOOD = [
  { name: 'Mie Aceh', where: 'Everywhere', text: 'Thick yellow noodles in a spiced curry broth, often with crab, shrimp or beef. Ask for it goreng (fried) or kuah (soupy).', tags: 'noodle spicy seafood' },
  { name: 'Kopi Sanger', where: 'Coffee shops', text: 'Strong coffee “pulled” with condensed milk until frothy — the drink of long conversations.', tags: 'coffee kopi drink' },
  { name: 'Kuah Beulangong', where: 'Aceh Besar', text: 'Goat or beef curry cooked in huge pots for festivals and gatherings.', tags: 'curry goat beef' },
  { name: 'Ayam Tangkap', where: 'Banda Aceh', text: 'Crispy fried chicken buried in fried curry and pandan leaves.', tags: 'chicken fried' },
  { name: 'Gayo Arabica', where: 'Central Aceh', text: 'Bright, clean highland coffee, best tasted at a farm near Takengon.', tags: 'coffee kopi gayo highlands' },
  { name: 'Timphan', where: 'Homes & festivals', text: 'Soft banana-flour parcels filled with coconut custard, steamed in banana leaf.', tags: 'sweet dessert snack' },
];
const GALLERY = [
  ['1630225761431-56260e54e02e', 'Sangga Rima Roman Selia', 'Baiturrahman Grand Mosque'],
  ['1610606631935-08ad8548eed2', 'Muradi', 'Maulid celebration'],
  ['1569437694547-ad544ea5865b', 'julianto saputra', 'Baiturrahman Mosque'],
  ['1580630559416-c240a7654d69', 'Gabut Production', 'Aceh'],
  ['1600949248929-ddf3a9bc0d73', 'Misqal Novio Reeza', 'Grand mosque, Aceh'],
  ['1513805803880-7b2b3b537641', 'nisfal desmianda', 'Morning coffee'],
];

const SAVE_KEY = 'explore-aceh-saved';
let saved = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || '[]'));
let type = 'All', query = '';
const match = (o, q) => !q || [o.name, o.region, o.where, o.type, o.tags, o.short].join(' ').toLowerCase().includes(q);

function renderPlaces() {
  const q = query.toLowerCase().trim();
  const list = PLACES.filter(p => (type === 'All' || p.type === type) && match(p, q));
  $('#dest-grid').innerHTML = list.map((p, i) => `
    <article class="dest ${p.img ? '' : 'noimg'}" style="animation-delay:${i * 70}ms" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)} — details">
      ${p.img ? `<img src="${U(p.img, i < 2 ? 1300 : 900)}" alt="" loading="lazy">` : ''}
      <button class="save" data-save="${p.id}" aria-pressed="${saved.has(p.id)}" aria-label="Save ${esc(p.name)}">${saved.has(p.id) ? '♥' : '♡'}</button>
      <div class="txt"><span class="tag">${p.region} · ${p.type}</span><h3>${p.name}</h3><p>${p.short}</p></div>
    </article>`).join('');
  const foods = FOOD.filter(f => match(f, q));
  $('#menu').innerHTML = foods.length ? foods.map((f, i) => `<li style="animation-delay:${i * 50}ms"><h3>${f.name}</h3><span class="where">${f.where}</span><p>${f.text}</p></li>`).join('')
    : `<li class="empty-row">No dishes match “${esc(query)}”.</li>`;
  $('#empty').hidden = list.length > 0;
  $('#empty-q').textContent = query;
  $('#result').textContent = q ? `${list.length} place${list.length === 1 ? '' : 's'} and ${foods.length} dish${foods.length === 1 ? '' : 'es'} for “${query}”` : '';
}

function renderSaved() {
  const items = PLACES.filter(p => saved.has(p.id));
  $('#saved').innerHTML = items.length ? items.map(p => `<span>${p.name}<button data-unsave="${p.id}" aria-label="Remove ${esc(p.name)}">✕</button></span>`).join('') : '<em>Nothing saved yet.</em>';
}
function toggleSave(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  localStorage.setItem(SAVE_KEY, JSON.stringify([...saved]));
  renderPlaces(); renderSaved();
  if ($('#modal').open) setModalSave(id);
}

// Filters
const types = ['All', ...new Set(PLACES.map(p => p.type))];
$('#types').innerHTML = types.map(t => `<button class="chip" data-type="${t}" aria-pressed="${t === 'All'}">${t}</button>`).join('');
$('#types').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  type = c.dataset.type;
  document.querySelectorAll('#types .chip').forEach(x => x.setAttribute('aria-pressed', x === c));
  renderPlaces();
});
const runSearch = q => { query = q; $('#q').value = q; type = 'All'; document.querySelectorAll('#types .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.type === 'All')); renderPlaces(); $('#destinations').scrollIntoView({ behavior: 'smooth' }); };
$('#search').addEventListener('submit', e => { e.preventDefault(); runSearch($('#q').value); });
$('#q').addEventListener('input', e => { query = e.target.value; renderPlaces(); });
document.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => runSearch(b.dataset.q)));
$('#clear').addEventListener('click', () => runSearch(''));

// Modal
const modal = $('#modal');
function setModalSave(id) { $('#m-save').textContent = saved.has(id) ? '♥ Saved to your trip' : '♡ Save to my trip'; $('#m-save').dataset.id = id; }
function openPlace(id) {
  const p = PLACES.find(x => x.id === id);
  const img = $('figure img', modal);
  img.hidden = !p.img; if (p.img) { img.src = U(p.img, 1200); img.alt = p.name; }
  $('#m-credit').textContent = p.img ? `Photo: ${p.by} / Unsplash` : '';
  $('#m-region').textContent = `${p.region} · ${p.type}`;
  $('#m-title').textContent = p.name; $('#m-text').textContent = p.text;
  $('#m-facts').innerHTML = Object.entries(p.facts).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  setModalSave(id); modal.showModal();
}
$('#dest-grid').addEventListener('click', e => {
  const s = e.target.closest('[data-save]'); if (s) return toggleSave(s.dataset.save);
  const d = e.target.closest('.dest'); if (d) openPlace(d.dataset.id);
});
$('#dest-grid').addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.dest')) { e.preventDefault(); openPlace(e.target.dataset.id); } });
$('#m-save').addEventListener('click', e => toggleSave(e.currentTarget.dataset.id));
$('.close', modal).addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });
$('#saved').addEventListener('click', e => { const b = e.target.closest('[data-unsave]'); if (b) toggleSave(b.dataset.unsave); });

// Gallery
$('#strip').innerHTML = GALLERY.map(([id, by, cap]) => `<figure><img src="${U(id, 900)}" alt="${cap}" loading="lazy"><figcaption>${cap} — ${by} / Unsplash</figcaption></figure>`).join('');
document.querySelectorAll('.g-nav button').forEach(b => b.addEventListener('click', () => $('#strip').scrollBy({ left: b.dataset.dir * $('#strip').clientWidth * .7, behavior: 'smooth' })));

// Menu + reveal
const burger = $('.burger');
burger.addEventListener('click', () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); });
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); }));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

renderPlaces(); renderSaved();
