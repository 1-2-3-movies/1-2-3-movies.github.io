import test from 'node:test';
import assert from 'node:assert/strict';
import { films } from '../films.js';
import { filterFilms, pick, archiveSearch, wikipediaSearch, decadesOf, genresOf, SOUND, LAST_YEAR } from '../core.js';

test('every film is complete, unique and from 1930 or earlier', () => {
  assert.equal(new Set(films.map((f) => f.id)).size, films.length);
  for (const f of films) {
    assert.ok(f.title && f.director && f.genres.length && SOUND[f.sound], f.title);
    assert.ok(Number.isInteger(f.year) && f.year >= 1890 && f.year <= LAST_YEAR, f.title);
  }
});
test('filters combine', () => {
  const r = filterFilms(films, { genre: 'Western', decade: '1930s' });
  assert.deepEqual(r.map((f) => f.title), ['The Big Trail']);
  assert.ok(filterFilms(films, { sound: 'talkie' }).some((f) => f.sound === 'part'));
  assert.ok(filterFilms(films, { sound: 'silent' }).every((f) => f.sound === 'silent'));
});
test('search ignores accents and case and covers directors', () => {
  assert.equal(filterFilms(films, { text: 'MELIES' })[0].title, 'A Trip to the Moon');
  assert.equal(filterFilms(films, { text: 'keaton 1926' })[0].title, 'The General');
  assert.equal(filterFilms(films, { text: 'zzz' }).length, 0);
});
test('seen films can be hidden', () => {
  const seen = new Set([films[0].id]);
  assert.equal(filterFilms(films, { hideSeen: true }, seen).length, films.length - 1);
  assert.equal(filterFilms(films, {}, seen).length, films.length);
});
test('pick avoids repeating the current film and handles short lists', () => {
  assert.equal(pick([]), null);
  assert.equal(pick([films[0]], films[0].id), films[0]);
  for (const r of [0, 0.5, 0.999999, 1]) assert.notEqual(pick(films, films[3].id, () => r).id, films[3].id);
});
test('pick can reach every film', () => {
  const got = new Set(films.map((_, i) => pick(films, '', () => (i + 0.5) / films.length).id));
  assert.equal(got.size, films.length);
});
test('links are search pages with encoded titles', () => {
  for (const f of films) {
    const a = new URL(archiveSearch(f)), w = new URL(wikipediaSearch(f));
    assert.equal(a.pathname, '/search'); assert.equal(a.host, 'archive.org');
    assert.equal(w.searchParams.get('title'), 'Special:Search');
    assert.ok(w.searchParams.get('search').startsWith(f.title));
  }
  const ben = films.find((f) => f.title.startsWith('Ben-Hur'));
  assert.equal(new URL(archiveSearch(ben)).searchParams.get('query'), 'title:("Ben-Hur A Tale of the Christ") AND mediatype:movies');
});
test('filter menus come from the data', () => {
  assert.deepEqual(decadesOf(films), ['1900s', '1920s', '1930s']);
  assert.ok(genresOf(films).includes('Horror'));
});
