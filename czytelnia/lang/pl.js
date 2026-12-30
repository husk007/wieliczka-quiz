import { ARTYKULY, KATEGORIE } from '../dane.js';

// Napisy, tematy i tytuły Czytelni w jednym języku. {0} to miejsce na liczbę albo przycisk.
export const NAPISY = {
  lokalizacja: "pl_PL",
  nazwa: "Solna Czytelnia",
  opis: "Zabawne artykuły o kopalni w Wieliczce, soli, legendach i górnikach, zrobione z pytań quizu.",
  skok: "Przejdź do treści",
  spis: "Spis treści",
  quiz: "Quiz o Wieliczce",
  wszystkieArt: "Wszystkie artykuły",
  min: "{0} min czytania",
  laczy: "Łączy {0} z quizu",
  czytanie: "Czytanie na głos",
  posluchaj: "Posłuchaj",
  pauza: "Pauza",
  wznow: "Wznów",
  stop: "Stop",
  tempo: "Tempo",
  tempa: ["wolniej", "zwykłe", "szybciej", "bardzo szybko"],
  wArt: "W tym artykule",
  wroc: "Wróć do gry i sprawdź się przy stole",
  czeka: "Gra czeka w poprzedniej karcie. Tę możesz po prostu zamknąć.",
  inne: "Inne artykuły",
  poprzedni: "Poprzedni",
  nastepny: "Następny",
  wstep: "Historie spod ziemi, opowiedziane tak, jak się je opowiada przy stole. Ułożone według roku górnika: od Barbórki, przez pasterkę w solnej kaplicy, po październikową kapustę w beczce.",
  szukaj: "Szukaj",
  przyklad: "np. Skarbnik, Chopin, konie",
  temat: "Temat",
  wszystkie: "Wszystkie",
  pusto: "Nic tu nie pasuje. Spróbuj krótszego słowa albo {0}.",
  pokaz: "pokaż wszystkie artykuły",
  wykonanie: "Wykonanie:",
  jezyki: "Język",
  artykuly: "artykuł|artykuły|artykułów",
  pytania: "pytanie|pytania|pytań",
  brak: "To urządzenie nie ma polskiego głosu. Dodaj go w ustawieniach telefonu (szukaj: „zamiana tekstu na mowę” albo „treść mówiona”) i odśwież stronę.",
  blad: "Nie udało się uruchomić czytania. Spróbuj jeszcze raz albo otwórz stronę w innej przeglądarce.",
  fan: "Nieoficjalna strona miłośników Wieliczki. Nie jest związana z Kopalnią Soli „Wieliczka”.",
};

export const KAT = Object.fromEntries(KATEGORIE.map((k) => [k, k]));
export const ART = Object.fromEntries(ARTYKULY.map((a) => [a.slug, [a.tytul, a.zajawka, a.slowa, a.chwila]]));
