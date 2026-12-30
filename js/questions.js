import { LEGENDY } from './pytania/legendy.js';
import { DZIEJE } from './pytania/dzieje.js';
import { PRACA } from './pytania/praca.js';
import { PODZIEMIA } from './pytania/podziemia.js';
import { SWIAT } from './pytania/swiat.js';

// Baza pytań. Każdy blok to jeden temat: [adres artykułu w Czytelni, kategoria, [pytania]].
// ABCD: [trudność 1-3, pytanie, POPRAWNA, błędna, błędna, błędna, ciekawostka]; kolejność odpowiedzi jest losowana dopiero w grze.
// Prawda/fałsz: [trudność, stwierdzenie, true/false, ciekawostka]
// Nowe pytania dopisuj na końcu bloku, bo identyfikatory (zapisany wybór pytań) zależą od kolejności.
const BLOKI = [...LEGENDY, ...DZIEJE, ...PRACA, ...PODZIEMIA, ...SWIAT];

export const QUESTIONS = BLOKI.flatMap(([artykul, cat, pytania]) => pytania.map(([level, q, ...r], i) => {
  const id = `${artykul}-${String(i + 1).padStart(2, '0')}`;
  return r.length === 2
    ? { id, artykul, type: 'tf', cat, level, q, options: ['Prawda', 'Fałsz'], correct: r[0] ? 0 : 1, note: r[1] }
    : { id, artykul, type: 'abcd', cat, level, q, options: r.slice(0, 4), correct: 0, note: r[4] };
}));
