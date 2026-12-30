import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { QUESTIONS } from '../js/questions.js';
import { ARTYKULY, KATEGORIE } from '../czytelnia/dane.js';
import { podpis } from '../js/podpis.js';
import { GOTOWE, jestTresc, plikTresci, stareStrony, zMarkdown, zloz } from './make-czytelnia.js';
import { JEZYKI } from '../js/i18n.js';

const ROOT = new URL('../', import.meta.url);

test('każdy z 12 artykułów ma swoje 15 pytań, a każde pytanie swój artykuł', () => {
  assert.equal(ARTYKULY.length, 12);
  const slugi = new Set(ARTYKULY.map((a) => a.slug));
  for (const q of QUESTIONS) assert.ok(slugi.has(q.artykul), `${q.id}: nie ma artykułu ${q.artykul}`);
  for (const a of ARTYKULY) assert.equal(QUESTIONS.filter((q) => q.artykul === a.slug).length, 15, a.slug);
  assert.ok(ARTYKULY.every((a) => jestTresc(a)));
});

test('dane artykułów są kompletne i niepowtarzalne', () => {
  for (const pole of ['slug', 'tytul', 'zajawka']) assert.equal(new Set(ARTYKULY.map((a) => a[pole])).size, ARTYKULY.length, pole);
  for (const a of ARTYKULY) {
    assert.match(a.slug, /^[a-z]+(-[a-z]+)*$/);
    assert.ok(KATEGORIE.includes(a.kategoria), a.slug);
    assert.ok(a.tytul && a.zajawka && a.slowa, a.slug);
  }
  const slugi = new Set(ARTYKULY.map((a) => a.slug + '.md'));
  for (const f of readdirSync(new URL('czytelnia/tresc/', ROOT), { recursive: true })) if (f.endsWith('.md')) assert.ok(slugi.has(f.split('/').at(-1)), `${f} nie ma wpisu w dane.js`);
});

test('spis według roku górnika: każdy artykuł ma swój dzień, a tematy się mieszają', () => {
  const MIESIACE = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']; // od Barbórki do listopada
  const dni = ARTYKULY.map((a) => { const [d, m] = a.data.split(' '); assert.ok(MIESIACE.includes(m), a.data); return MIESIACE.indexOf(m) * 31 + +d; });
  dni.forEach((d, i) => assert.ok(!i || d > dni[i - 1], ARTYKULY[i].slug));
  assert.equal(new Set(ARTYKULY.map((a) => a.chwila)).size, 12);
  ARTYKULY.forEach((a, i) => assert.notEqual(a.kategoria, ARTYKULY[i + 1]?.kategoria, `${a.slug}: obok siebie dwa artykuły z tego samego tematu`));
});

test('podpisy pytań są różne', () => {
  assert.equal(new Set(QUESTIONS.map((q) => podpis(q.q))).size, 180);
});

test('strony są aktualne (po zmianach: npm run czytelnia)', () => {
  const pliki = zloz();
  for (const [f, tresc] of pliki) assert.ok(existsSync(new URL(f, ROOT)) && readFileSync(new URL(f, ROOT), 'utf8') === tresc, `${f}: uruchom npm run czytelnia`);
  for (const f of stareStrony()) assert.ok(pliki.has(f), `zbędny plik ${f}`);
});

test('odnośniki i pliki na stronach istnieją i są względne', () => {
  const pliki = zloz();
  for (const [f, html] of pliki) {
    if (!f.endsWith('.html')) continue;
    for (const [, cel] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (cel.startsWith('data:') || cel === 'https://husk-labs.com/assets/tag.js') continue; // wspólny skrypt reklam i statystyk
      assert.ok(!/^(\/|[a-z]+:)/i.test(cel), `${f}: ${cel} nie jest ścieżką względną`);
      const u = new URL(cel, new URL(f, ROOT));
      const plik = new URL(u.pathname.endsWith('/') ? 'index.html' : '', u);
      plik.search = plik.hash = '';
      assert.ok(existsSync(plik), `${f}: martwy odnośnik ${cel}`);
      if (cel.startsWith('#')) assert.ok(html.includes(`id="${cel.slice(1)}"`), `${f}: brak ${cel}`);
      if (cel.startsWith('./#')) assert.ok(pliki.get(new URL(plik).pathname.slice(ROOT.pathname.length)).includes(`data-kat="${decodeURIComponent(cel.slice(3))}"`), cel);
    }
    const kotwice = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(kotwice).size, kotwice.length, `${f}: powtórzony identyfikator`);
    assert.match(html, /alt="huSk"/);
    assert.match(html, /@husk/);
  }
});

test('teksty: pełna długość, śródtytuły, ramka, bez resztek znaczników', () => {
  for (const a of ARTYKULY.filter((a) => jestTresc(a))) {
    const { html, naglowki, dlugosc } = zMarkdown(readFileSync(new URL(`czytelnia/tresc/${a.slug}.md`, ROOT), 'utf8'));
    assert.ok(dlugosc >= 340, `${a.slug}: tylko ${dlugosc} słów`);
    assert.ok(naglowki.length >= 3, a.slug);
    assert.match(html, /class="ramka"/, a.slug);
    assert.doesNotMatch(html, /\*|<p>#|—/, a.slug);
    assert.doesNotMatch(html, /warto (zauważyć|dodać|wspomnieć)|podsumowując|nie sposób/i, a.slug);
  }
});

const obce = Object.keys(JEZYKI).filter((k) => k !== 'pl');
for (const kod of obce) test(`Czytelnia ${kod}: dane, napisy i artykuły zgodne z polskimi`, async () => {
  const [pl, m] = await Promise.all(['pl', kod].map((k) => import(`../czytelnia/lang/${k}.js`)));
  assert.deepEqual(Object.keys(m.NAPISY), Object.keys(pl.NAPISY));
  for (const [k, x] of Object.entries(pl.NAPISY)) assert.equal(String(m.NAPISY[k]).includes('{0}'), String(x).includes('{0}'), k);
  assert.ok(GOTOWE.includes(kod), 'brakuje artykułów');
  assert.deepEqual(Object.keys(m.KAT), KATEGORIE);
  assert.equal(new Set(Object.values(m.KAT)).size, KATEGORIE.length);
  for (const i of [0, 1, 3]) assert.equal(new Set(ARTYKULY.map((a) => m.ART[a.slug][i])).size, ARTYKULY.length);
  for (const a of ARTYKULY) {
    const [wzor, tekst] = ['pl', kod].map((k) => zMarkdown(readFileSync(new URL(plikTresci(a.slug, k), ROOT), 'utf8')));
    assert.ok(m.ART[a.slug].length === 4 && m.ART[a.slug].every(Boolean), a.slug);
    assert.equal(tekst.naglowki.length, wzor.naglowki.length, `${a.slug}: śródtytuły`);
    for (const znak of ['class="ramka"', '<p>']) assert.equal(tekst.html.split(znak).length, wzor.html.split(znak).length, `${a.slug}: ${znak}`);
    const stosunek = tekst.html.length / wzor.html.length;
    assert.ok(stosunek > 0.75 && stosunek < 1.5, `${a.slug}: długość ${stosunek.toFixed(2)}`);
    assert.doesNotMatch(tekst.html, /\*|<p>#|—/, a.slug);
    if (kod !== 'uk') assert.doesNotMatch(tekst.html.replace(/<em>.*?<\/em>/g, ''), /\p{Script=Cyrillic}/u, a.slug);
    else assert.doesNotMatch(tekst.html, /[ыэъё]/i, a.slug);
  }
});
