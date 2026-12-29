export const LAST_YEAR = 1930;
export const SOUND = { silent: 'Silent', part: 'Part talkie', talkie: 'Talkie' };
export const decadeOf = (year) => `${Math.floor(year / 10) * 10}s`;
export const genresOf = (films) => [...new Set(films.flatMap((f) => f.genres))].sort();
export const decadesOf = (films) => [...new Set(films.map((f) => decadeOf(f.year)))].sort();
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filterFilms(films, { genre = '', decade = '', sound = '', text = '', hideSeen = false } = {}, seen = new Set()) {
  const words = fold(String(text).slice(0, 200)).split(/\s+/).filter(Boolean);
  return films.filter((f) => (!genre || f.genres.includes(genre))
    && (!decade || decadeOf(f.year) === decade)
    && (!sound || (sound === 'silent') === (f.sound === 'silent'))
    && (!hideSeen || !seen.has(f.id))
    && words.every((w) => fold(`${f.title} ${f.director} ${f.year}`).includes(w)));
}

// Random film from the list, never the one already showing unless it is the only one.
export function pick(list, currentId = '', random = Math.random) {
  if (!list.length) return null;
  const others = list.filter((f) => f.id !== currentId);
  const from = others.length ? others : list;
  return from[Math.min(from.length - 1, Math.floor(random() * from.length))];
}

// Search pages only. These are never links to a particular upload.
export function archiveSearch(film) {
  const words = film.title.replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim();
  return 'https://archive.org/search?' + new URLSearchParams({ query: `title:("${words}") AND mediatype:movies` });
}
export function wikipediaSearch(film) {
  return 'https://en.wikipedia.org/w/index.php?' + new URLSearchParams({ title: 'Special:Search', search: `${film.title} ${film.year} film` });
}
