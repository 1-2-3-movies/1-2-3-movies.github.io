import { films } from './films.js';
import { filterFilms, pick, archiveSearch, wikipediaSearch, genresOf, decadesOf, SOUND } from './core.js';
const $ = (id) => document.getElementById(id);
const el = (t, text, cls) => { const e = document.createElement(t); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
let seen = new Set(), now = null;
try { const s = JSON.parse(localStorage.getItem('film-night-seen')); if (Array.isArray(s)) seen = new Set(s.filter((x) => films.some((f) => f.id === x))); } catch {}

const matches = () => filterFilms(films, { genre: $('genre').value, decade: $('decade').value, sound: $('sound').value, text: $('q').value, hideSeen: $('hide').checked }, seen);

function show(film) {
  now = film;
  $('title').textContent = film.title;
  $('by').textContent = `${film.year}, directed by ${film.director}`;
  $('kind').textContent = [...film.genres, SOUND[film.sound]].join(' / ');
  $('note').textContent = film.note;
  $('ia').href = archiveSearch(film); $('wp').href = wikipediaSearch(film);
  const s = seen.has(film.id);
  $('seen').setAttribute('aria-pressed', s); $('seen').textContent = s ? 'Seen' : 'Mark as seen';
  history.replaceState(null, '', '#' + film.id);
  for (const b of $('list').querySelectorAll('button')) b.toggleAttribute('aria-current', b.dataset.id === film.id);
}
function list() {
  const hits = matches();
  $('again').disabled = !hits.length;
  $('count').textContent = hits.length ? `${hits.length} of ${films.length} films in the draw. Choose one, or let the button decide.` : 'No films match. Loosen a filter to fill the draw again.';
  $('list').replaceChildren(...hits.map((f) => {
    const li = el('li'), b = el('button'), t = el('span');
    b.type = 'button'; b.dataset.id = f.id; b.toggleAttribute('aria-current', f.id === now?.id);
    t.append(el('b', f.title), el('span', f.director + (seen.has(f.id) ? ' (seen)' : ''), 'd'));
    b.append(el('span', f.year), t);
    b.onclick = () => { show(f); $('title').scrollIntoView({ block: 'center' }); };
    li.append(b); return li;
  }));
}
for (const [id, vals] of [['genre', genresOf(films)], ['decade', decadesOf(films)]]) $(id).append(...vals.map((v) => { const o = el('option', v === '1930s' ? '1930 only' : v); o.value = v; return o; }));
for (const id of ['genre', 'decade', 'sound', 'hide']) $(id).onchange = () => { list(); const m = matches(); if (m.length && !m.some((f) => f.id === now?.id)) show(pick(m)); };
$('q').oninput = list;
$('again').onclick = () => { const f = pick(matches(), now?.id); if (f) show(f); };
$('seen').onclick = () => {
  if (seen.has(now.id)) seen.delete(now.id); else seen.add(now.id);
  try { localStorage.setItem('film-night-seen', JSON.stringify([...seen])); } catch {}
  list(); show(now);
};
const fromHash = () => films.find((f) => f.id === location.hash.slice(1));
addEventListener('hashchange', () => { const f = fromHash(); if (f) show(f); });
list(); show(fromHash() || pick(films));
