const STORAGE_KEY = "personal-habit-tracker-v1";
const CALENDAR_EVENTS_KEY = "personal-habit-tracker-calendar-events-v1";
const THEME_KEY = "personal-habit-tracker-theme";
const LANGUAGE_KEY = "personal-habit-tracker-language";
const USERNAME_KEY = "personal-habit-tracker-username";
const SCHEME_KEY = "personal-habit-tracker-scheme";
const SCHEMES = ["purple", "blue", "red", "green"];
const LOCALES = {
  hu: "hu-HU",
  en: "en-US",
  pl: "pl-PL",
  de: "de-DE"
};
const TRANSLATIONS = {
  hu: {
    title: "Szokáskövető",
    puzzle: "Kirakó",
    puzzleNew: "Új feladvány",
    puzzleDaily: "Mai feladvány",
    puzzleRotate: "Forgatás (R)",
    puzzleSolved: "Kirakva.",
    puzzleHelp: "Válassz egy elemet, forgasd el, majd kattints a táblára. Lerakott elemre kattintva visszaveheted.",
    language: "Nyelv",
    editProfile: "Név módosítása",
    light: "Világos",
    dark: "Sötét",
    overview: "Áttekintés",
    calendar: "Naptár",
    addGoal: "Új cél",
    habitName: "Szokás neve",
    habitReason: "Miért fontos?",
    frequency: "Ritmus",
    color: "Szín",
    daily: "Napi",
    weekly: "Heti",
    weeklyTarget: "Heti cél",
    weeklyTargetAuto: "Heti cél (automatikus)",
    addHabit: "Szokás hozzáadása",
    backup: "Biztonsági mentés",
    backupTitle: "Adatok exportálása és importálása",
    backupCopy: "Mentsd le a szokásaidat egy fájlba, vagy tölts vissza egy korábbi mentést.",
    export: "Adatok exportálása",
    import: "Mentés visszatöltése",
    weeklyView: "Heti nézet",
    yourHabits: "Szokásaid",
    loadSamples: "Minta betöltése",
    weeklyOverview: "Heti áttekintés",
    monthlyView: "Havi nézet",
    prev: "Előző",
    next: "Következő",
    googleCalendar: "Google Naptár",
    importCalendar: "Naptár importálása",
    importCalendarCopy: "Tölts fel egy Google Naptárból exportált `.ics` fájlt. Az események külön naptári bejegyzésként jelennek meg, és a többnapos programok minden érintett napra átnyúlnak.",
    googleImport: "Google Naptár import",
    manualEvent: "Kézi esemény",
    addProgram: "Program hozzáadása",
    eventName: "Esemény neve",
    startDate: "Kezdőnap",
    endDate: "Zárónap",
    allDay: "Egész napos esemény",
    startTime: "Kezdés",
    endTime: "Befejezés",
    notes: "Megjegyzés",
    saveEvent: "Esemény mentése",
    cancelEdit: "Szerkesztés megszakítása",
    whatCallYou: "Hogy szólíthatlak?",
    welcomeCopy: "A név csak ezen az eszközön tárolódik.",
    yourName: "Neved",
    letsStart: "Kezdjük",
    edit: "Szerkesztés",
    delete: "Törlés",
    close: "Bezárás",
    when: "Mikor",
    duration: "Időtartam",
    source: "Forrás",
    noteEmpty: "Nincs megjegyzés.",
    habitDeletedAria: "Szokás törlése",
    statToday: "Mai teljesítmény",
    statBest: "Legjobb jelenlegi sorozat",
    statThirty: "Elmúlt 30 napos teljesítmény",
    statWeeklyWins: "Heti sikerek",
    emptyHabits: "Nincs még szokás. Add hozzá az elsőt az űrlapon.",
    noReason: "Még nincs megjegyzés",
    dailyHabit: "Napi szokás",
    streak: "{count} napos sorozat",
    emptyWeekly: "Itt jelenik meg a heti áttekintés, amint lesznek követett szokásaid.",
    noMarks: "Nincs jelölés",
    friend: "Barátom",
    profileCopy: "Itt bármikor átírhatod, hogyan szólítson meg az app. A többi adatod megmarad.",
    saveName: "Név mentése",
    exportSuccess: "Az adatok exportálása sikerült.",
    importSuccess: "A mentés visszatöltése sikerült.",
    importError: "A fájl nem olvasható be. Válassz érvényes JSON mentést.",
    unnamedHabit: "Névtelen szokás",
    eventRequired: "Az esemény neve és dátuma kötelező.",
    eventEndError: "A zárónap nem lehet korábbi a kezdőnapnál.",
    eventTimeError: "Az aznapi befejezés legyen későbbi a kezdésnél.",
    eventSaved: "Az esemény mentése sikerült.",
    eventUpdated: "Az esemény frissítése sikerült.",
    sampleLoaded: "Minta szokások betöltve.",
    calendarImportSuccess: "{count} naptári esemény importálva.",
    calendarImportError: "Nem sikerült feldolgozni a naptárfájlt. Exportálj `.ics` fájlt a Google Naptárból, majd próbáld újra.",
    unnamedEvent: "Névtelen esemény",
    importedCalendar: "Importált naptár",
    manualEntry: "Kézzel rögzített",
    eventDeleted: "Az esemény törlése sikerült.",
    allDayShort: "egész nap",
    allDayLabel: "Egész napos",
    multiDayAllDay: "Többnapos, egész napos",
    exampleName: "Például: Pisti",
    exampleHabit: "Reggeli séta",
    exampleReason: "Egyenletesebbé teszi az energiaszintemet",
    exampleEvent: "Például: Edzés",
    exampleNotes: "Rövid leírás vagy helyszín",
  },
  en: {
    title: "Habit Tracker",
    puzzle: "Puzzle",
    puzzleNew: "New puzzle",
    puzzleDaily: "Today's puzzle",
    puzzleRotate: "Rotate (R)",
    puzzleSolved: "Solved.",
    puzzleHelp: "Pick a piece, rotate it, then click the board. Click a placed piece to take it back.",
    language: "Language",
    editProfile: "Edit name",
    light: "Light",
    dark: "Dark",
    overview: "Overview",
    calendar: "Calendar",
    addGoal: "New goal",
    habitName: "Habit name",
    habitReason: "Why is it important?",
    frequency: "Rhythm",
    color: "Color",
    daily: "Daily",
    weekly: "Weekly",
    weeklyTarget: "Weekly target",
    weeklyTargetAuto: "Weekly target (automatic)",
    addHabit: "Add habit",
    backup: "Backup",
    backupTitle: "Export and import data",
    backupCopy: "Save your habits to a file or restore an earlier backup.",
    export: "Export data",
    import: "Restore backup",
    weeklyView: "Weekly view",
    yourHabits: "Your habits",
    loadSamples: "Load samples",
    weeklyOverview: "Weekly overview",
    monthlyView: "Monthly view",
    prev: "Previous",
    next: "Next",
    googleCalendar: "Google Calendar",
    importCalendar: "Import calendar",
    importCalendarCopy: "Upload an `.ics` file exported from Google Calendar. Events appear as separate calendar entries, and multi-day programs span every affected day.",
    googleImport: "Import Google Calendar",
    manualEvent: "Manual event",
    addProgram: "Add program",
    eventName: "Event name",
    startDate: "Start date",
    endDate: "End date",
    allDay: "All-day event",
    startTime: "Start",
    endTime: "End",
    notes: "Notes",
    saveEvent: "Save event",
    cancelEdit: "Cancel editing",
    whatCallYou: "What should I call you?",
    welcomeCopy: "Stored on this device only.",
    yourName: "Your name",
    letsStart: "Let's start",
    edit: "Edit",
    delete: "Delete",
    close: "Close",
    when: "When",
    duration: "Duration",
    source: "Source",
    noteEmpty: "No notes.",
    habitDeletedAria: "Delete habit",
    statToday: "Today's completion",
    statBest: "Best current streak",
    statThirty: "Last 30 days performance",
    statWeeklyWins: "Weekly wins",
    emptyHabits: "No habits yet. Add one using the form.",
    noReason: "No note yet",
    dailyHabit: "Daily habit",
    streak: "{count}-day streak",
    emptyWeekly: "Your weekly overview will appear here once you start tracking habits.",
    noMarks: "No entries",
    friend: "Friend",
    profileCopy: "You can change how the app addresses you at any time. Your other data will stay intact.",
    saveName: "Save name",
    exportSuccess: "Data export completed successfully.",
    importSuccess: "Backup restored successfully.",
    importError: "The file could not be read. Choose a valid JSON backup.",
    unnamedHabit: "Untitled habit",
    eventRequired: "Event name and dates are required.",
    eventEndError: "The end date cannot be earlier than the start date.",
    eventTimeError: "For same-day events, the end time must be later than the start time.",
    eventSaved: "Event saved successfully.",
    eventUpdated: "Event updated successfully.",
    sampleLoaded: "Sample habits loaded.",
    calendarImportSuccess: "{count} calendar events imported.",
    calendarImportError: "The calendar file could not be processed. Export an `.ics` file from Google Calendar and try again.",
    unnamedEvent: "Untitled event",
    importedCalendar: "Imported calendar",
    manualEntry: "Manually added",
    eventDeleted: "Event deleted successfully.",
    allDayShort: "all day",
    allDayLabel: "All day",
    multiDayAllDay: "Multi-day, all day",
    exampleName: "For example: Alex",
    exampleHabit: "Morning walk",
    exampleReason: "It balances my energy levels",
    exampleEvent: "For example: Workout",
    exampleNotes: "Short description or location",
  },
  pl: {
    title: "Śledzik nawyków",
    puzzle: "Układanka",
    puzzleNew: "Nowa układanka",
    puzzleDaily: "Dzisiejsza układanka",
    puzzleRotate: "Obróć (R)",
    puzzleSolved: "Ułożone.",
    puzzleHelp: "Wybierz element, obróć go i kliknij planszę. Kliknij położony element, by go zdjąć.",
    language: "Język",
    editProfile: "Zmień imię",
    light: "Jasny",
    dark: "Ciemny",
    overview: "Przegląd",
    calendar: "Kalendarz",
    addGoal: "Nowy cel",
    habitName: "Nazwa nawyku",
    habitReason: "Dlaczego to ważne?",
    frequency: "Rytm",
    color: "Kolor",
    daily: "Codziennie",
    weekly: "Tygodniowo",
    weeklyTarget: "Cel tygodniowy",
    weeklyTargetAuto: "Cel tygodniowy (automatyczny)",
    addHabit: "Dodaj nawyk",
    backup: "Kopia zapasowa",
    backupTitle: "Eksport i import danych",
    backupCopy: "Zapisz swoje nawyki do pliku lub przywróć wcześniejszą kopię.",
    export: "Eksportuj dane",
    import: "Przywróć kopię",
    weeklyView: "Widok tygodniowy",
    yourHabits: "Twoje nawyki",
    loadSamples: "Wczytaj przykłady",
    weeklyOverview: "Przegląd tygodnia",
    monthlyView: "Widok miesięczny",
    prev: "Poprzedni",
    next: "Następny",
    googleCalendar: "Google Kalendarz",
    importCalendar: "Import kalendarza",
    importCalendarCopy: "Wgraj plik `.ics` wyeksportowany z Google Calendar. Wydarzenia pojawią się jako osobne wpisy, a wielodniowe programy obejmą każdy odpowiedni dzień.",
    googleImport: "Import Google Calendar",
    manualEvent: "Ręczne wydarzenie",
    addProgram: "Dodaj program",
    eventName: "Nazwa wydarzenia",
    startDate: "Data rozpoczęcia",
    endDate: "Data zakończenia",
    allDay: "Wydarzenie całodniowe",
    startTime: "Początek",
    endTime: "Koniec",
    notes: "Notatka",
    saveEvent: "Zapisz wydarzenie",
    cancelEdit: "Anuluj edycję",
    whatCallYou: "Jak mam się do Ciebie zwracać?",
    welcomeCopy: "Zapisane tylko na tym urządzeniu.",
    yourName: "Twoje imię",
    letsStart: "Zaczynajmy",
    edit: "Edytuj",
    delete: "Usuń",
    close: "Zamknij",
    when: "Kiedy",
    duration: "Czas trwania",
    source: "Źródło",
    noteEmpty: "Brak notatki.",
    habitDeletedAria: "Usuń nawyk",
    statToday: "Dzisiejsze wykonanie",
    statBest: "Najlepsza obecna seria",
    statThirty: "Wynik z ostatnich 30 dni",
    statWeeklyWins: "Tygodniowe sukcesy",
    emptyHabits: "Brak nawyków. Dodaj pierwszy w formularzu.",
    noReason: "Brak notatki",
    dailyHabit: "Codzienny nawyk",
    streak: "Seria {count} dni",
    emptyWeekly: "Tutaj pojawi się tygodniowy przegląd, gdy zaczniesz śledzić nawyki.",
    noMarks: "Brak wpisów",
    friend: "Przyjacielu",
    profileCopy: "Tutaj możesz zmienić sposób, w jaki aplikacja się do Ciebie zwraca. Pozostałe dane zostaną zachowane.",
    saveName: "Zapisz imię",
    exportSuccess: "Eksport danych zakończony powodzeniem.",
    importSuccess: "Kopia została przywrócona.",
    importError: "Nie udało się odczytać pliku. Wybierz poprawną kopię JSON.",
    unnamedHabit: "Nienazwany nawyk",
    eventRequired: "Nazwa wydarzenia i daty są wymagane.",
    eventEndError: "Data zakończenia nie może być wcześniejsza niż data rozpoczęcia.",
    eventTimeError: "Dla wydarzeń jednodniowych godzina zakończenia musi być późniejsza od rozpoczęcia.",
    eventSaved: "Wydarzenie zapisano.",
    eventUpdated: "Wydarzenie zaktualizowano.",
    sampleLoaded: "Załadowano przykładowe nawyki.",
    calendarImportSuccess: "Zaimportowano {count} wydarzeń z kalendarza.",
    calendarImportError: "Nie udało się przetworzyć pliku kalendarza. Wyeksportuj plik `.ics` z Google Calendar i spróbuj ponownie.",
    unnamedEvent: "Nienazwane wydarzenie",
    importedCalendar: "Zaimportowany kalendarz",
    manualEntry: "Dodane ręcznie",
    eventDeleted: "Wydarzenie usunięto.",
    allDayShort: "cały dzień",
    allDayLabel: "Całodniowe",
    multiDayAllDay: "Wielodniowe, całodniowe",
    exampleName: "Na przykład: Piotr",
    exampleHabit: "Poranny spacer",
    exampleReason: "Wyrównuje mój poziom energii",
    exampleEvent: "Na przykład: Trening",
    exampleNotes: "Krótki opis lub lokalizacja",
  },
  de: {
    title: "Gewohnheitstracker",
    puzzle: "Puzzle",
    puzzleNew: "Neues Puzzle",
    puzzleDaily: "Heutiges Puzzle",
    puzzleRotate: "Drehen (R)",
    puzzleSolved: "Gelöst.",
    puzzleHelp: "Wähle ein Teil, drehe es und klicke aufs Brett. Ein Klick auf ein gelegtes Teil nimmt es zurück.",
    language: "Sprache",
    editProfile: "Name ändern",
    light: "Hell",
    dark: "Dunkel",
    overview: "Übersicht",
    calendar: "Kalender",
    addGoal: "Neues Ziel",
    habitName: "Name der Gewohnheit",
    habitReason: "Warum ist das wichtig?",
    frequency: "Rhythmus",
    color: "Farbe",
    daily: "Täglich",
    weekly: "Wöchentlich",
    weeklyTarget: "Wochenziel",
    weeklyTargetAuto: "Wochenziel (automatisch)",
    addHabit: "Gewohnheit hinzufügen",
    backup: "Sicherung",
    backupTitle: "Daten exportieren und importieren",
    backupCopy: "Speichere deine Gewohnheiten in einer Datei oder stelle eine frühere Sicherung wieder her.",
    export: "Daten exportieren",
    import: "Sicherung wiederherstellen",
    weeklyView: "Wochenansicht",
    yourHabits: "Deine Gewohnheiten",
    loadSamples: "Beispiele laden",
    weeklyOverview: "Wochenüberblick",
    monthlyView: "Monatsansicht",
    prev: "Zurück",
    next: "Weiter",
    googleCalendar: "Google Kalender",
    importCalendar: "Kalender importieren",
    importCalendarCopy: "Lade eine aus Google Calendar exportierte `.ics`-Datei hoch. Ereignisse erscheinen als eigene Kalendereinträge, und mehrtägige Programme erstrecken sich über alle betroffenen Tage.",
    googleImport: "Google Kalender importieren",
    manualEvent: "Manuelles Ereignis",
    addProgram: "Programm hinzufügen",
    eventName: "Ereignisname",
    startDate: "Startdatum",
    endDate: "Enddatum",
    allDay: "Ganztägiges Ereignis",
    startTime: "Beginn",
    endTime: "Ende",
    notes: "Notiz",
    saveEvent: "Ereignis speichern",
    cancelEdit: "Bearbeitung abbrechen",
    whatCallYou: "Wie soll ich dich nennen?",
    welcomeCopy: "Wird nur auf diesem Gerät gespeichert.",
    yourName: "Dein Name",
    letsStart: "Los geht's",
    edit: "Bearbeiten",
    delete: "Löschen",
    close: "Schließen",
    when: "Wann",
    duration: "Dauer",
    source: "Quelle",
    noteEmpty: "Keine Notiz.",
    habitDeletedAria: "Gewohnheit löschen",
    statToday: "Heutige Erfüllung",
    statBest: "Beste aktuelle Serie",
    statThirty: "Leistung der letzten 30 Tage",
    statWeeklyWins: "Wochenerfolge",
    emptyHabits: "Noch keine Gewohnheiten. Lege die erste im Formular an.",
    noReason: "Noch keine Notiz",
    dailyHabit: "Tägliche Gewohnheit",
    streak: "{count}-Tage-Serie",
    emptyWeekly: "Hier erscheint dein Wochenüberblick, sobald du Gewohnheiten verfolgst.",
    noMarks: "Keine Einträge",
    friend: "Freund",
    profileCopy: "Hier kannst du jederzeit ändern, wie dich die App anspricht. Deine übrigen Daten bleiben erhalten.",
    saveName: "Name speichern",
    exportSuccess: "Daten erfolgreich exportiert.",
    importSuccess: "Sicherung erfolgreich wiederhergestellt.",
    importError: "Die Datei konnte nicht gelesen werden. Wähle eine gültige JSON-Sicherung.",
    unnamedHabit: "Unbenannte Gewohnheit",
    eventRequired: "Ereignisname und Datum sind erforderlich.",
    eventEndError: "Das Enddatum darf nicht vor dem Startdatum liegen.",
    eventTimeError: "Bei eintägigen Ereignissen muss die Endzeit nach der Startzeit liegen.",
    eventSaved: "Ereignis erfolgreich gespeichert.",
    eventUpdated: "Ereignis erfolgreich aktualisiert.",
    sampleLoaded: "Beispielgewohnheiten geladen.",
    calendarImportSuccess: "{count} Kalendereinträge importiert.",
    calendarImportError: "Die Kalenderdatei konnte nicht verarbeitet werden. Exportiere eine `.ics`-Datei aus Google Calendar und versuche es erneut.",
    unnamedEvent: "Unbenanntes Ereignis",
    importedCalendar: "Importierter Kalender",
    manualEntry: "Manuell erfasst",
    eventDeleted: "Ereignis erfolgreich gelöscht.",
    allDayShort: "ganztägig",
    allDayLabel: "Ganztägig",
    multiDayAllDay: "Mehrtägig, ganztägig",
    exampleName: "Zum Beispiel: Peter",
    exampleHabit: "Morgenspaziergang",
    exampleReason: "Es gleicht mein Energielevel aus",
    exampleEvent: "Zum Beispiel: Training",
    exampleNotes: "Kurze Beschreibung oder Ort",
  }
};
// ---- shape puzzle: fill the board with the pieces; a random tiling guarantees a solution ----
const PUZZLE_W = 5;
const PUZZLE_H = 4;
const puzzle = { pieces: [], selected: null };
let random = Math.random;

// Small seeded generator so "today's puzzle" is the same all day.
function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let n = Math.imul(a ^ (a >>> 15), 1 | a);
    n ^= n + Math.imul(n ^ (n >>> 7), 61 | n);
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
  };
}

function normalizeCells(cells) {
  const minY = Math.min(...cells.map((c) => c[0]));
  const minX = Math.min(...cells.map((c) => c[1]));
  return cells.map(([y, x]) => [y - minY, x - minX]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

function rotateCells(cells) {
  return normalizeCells(cells.map(([y, x]) => [x, -y]));
}

const TETROMINOES = [
  [[0, 0], [0, 1], [0, 2], [0, 3]],
  [[0, 0], [0, 1], [1, 0], [1, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 1]],
  [[0, 1], [0, 2], [1, 0], [1, 1]],
  [[0, 0], [0, 1], [1, 1], [1, 2]],
  [[0, 0], [1, 0], [2, 0], [2, 1]],
  [[0, 1], [1, 1], [2, 1], [2, 0]]
].map(normalizeCells);

function generateTiling() {
  const grid = Array(PUZZLE_W * PUZZLE_H).fill(false);
  const pieces = [];

  function fill() {
    const at = grid.indexOf(false);
    if (at < 0) {
      return true;
    }
    const y0 = Math.floor(at / PUZZLE_W);
    const x0 = at % PUZZLE_W;

    for (const base of [...TETROMINOES].sort(() => random() - 0.5)) {
      let cells = base;
      for (let turn = 0; turn < 4; turn += 1, cells = rotateCells(cells)) {
        // cells[0] is the first cell in reading order, so it lands on the first empty cell
        const placed = cells.map(([y, x]) => [y - cells[0][0] + y0, x - cells[0][1] + x0]);
        if (placed.every(([y, x]) => y >= 0 && y < PUZZLE_H && x >= 0 && x < PUZZLE_W && !grid[y * PUZZLE_W + x])) {
          placed.forEach(([y, x]) => { grid[y * PUZZLE_W + x] = true; });
          pieces.push(cells);
          if (fill()) {
            return true;
          }
          pieces.pop();
          placed.forEach(([y, x]) => { grid[y * PUZZLE_W + x] = false; });
        }
      }
    }
    return false;
  }

  fill();
  return pieces;
}

function newPuzzle(seed) {
  random = seed === undefined ? Math.random : seededRandom(seed);
  puzzle.pieces = generateTiling().map((cells, index) => {
    for (let turn = Math.floor(random() * 4); turn > 0; turn -= 1) {
      cells = rotateCells(cells);
    }
    return { cells, at: null, color: index };
  });
  puzzle.selected = 0;
  renderPuzzle();
}

function newDailyPuzzle() {
  newPuzzle(Number(todayKey().replaceAll("-", "")));
}

function puzzleOccupancy(ignoreIndex = -1) {
  const occupied = new Map();
  puzzle.pieces.forEach((piece, index) => {
    if (piece.at && index !== ignoreIndex) {
      piece.cells.forEach(([y, x]) => occupied.set((y + piece.at.y) * PUZZLE_W + x + piece.at.x, index));
    }
  });
  return occupied;
}

function renderPuzzle() {
  const occupied = puzzleOccupancy();
  const solved = occupied.size === PUZZLE_W * PUZZLE_H;

  puzzleBoard.innerHTML = Array.from({ length: PUZZLE_W * PUZZLE_H }, (_, cell) => {
    const owner = occupied.get(cell);
    return owner === undefined
      ? `<button type="button" class="puzzle-cell" data-cell="${cell}" aria-label="${Math.floor(cell / PUZZLE_W) + 1}/${(cell % PUZZLE_W) + 1}"></button>`
      : `<button type="button" class="puzzle-cell is-filled" data-cell="${cell}" style="--c:var(--pz-${puzzle.pieces[owner].color})" aria-label="${Math.floor(cell / PUZZLE_W) + 1}/${(cell % PUZZLE_W) + 1}"></button>`;
  }).join("");

  puzzleTray.innerHTML = puzzle.pieces.map((piece, index) => {
    if (piece.at || (drag?.active && drag.index === index)) {
      return "";
    }
    const width = Math.max(...piece.cells.map((c) => c[1])) + 1;
    const squares = piece.cells.map(([y, x]) => `<i style="grid-area:${y + 1}/${x + 1}"></i>`).join("");
    return `<button type="button" class="piece${index === puzzle.selected ? " is-selected" : ""}" data-piece="${index}"
      aria-pressed="${index === puzzle.selected}" style="--c:var(--pz-${piece.color});--w:${width}">${squares}</button>`;
  }).join("");

  puzzleStatus.textContent = solved ? t("puzzleSolved") : "";
  puzzleStatus.classList.toggle("is-success", solved);
}

function puzzleFits(piece, y, x, index) {
  const occupied = puzzleOccupancy(index);
  return piece.cells.every(([cy, cx]) => (
    y + cy >= 0 && y + cy < PUZZLE_H && x + cx >= 0 && x + cx < PUZZLE_W && !occupied.has((y + cy) * PUZZLE_W + x + cx)
  ));
}

function placePuzzlePiece(cell) {
  const piece = puzzle.pieces[puzzle.selected];
  if (!piece) {
    return;
  }
  const y = Math.floor(cell / PUZZLE_W) - piece.cells[0][0];
  const x = (cell % PUZZLE_W) - piece.cells[0][1];
  if (!puzzleFits(piece, y, x, puzzle.selected)) {
    return;
  }
  piece.at = { y, x };
  const next = puzzle.pieces.findIndex((entry) => !entry.at);
  puzzle.selected = next < 0 ? null : next;
}

function handlePuzzleClick(event) {
  if (suppressPuzzleClick) {
    return;
  }
  const cell = event.target.closest("[data-cell]");
  const tile = event.target.closest("[data-piece]");

  if (tile) {
    puzzle.selected = Number(tile.dataset.piece);
  } else if (cell) {
    const index = Number(cell.dataset.cell);
    const owner = puzzleOccupancy().get(index);
    if (owner !== undefined) {
      puzzle.pieces[owner].at = null;
      puzzle.selected = owner;
    } else {
      placePuzzlePiece(index);
    }
  }
  renderPuzzle();
}

function rotatePuzzlePiece() {
  const piece = puzzle.pieces[puzzle.selected];
  if (piece && !piece.at) {
    if (drag?.active) {
      drag.grab = rotatePoint(piece.cells, drag.grab);
    }
    piece.cells = rotateCells(piece.cells);
    if (drag?.active) {
      buildPuzzleFloater();
      moveFloater();
    }
    renderPuzzle();
  }
}

// Where a held cell ends up after rotateCells (same rotate + shift-to-origin).
function rotatePoint(cells, [y, x]) {
  return [x - Math.min(...cells.map((c) => c[1])), -y - Math.min(...cells.map((c) => -c[0]))];
}

// ---- drag and drop: press a piece (tray or board), move, release over the board ----
let drag = null;
let suppressPuzzleClick = false;

function startPuzzleDrag(event) {
  const tile = event.target.closest("[data-piece]");
  const cell = event.target.closest(".is-filled[data-cell]");
  if (event.button !== 0 || drag || (!tile && !cell)) {
    return;
  }

  let index, grab;
  if (tile) {
    index = Number(tile.dataset.piece);
    // hold the piece by the square closest to the pointer
    const centers = [...tile.children].map((el) => {
      const box = el.getBoundingClientRect();
      return Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2));
    });
    grab = puzzle.pieces[index].cells[centers.indexOf(Math.min(...centers))];
  } else {
    const at = Number(cell.dataset.cell);
    index = puzzleOccupancy().get(at);
    const { at: origin } = puzzle.pieces[index];
    grab = [Math.floor(at / PUZZLE_W) - origin.y, (at % PUZZLE_W) - origin.x];
  }

  const piece = puzzle.pieces[index];
  drag = { index, grab, x0: event.clientX, y0: event.clientY, x: event.clientX, y: event.clientY, id: event.pointerId,
    active: false, was: { at: piece.at && { ...piece.at }, cells: piece.cells }, floater: null };
  window.addEventListener("pointermove", onPuzzleMove);
  window.addEventListener("pointerup", endPuzzleDrag);
  window.addEventListener("pointercancel", endPuzzleDrag);
}

function puzzleGeometry() {
  const first = puzzleBoard.firstElementChild.getBoundingClientRect();
  return { left: first.left, top: first.top, size: first.width, pitch: first.width + 2 };
}

function buildPuzzleFloater() {
  const piece = puzzle.pieces[drag.index];
  drag.floater?.remove();
  drag.floater = document.createElement("div");
  drag.floater.className = "puzzle-floater";
  drag.floater.style.cssText = `--s:${puzzleGeometry().size}px;--w:${Math.max(...piece.cells.map((c) => c[1])) + 1};--c:var(--pz-${piece.color})`;
  drag.floater.innerHTML = piece.cells.map(([y, x]) => `<i style="grid-area:${y + 1}/${x + 1}"></i>`).join("");
  document.body.appendChild(drag.floater);
}

function moveFloater() {
  const { pitch } = puzzleGeometry();
  drag.floater.style.transform = `translate(${drag.x - drag.grab[1] * pitch - pitch / 2 + 1}px, ${drag.y - drag.grab[0] * pitch - pitch / 2 + 1}px)`;
}

function onPuzzleMove(event) {
  if (!drag || event.pointerId !== drag.id) {
    return;
  }
  drag.x = event.clientX;
  drag.y = event.clientY;
  if (!drag.active) {
    if (Math.hypot(drag.x - drag.x0, drag.y - drag.y0) < 6) {
      return;
    }
    drag.active = true;
    const piece = puzzle.pieces[drag.index];
    piece.at = null; // lift it off the board
    puzzle.selected = drag.index;
    buildPuzzleFloater();
    renderPuzzle();
  }
  moveFloater();
}

function endPuzzleDrag(event) {
  if (!drag || event.pointerId !== drag.id) {
    return;
  }
  window.removeEventListener("pointermove", onPuzzleMove);
  window.removeEventListener("pointerup", endPuzzleDrag);
  window.removeEventListener("pointercancel", endPuzzleDrag);
  const current = drag;
  drag = null;
  if (!current.active) {
    return; // a plain click: handlePuzzleClick deals with it
  }

  current.floater.remove();
  suppressPuzzleClick = true;
  window.setTimeout(() => { suppressPuzzleClick = false; }, 0);

  const piece = puzzle.pieces[current.index];
  const { left, top, pitch } = puzzleGeometry();
  const col = Math.floor((current.x - left) / pitch);
  const row = Math.floor((current.y - top) / pitch);
  const overBoard = col >= 0 && col < PUZZLE_W && row >= 0 && row < PUZZLE_H;
  const y = row - current.grab[0];
  const x = col - current.grab[1];

  if (event.type !== "pointercancel" && overBoard && puzzleFits(piece, y, x, current.index)) {
    piece.at = { y, x };
  } else if (event.type === "pointercancel" || overBoard) {
    // does not fit: a piece that came from the board goes back where it was
    piece.at = current.was.at;
    if (current.was.at) {
      piece.cells = current.was.cells;
    }
  } // else dropped off the board: it stays in the tray
  puzzle.selected = puzzle.pieces.findIndex((entry) => !entry.at);
  renderPuzzle();
}

const sampleHabits = [
  {
    id: crypto.randomUUID(),
    name: "Reggeli nyújtás",
    reason: "Jobban indul tőle a nap",
    frequency: "daily",
    target: 7,
    color: "#f97316",
    completions: [dateOffset(0), dateOffset(-1), dateOffset(-2), dateOffset(-4)],
    createdAt: new Date().toISOString()
  },
  {
    id: crypto.randomUUID(),
    name: "Mélymunka blokk",
    reason: "Védjen napi egy fókuszált órát",
    frequency: "weekly",
    target: 4,
    color: "#0f766e",
    completions: [dateOffset(0), dateOffset(-1), dateOffset(-3), dateOffset(-5)],
    createdAt: new Date().toISOString()
  }
];

const state = {
  habits: loadHabits(),
  calendarEvents: loadCalendarEvents(),
  theme: loadTheme(),
  language: loadLanguage(),
  scheme: loadScheme(),
  activeView: "overview",
  calendarDate: startOfMonth(new Date()),
  isEditingProfile: false,
  editingCalendarEventId: ""
};

const habitForm = document.getElementById("habitForm");
const habitsList = document.getElementById("habitsList");
const statsGrid = document.getElementById("statsGrid");
const weeklyOverview = document.getElementById("weeklyOverview");
const todayLabel = document.getElementById("todayLabel");
const focusSummary = document.getElementById("focusSummary");
const weekRange = document.getElementById("weekRange");
const resetSamplesButton = document.getElementById("resetSamplesButton");
const habitFrequencyInput = document.getElementById("habitFrequency");
const habitTargetInput = document.getElementById("habitTarget");
const habitColorInput = document.getElementById("habitColor");
const targetLabel = document.getElementById("targetLabel");
const lightModeButton = document.getElementById("lightModeButton");
const darkModeButton = document.getElementById("darkModeButton");
const welcomeModal = document.getElementById("welcomeModal");
const welcomeForm = document.getElementById("welcomeForm");
const welcomeNameInput = document.getElementById("welcomeName");
const welcomeCopy = document.getElementById("welcomeCopy");
const welcomeSubmitButton = document.getElementById("welcomeSubmitButton");
const editProfileButton = document.getElementById("editProfileButton");
const exportDataButton = document.getElementById("exportDataButton");
const importDataButton = document.getElementById("importDataButton");
const importFileInput = document.getElementById("importFileInput");
const backupStatus = document.getElementById("backupStatus");
const importCalendarButton = document.getElementById("importCalendarButton");
const calendarFileInput = document.getElementById("calendarFileInput");
const calendarStatus = document.getElementById("calendarStatus");
const calendarEventForm = document.getElementById("calendarEventForm");
const calendarEventStartDateInput = document.getElementById("calendarEventStartDate");
const calendarEventEndDateInput = document.getElementById("calendarEventEndDate");
const calendarEventAllDayInput = document.getElementById("calendarEventAllDay");
const calendarEventStartTimeInput = document.getElementById("calendarEventStartTime");
const calendarEventEndTimeInput = document.getElementById("calendarEventEndTime");
const calendarEventColorInput = document.getElementById("calendarEventColor");
const calendarEventNameInput = document.getElementById("calendarEventName");
const calendarEventNotesInput = document.getElementById("calendarEventNotes");
const calendarEventSubmitButton = document.getElementById("calendarEventSubmitButton");
const cancelCalendarEditButton = document.getElementById("cancelCalendarEditButton");
const calendarTimeRow = document.getElementById("calendarTimeRow");
const prevMonthButton = document.getElementById("prevMonthButton");
const nextMonthButton = document.getElementById("nextMonthButton");
const calendarMonthLabel = document.getElementById("calendarMonthLabel");
const calendarWeekdays = document.getElementById("calendarWeekdays");
const calendarGrid = document.getElementById("calendarGrid");
const tabBar = document.querySelector(".tab-bar");
const schemeSwitch = document.querySelector(".scheme-switch");
const puzzleBoard = document.getElementById("puzzleBoard");
const puzzleTray = document.getElementById("puzzleTray");
const puzzleStatus = document.getElementById("puzzleStatus");
const puzzleView = document.getElementById("puzzleView");
const themeSwitch = document.querySelector(".theme-switch");
const languageSelect = document.getElementById("languageSelect");
const calendarEventModal = document.getElementById("calendarEventModal");
const closeCalendarEventModalButton = document.getElementById("closeCalendarEventModalButton");
const editCalendarEventButton = document.getElementById("editCalendarEventButton");
const deleteCalendarEventButton = document.getElementById("deleteCalendarEventButton");
const calendarEventModalTitle = document.getElementById("calendarEventModalTitle");
const calendarEventModalWhen = document.getElementById("calendarEventModalWhen");
const calendarEventModalDuration = document.getElementById("calendarEventModalDuration");
const calendarEventModalSource = document.getElementById("calendarEventModalSource");
const calendarEventModalNotes = document.getElementById("calendarEventModalNotes");

initialize();

function initialize() {
  languageSelect.value = state.language;
  applyLanguage();

  applyTheme(state.theme);
  applyScheme(state.scheme);
  schemeSwitch.addEventListener("click", (event) => {
    const swatch = event.target.closest("[data-scheme]");
    if (swatch) {
      setScheme(swatch.dataset.scheme);
    }
  });
  puzzleView.addEventListener("click", handlePuzzleClick);
  puzzleView.addEventListener("pointerdown", startPuzzleDrag);
  document.getElementById("puzzleRotate").addEventListener("click", rotatePuzzlePiece);
  document.getElementById("puzzleNew").addEventListener("click", () => newPuzzle());
  document.getElementById("puzzleDaily").addEventListener("click", newDailyPuzzle);
  document.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() === "r" && state.activeView === "puzzle" && !event.target.closest("input, select, textarea")) {
      rotatePuzzlePiece();
    }
  });
  newDailyPuzzle();
  syncTargetInput();
  syncCalendarEventTimeInputs();
  seedCalendarEventForm();
  updateGreeting();

  habitForm.addEventListener("submit", handleCreateHabit);
  habitsList.addEventListener("click", handleLedgerClick);
  habitFrequencyInput.addEventListener("change", syncTargetInput);
  lightModeButton.addEventListener("click", () => setTheme("light"));
  darkModeButton.addEventListener("click", () => setTheme("dark"));
  languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
  welcomeForm.addEventListener("submit", handleWelcomeSubmit);
  editProfileButton.addEventListener("click", openProfileEditor);
  exportDataButton.addEventListener("click", exportAppData);
  importDataButton.addEventListener("click", () => importFileInput.click());
  importFileInput.addEventListener("change", handleImportData);
  importCalendarButton.addEventListener("click", () => calendarFileInput.click());
  calendarFileInput.addEventListener("change", handleCalendarImport);
  calendarEventForm.addEventListener("submit", handleCreateCalendarEvent);
  calendarEventAllDayInput.addEventListener("change", syncCalendarEventTimeInputs);
  calendarEventStartDateInput.addEventListener("change", syncCalendarEventEndDate);
  tabBar.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-view]");
    if (tab) {
      setActiveView(tab.dataset.view);
    }
  });
  prevMonthButton.addEventListener("click", () => shiftCalendarMonth(-1));
  nextMonthButton.addEventListener("click", () => shiftCalendarMonth(1));
  closeCalendarEventModalButton.addEventListener("click", closeCalendarEventModal);
  editCalendarEventButton.addEventListener("click", handleEditCalendarEvent);
  deleteCalendarEventButton.addEventListener("click", handleDeleteCalendarEvent);
  cancelCalendarEditButton.addEventListener("click", resetCalendarEventForm);
  calendarEventModal.addEventListener("click", (event) => {
    if (event.target === calendarEventModal) {
      closeCalendarEventModal();
    }
  });
  resetSamplesButton.addEventListener("click", () => {
    state.habits = structuredClone(sampleHabits);
    persistHabits();
    setBackupStatus(t("sampleLoaded"), "success");
    render();
  });

  if (!loadUserName()) {
    openWelcomeModal();
  }

  render();
}

function handleCreateHabit(event) {
  event.preventDefault();

  const formData = new FormData(habitForm);
  const frequency = String(formData.get("habitFrequency"));
  const habit = {
    id: crypto.randomUUID(),
    name: String(formData.get("habitName")).trim(),
    reason: String(formData.get("habitReason")).trim(),
    frequency,
    target: frequency === "daily" ? 7 : Number(formData.get("habitTarget")) || 1,
    color: String(formData.get("habitColor")) || "#f97316",
    completions: [],
    createdAt: new Date().toISOString()
  };

  state.habits.unshift(habit);
  habitForm.reset();
  habitColorInput.value = "#f97316";
  syncTargetInput();
  persistHabits();
  render();
}

function render() {
  updateGreeting();
  renderTabs();
  renderStats();
  renderHabits();
  renderWeeklyOverview();
  renderCalendar();
  renderPuzzle();
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
  ));
}

function getShortWeekdayNames() {
  const monday = startOfWeek(new Date());
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return new Intl.DateTimeFormat(locale(), { weekday: "short" }).format(date);
  });
}

function renderStats() {
  const totalHabits = state.habits.length;
  const completedToday = state.habits.filter((habit) => isCompleteOnDate(habit, todayKey())).length;
  const bestStreak = state.habits.reduce((max, habit) => Math.max(max, getStreak(habit)), 0);
  const consistency = totalHabits === 0
    ? 0
    : Math.round(state.habits.reduce((sum, habit) => sum + getThirtyDayRate(habit), 0) / totalHabits);

  const weekDates = getCurrentWeekDates();
  focusSummary.textContent = `${completedToday}/${totalHabits}`;
  weekRange.textContent = `${formatShortDate(weekDates[0])} – ${formatShortDate(weekDates[6])}`;

  const cards = [
    [t("statToday"), `${completedToday}/${totalHabits}`],
    [t("statBest"), formatStreakValue(bestStreak)],
    [t("statThirty"), `${consistency}%`],
    [t("statWeeklyWins"), `${countWeeklyWins()}/${totalHabits}`]
  ];

  statsGrid.innerHTML = cards.map(([label, value]) => `
    <div class="stat">
      <dt class="stat-label">${label}</dt>
      <dd class="stat-value">${value}</dd>
    </div>
  `).join("");
}

function renderHabits() {
  if (!state.habits.length) {
    habitsList.innerHTML = `<div class="empty-state">${t("emptyHabits")}</div>`;
    return;
  }

  const today = todayKey();
  const weekDates = getCurrentWeekDates();
  const shortNames = getShortWeekdayNames();

  const head = `
    <div class="ledger-row ledger-head" aria-hidden="true">
      <div class="cells">
        ${weekDates.map((date, index) => `
          <span class="head-day ${date === today ? "is-today" : ""}">${esc(shortNames[index])}<b>${date.slice(8)}</b></span>
        `).join("")}
      </div>
    </div>
  `;

  const rows = state.habits.map((habit) => {
    const doneToday = isCompleteOnDate(habit, today);
    const meta = [
      habit.frequency === "daily" ? t("dailyHabit") : formatWeeklyFrequency(habit.target),
      habit.reason
    ].filter(Boolean).map(esc).join(" · ");

    const cells = weekDates.map((date, index) => {
      const done = isCompleteOnDate(habit, date);
      const future = date > today;
      return `<button type="button" class="day-cell${done ? " is-complete" : ""}${date === today ? " is-today" : ""}"
        data-habit="${esc(habit.id)}" data-date="${date}" aria-pressed="${done}"
        aria-label="${esc(habit.name)} – ${esc(shortNames[index])} ${formatShortDate(date)}"
        ${future ? "disabled" : ""}>${done ? "✓" : ""}</button>`;
    }).join("");

    return `
      <div class="ledger-row${doneToday ? " is-done-today" : ""}" style="--habit-color:${esc(habit.color)}">
        <div class="cell-name">
          <span class="swatch"></span>
          <div>
            <strong class="habit-title">${esc(habit.name)}</strong>
            <span class="habit-sub">${meta}</span>
          </div>
        </div>
        <div class="cells">${cells}</div>
        <div class="cell-total">
          <span class="frac" title="${t("weeklyView")}">${getWeeklyCompletions(habit)}/${getWeeklyTarget(habit)}</span>
          <span class="streak" title="${t("streak", { count: getStreak(habit) })}">${formatStreakValue(getStreak(habit))}</span>
          <button type="button" class="delete-button" data-delete="${esc(habit.id)}" aria-label="${t("habitDeletedAria")}" title="${t("delete")}">×</button>
        </div>
      </div>
    `;
  }).join("");

  habitsList.innerHTML = head + rows;
}

function handleLedgerClick(event) {
  const cell = event.target.closest("[data-habit]");
  if (cell) {
    toggleCompletion(cell.dataset.habit, cell.dataset.date);
    // render() rebuilt the cells; put keyboard focus back on the one just toggled
    const fresh = habitsList.querySelector(`[data-habit="${CSS.escape(cell.dataset.habit)}"][data-date="${cell.dataset.date}"]`);
    fresh?.focus();
    fresh?.classList.toggle("pop", fresh.classList.contains("is-complete"));
    return;
  }

  const del = event.target.closest("[data-delete]");
  if (del) {
    state.habits = state.habits.filter((entry) => entry.id !== del.dataset.delete);
    persistHabits();
    render();
  }
}

function renderWeeklyOverview() {
  if (!state.habits.length) {
    weeklyOverview.innerHTML = `<div class="empty-state">${t("emptyWeekly")}</div>`;
    return;
  }

  weeklyOverview.innerHTML = state.habits.map((habit) => {
    const completed = getWeeklyCompletions(habit);
    const target = getWeeklyTarget(habit);
    const percent = Math.min(100, Math.round((completed / target) * 100));
    return `
      <div class="weekly-row">
        <span class="weekly-title">${esc(habit.name)}</span>
        <span class="weekly-progress">${completed}/${target}</span>
        <div class="meter" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><div style="width:${percent}%"></div></div>
      </div>
    `;
  }).join("");
}

function toggleCompletion(habitId, date) {
  const habit = state.habits.find((entry) => entry.id === habitId);
  if (!habit) {
    return;
  }

  if (habit.completions.includes(date)) {
    habit.completions = habit.completions.filter((entry) => entry !== date);
  } else {
    habit.completions = [...habit.completions, date].sort();
  }

  persistHabits();
  render();
}

function countWeeklyWins() {
  return state.habits.filter((habit) => getWeeklyCompletions(habit) >= getWeeklyTarget(habit)).length;
}

function getWeeklyCompletions(habit) {
  const weekDates = new Set(getCurrentWeekDates());
  return habit.completions.filter((date) => weekDates.has(date)).length;
}

function getWeeklyTarget(habit) {
  return habit.frequency === "daily" ? 7 : habit.target;
}

function getStreak(habit) {
  const completions = new Set(habit.completions);
  let streak = 0;

  for (let index = 0; index < 365; index += 1) {
    const key = dateOffset(-index);
    if (completions.has(key)) {
      streak += 1;
      continue;
    }

    if (index === 0) {
      continue;
    }

    break;
  }

  return streak;
}

function getThirtyDayRate(habit) {
  const completions = new Set(habit.completions);
  let total = 0;

  for (let index = 0; index < 30; index += 1) {
    if (completions.has(dateOffset(-index))) {
      total += 1;
    }
  }

  return Math.round((total / 30) * 100);
}

function getCurrentWeekDates() {
  const monday = startOfWeek(new Date());
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return toDateKey(date);
  });
}

function renderTabs() {
  tabBar.dataset.active = state.activeView;
  tabBar.querySelectorAll("[data-view]").forEach((tab) => {
    const active = tab.dataset.view === state.activeView;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    document.getElementById(`${tab.dataset.view}View`).classList.toggle("is-active", active);
  });
}

function setActiveView(view) {
  state.activeView = view;
  render();
}

async function shiftCalendarMonth(offset) {
  const next = new Date(state.calendarDate);
  next.setMonth(next.getMonth() + offset);
  state.calendarDate = startOfMonth(next);
  renderCalendar();
}

function renderCalendar() {
  calendarMonthLabel.textContent = new Intl.DateTimeFormat(locale(), {
    year: "numeric",
    month: "long"
  }).format(state.calendarDate);

  calendarWeekdays.innerHTML = getWeekdayNames().map((day) => `
    <div class="calendar-weekday">${day}</div>
  `).join("");

  const dates = getCalendarGridDates(state.calendarDate);
  const completionsByDate = buildCompletionMap();
  const calendarEventsByDate = buildCalendarEventMap();

  calendarGrid.innerHTML = dates.map((date) => {
    const key = toDateKey(date);
    const isCurrentMonth = date.getMonth() === state.calendarDate.getMonth();
    const isToday = key === todayKey();
    const items = [
      ...(calendarEventsByDate.get(key) || []),
      ...(completionsByDate.get(key) || [])
    ];

    const pills = items.length
      ? items.map((item) => `
          <button
            class="calendar-pill ${item.kind === "habit" ? "is-habit" : ""} ${item.kind === "event" ? "is-clickable" : ""}"
            type="button"
            style="--c:${esc(item.color)}"
            ${item.kind === "event" ? `data-event-id="${esc(item.id)}"` : "disabled"}
          >${esc(item.name)}</button>
        `).join("")
      : "";

    return `
      <article class="calendar-day ${isCurrentMonth ? "" : "is-other-month"} ${isToday ? "is-today" : ""}">
        <div class="calendar-day-number">${date.getDate()}</div>
        <div class="calendar-day-list">${pills}</div>
      </article>
    `;
  }).join("");

  calendarGrid.querySelectorAll("[data-event-id]").forEach((button) => {
    button.addEventListener("click", () => openCalendarEventModal(button.dataset.eventId));
  });
}

function getCalendarGridDates(baseDate) {
  const firstDay = startOfMonth(baseDate);
  const start = startOfWeek(firstDay);
  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function buildCompletionMap() {
  const map = new Map();

  state.habits.forEach((habit) => {
    habit.completions.forEach((date) => {
      const entry = map.get(date) || [];
      entry.push({ name: habit.name, color: habit.color, kind: "habit" });
      map.set(date, entry);
    });
  });

  return map;
}

function buildCalendarEventMap() {
  const map = new Map();

  state.calendarEvents.forEach((event) => {
    const dates = getDatesBetween(event.startDate, event.endDate);
    dates.forEach((date) => {
      const entry = map.get(date) || [];
      entry.push({ id: event.id, name: event.name, color: event.color, kind: "event" });
      map.set(date, entry);
    });
  });

  return map;
}

function isCompleteOnDate(habit, date) {
  return habit.completions.includes(date);
}

function todayKey() {
  return toDateKey(new Date());
}

function dateOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return toDateKey(date);
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function startOfWeek(date) {
  const copy = new Date(date);
  const day = copy.getDay();
  const diff = (day + 6) % 7;
  copy.setHours(0, 0, 0, 0);
  copy.setDate(copy.getDate() - diff);
  return copy;
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat(locale(), {
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(`${date}T00:00:00`));
}

function formatWeeklyFrequency(target) {
  const labels = {
    hu: `${target} alkalom hetente`,
    en: `${target} times per week`,
    pl: `${target} razy w tygodniu`,
    de: `${target} Mal pro Woche`
  };
  return labels[state.language] || labels.hu;
}

function formatStreakValue(count) {
  const labels = {
    hu: `${count} nap`,
    en: `${count} days`,
    pl: `${count} dni`,
    de: `${count} Tage`
  };
  return labels[state.language] || labels.hu;
}

function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return structuredClone(sampleHabits);
    }

    const parsed = JSON.parse(raw);
    // Only colors are checked here: sanitizeHabits calls t(), which needs `state`, not built yet.
    return Array.isArray(parsed)
      ? parsed.map((habit) => ({ ...habit, color: safeColor(habit?.color, "#f97316") }))
      : structuredClone(sampleHabits);
  } catch {
    return structuredClone(sampleHabits);
  }
}

function loadCalendarEvents() {
  try {
    const raw = localStorage.getItem(CALENDAR_EVENTS_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? sanitizeCalendarEvents(parsed) : [];
  } catch {
    return [];
  }
}

function persistHabits() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.habits));
}

function persistCalendarEvents() {
  localStorage.setItem(CALENDAR_EVENTS_KEY, JSON.stringify(state.calendarEvents));
}

function loadTheme() {
  const storedTheme = localStorage.getItem(THEME_KEY);
  return storedTheme === "dark" ? "dark" : "light";
}

function loadUserName() {
  return localStorage.getItem(USERNAME_KEY)?.trim() || "";
}

function loadScheme() {
  const stored = localStorage.getItem(SCHEME_KEY);
  return SCHEMES.includes(stored) ? stored : "blue";
}

function setScheme(scheme) {
  state.scheme = scheme;
  localStorage.setItem(SCHEME_KEY, scheme);
  applyScheme(scheme);
}

function applyScheme(scheme) {
  document.body.dataset.scheme = scheme;
  schemeSwitch.querySelectorAll("[data-scheme]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.scheme === scheme));
  });
}

function loadLanguage() {
  const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
  return ["hu", "en", "pl", "de"].includes(storedLanguage) ? storedLanguage : "hu";
}

function setTheme(theme) {
  state.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  applyTheme(theme);
}

function setLanguage(language) {
  state.language = ["hu", "en", "pl", "de"].includes(language) ? language : "hu";
  localStorage.setItem(LANGUAGE_KEY, state.language);
  applyLanguage();
  render();
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  themeSwitch.dataset.active = theme;
  lightModeButton.classList.toggle("is-active", theme === "light");
  darkModeButton.classList.toggle("is-active", theme === "dark");
}

function t(key, variables = {}) {
  const dictionary = TRANSLATIONS[state.language] || TRANSLATIONS.hu;
  const fallback = TRANSLATIONS.hu[key] || key;
  const template = dictionary[key] || fallback;
  return Object.entries(variables).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template
  );
}

function locale() {
  return LOCALES[state.language] || LOCALES.hu;
}

function applyLanguage() {
  document.documentElement.lang = state.language;
  document.title = t("title");
  todayLabel.textContent = formatHeroDate(new Date());

  editProfileButton.title = t("editProfile");
  editProfileButton.setAttribute("aria-label", t("editProfile"));
  setText("lightModeButton", t("light"));
  setText("darkModeButton", t("dark"));
  setText("overviewTabButton", t("overview"));
  setText("calendarTabButton", t("calendar"));
  setText("puzzleTabButton", t("puzzle"));
  setText("puzzleRotate", t("puzzleRotate"));
  setText("puzzleNew", t("puzzleNew"));
  setText("puzzleDaily", t("puzzleDaily"));
  setText("puzzleHelp", t("puzzleHelp"));
  setText("addPanelTitle", t("addGoal"));
  setText("habitNameLabel", t("habitName"));
  setText("habitReasonLabel", t("habitReason"));
  setText("habitFrequencyLabel", t("frequency"));
  setText("habitColorLabel", t("color"));
  setText("habitSubmitButton", t("addHabit"));
  setText("backupTitle", t("backupTitle"));
  setText("backupCopy", t("backupCopy"));
  setText("exportDataButton", t("export"));
  setText("importDataButton", t("import"));
  setText("habitsPanelTitle", t("weeklyView"));
  setText("resetSamplesButton", t("loadSamples"));
  setText("insightsTitle", t("weeklyOverview"));
  setText("calendarTitle", t("monthlyView"));
  setText("prevMonthButton", t("prev"));
  setText("nextMonthButton", t("next"));
  setText("calendarImportTitle", t("importCalendar"));
  setText("calendarImportCopy", t("importCalendarCopy"));
  setText("importCalendarButton", t("googleImport"));
  setText("manualEventTitle", t("addProgram"));
  setText("calendarEventNameLabel", t("eventName"));
  setText("calendarEventStartDateLabel", t("startDate"));
  setText("calendarEventEndDateLabel", t("endDate"));
  setText("calendarEventColorLabel", t("color"));
  setText("calendarEventAllDayLabel", t("allDay"));
  setText("calendarEventStartTimeLabel", t("startTime"));
  setText("calendarEventEndTimeLabel", t("endTime"));
  setText("calendarEventNotesLabel", t("notes"));
  setText("calendarEventSubmitButton", state.editingCalendarEventId ? t("edit") : t("saveEvent"));
  setText("cancelCalendarEditButton", t("cancelEdit"));
  setText("welcomeTitle", t("whatCallYou"));
  setText("welcomeCopy", state.isEditingProfile ? t("profileCopy") : t("welcomeCopy"));
  setText("welcomeNameLabel", t("yourName"));
  setText("welcomeSubmitButton", state.isEditingProfile ? t("saveName") : t("letsStart"));
  setText("editCalendarEventButton", t("edit"));
  setText("deleteCalendarEventButton", t("delete"));
  setText("closeCalendarEventModalButton", t("close"));
  setText("eventModalWhenLabel", t("when"));
  setText("eventModalDurationLabel", t("duration"));
  setText("eventModalSourceLabel", t("source"));
  setText("eventModalNotesLabel", t("notes"));

  setPlaceholder("welcomeName", t("exampleName"));
  setPlaceholder("habitName", t("exampleHabit"));
  setPlaceholder("habitReason", t("exampleReason"));
  setPlaceholder("calendarEventName", t("exampleEvent"));
  setPlaceholder("calendarEventNotes", t("exampleNotes"));

  habitFrequencyInput.options[0].textContent = t("daily");
  habitFrequencyInput.options[1].textContent = t("weekly");
  syncTargetInput();
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function setPlaceholder(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.placeholder = value;
  }
}

function formatHeroDate(date) {
  const localeValue = locale();
  const monthDay = new Intl.DateTimeFormat(localeValue, {
    month: "long",
    day: "numeric"
  }).format(date);
  const weekday = new Intl.DateTimeFormat(localeValue, {
    weekday: "long"
  }).format(date);

  const titleCase = (value) =>
    value ? value.charAt(0).toUpperCase() + value.slice(1) : value;

  return `${titleCase(weekday)}, ${monthDay}`;
}

function syncTargetInput() {
  const isDaily = habitFrequencyInput.value === "daily";
  habitTargetInput.value = isDaily ? "7" : "4";
  habitTargetInput.disabled = isDaily;
  targetLabel.firstChild.textContent = isDaily ? t("weeklyTargetAuto") : t("weeklyTarget");
}

function formatUserName(value) {
  if (!value) {
    return t("friend");
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

function updateGreeting() {
  editProfileButton.textContent = formatUserName(loadUserName());
}

function openWelcomeModal() {
  state.isEditingProfile = false;
  setText("welcomeCopy", t("welcomeCopy"));
  setText("welcomeSubmitButton", t("letsStart"));
  welcomeNameInput.value = "";
  welcomeNameInput.placeholder = t("exampleName");
  welcomeModal.classList.add("is-open");
  welcomeModal.setAttribute("aria-hidden", "false");
  welcomeNameInput.focus();
}

function getWeekdayNames() {
  const monday = startOfWeek(new Date());
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return new Intl.DateTimeFormat(locale(), { weekday: "long" }).format(date).toUpperCase();
  });
}

function closeWelcomeModal() {
  welcomeModal.classList.remove("is-open");
  welcomeModal.setAttribute("aria-hidden", "true");
}

function openProfileEditor() {
  state.isEditingProfile = true;
  setText("welcomeCopy", t("profileCopy"));
  setText("welcomeSubmitButton", t("saveName"));
  welcomeNameInput.value = loadUserName();
  welcomeNameInput.placeholder = t("exampleName");
  welcomeModal.classList.add("is-open");
  welcomeModal.setAttribute("aria-hidden", "false");
  welcomeNameInput.focus();
  welcomeNameInput.select();
}

function handleWelcomeSubmit(event) {
  event.preventDefault();
  const name = String(new FormData(welcomeForm).get("welcomeName")).trim();

  if (!name) {
    welcomeNameInput.focus();
    return;
  }

  localStorage.setItem(USERNAME_KEY, name);
  updateGreeting();
  state.isEditingProfile = false;
  closeWelcomeModal();
}

function exportAppData() {
  const payload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    userName: loadUserName(),
    theme: state.theme,
    habits: state.habits,
    calendarEvents: state.calendarEvents
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const stamp = todayKey();

  link.href = url;
  link.download = `habit-tracker-backup-${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  setBackupStatus(t("exportSuccess"), "success");
}

async function handleImportData(event) {
  const [file] = event.target.files || [];
  if (!file) {
    return;
  }

  try {
    const raw = await file.text();
    const parsed = JSON.parse(raw);

    if (!parsed || !Array.isArray(parsed.habits)) {
      throw new Error("invalid_backup");
    }

    state.habits = sanitizeHabits(parsed.habits);
    state.calendarEvents = Array.isArray(parsed.calendarEvents) ? sanitizeCalendarEvents(parsed.calendarEvents) : [];
    persistHabits();
    persistCalendarEvents();

    if (typeof parsed.userName === "string" && parsed.userName.trim()) {
      localStorage.setItem(USERNAME_KEY, parsed.userName.trim());
      updateGreeting();
    }

    if (parsed.theme === "light" || parsed.theme === "dark") {
      setTheme(parsed.theme);
    }

    setBackupStatus(t("importSuccess"), "success");
    render();
  } catch {
    setBackupStatus(t("importError"), "error");
  } finally {
    importFileInput.value = "";
  }
}

// Colors end up in style attributes, so only plain #rrggbb is accepted.
function safeColor(value, fallback) {
  return /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

function sanitizeHabits(habits) {
  return habits
    .filter((habit) => habit && typeof habit.name === "string")
    .map((habit) => ({
      id: typeof habit.id === "string" && habit.id ? habit.id : crypto.randomUUID(),
      name: habit.name.trim() || t("unnamedHabit"),
      reason: typeof habit.reason === "string" ? habit.reason.trim() : "",
      frequency: habit.frequency === "weekly" ? "weekly" : "daily",
      target: clampTarget(habit.frequency === "weekly" ? Number(habit.target) || 1 : 7),
      color: safeColor(habit.color, "#f97316"),
      completions: Array.isArray(habit.completions)
        ? habit.completions.filter((entry) => typeof entry === "string")
        : [],
      createdAt: typeof habit.createdAt === "string" ? habit.createdAt : new Date().toISOString()
    }));
}

function clampTarget(value) {
  return Math.min(7, Math.max(1, value));
}

function setBackupStatus(message, type = "") {
  setStatusMessage(backupStatus, message, type);
}

function seedCalendarEventForm() {
  const today = todayKey();
  calendarEventStartDateInput.value = today;
  calendarEventEndDateInput.value = today;
  calendarEventColorInput.value = "#2563eb";
  calendarEventStartTimeInput.value = "09:00";
  calendarEventEndTimeInput.value = "10:00";
}

function syncCalendarEventEndDate() {
  if (!calendarEventEndDateInput.value || calendarEventEndDateInput.value < calendarEventStartDateInput.value) {
    calendarEventEndDateInput.value = calendarEventStartDateInput.value;
  }
}

function syncCalendarEventTimeInputs() {
  const isAllDay = calendarEventAllDayInput.checked;
  calendarTimeRow.hidden = isAllDay;
  calendarEventStartTimeInput.disabled = isAllDay;
  calendarEventEndTimeInput.disabled = isAllDay;
}

function handleCreateCalendarEvent(event) {
  event.preventDefault();
  const isEditing = Boolean(state.editingCalendarEventId);
  const originalEvent = isEditing
    ? state.calendarEvents.find((entry) => entry.id === state.editingCalendarEventId)
    : null;

  const formData = new FormData(calendarEventForm);
  const name = String(formData.get("calendarEventName")).trim();
  const startDate = String(formData.get("calendarEventStartDate"));
  const endDate = String(formData.get("calendarEventEndDate"));
  const allDay = Boolean(formData.get("calendarEventAllDay"));
  const startTime = allDay ? "" : String(formData.get("calendarEventStartTime"));
  const endTime = allDay ? "" : String(formData.get("calendarEventEndTime"));

  if (!name || !startDate || !endDate) {
    setStatusMessage(calendarStatus, t("eventRequired"), "error");
    return;
  }

  if (endDate < startDate) {
    setStatusMessage(calendarStatus, t("eventEndError"), "error");
    return;
  }

  if (!allDay && startTime && endTime && endTime <= startTime && startDate === endDate) {
    setStatusMessage(calendarStatus, t("eventTimeError"), "error");
    return;
  }

  const calendarEvent = {
    id: state.editingCalendarEventId || crypto.randomUUID(),
    name,
    startDate,
    endDate,
    allDay,
    startTime,
    endTime,
    notes: String(formData.get("calendarEventNotes")).trim(),
    color: String(formData.get("calendarEventColor")) || randomCalendarColor(name),
    source: originalEvent?.source || "manual"
  };

  if (isEditing) {
    state.calendarEvents = state.calendarEvents.map((entry) =>
      entry.id === state.editingCalendarEventId ? calendarEvent : entry
    );
  } else {
    state.calendarEvents.push(calendarEvent);
  }

  persistCalendarEvents();
  resetCalendarEventForm();
  renderCalendar();
  setStatusMessage(
    calendarStatus,
    isEditing ? t("eventUpdated") : t("eventSaved"),
    "success"
  );
}

function resetCalendarEventForm() {
  state.editingCalendarEventId = "";
  calendarEventForm.reset();
  calendarEventAllDayInput.checked = true;
  seedCalendarEventForm();
  syncCalendarEventTimeInputs();
  calendarEventSubmitButton.textContent = t("saveEvent");
  cancelCalendarEditButton.hidden = true;
}

async function handleCalendarImport(event) {
  const [file] = event.target.files || [];
  if (!file) {
    return;
  }

  try {
    const raw = await file.text();
    const importedEvents = parseIcsToCalendarEvents(raw);

    if (!importedEvents.length) {
      throw new Error("no_events");
    }

    mergeImportedCalendarEvents(importedEvents);
    persistCalendarEvents();
    render();
    setStatusMessage(
      calendarStatus,
      t("calendarImportSuccess", { count: importedEvents.length }),
      "success"
    );
  } catch {
    setStatusMessage(
      calendarStatus,
      t("calendarImportError"),
      "error"
    );
  } finally {
    calendarFileInput.value = "";
  }
}

function parseIcsToCalendarEvents(raw) {
  const normalized = unfoldIcsLines(raw);
  const events = normalized.split("BEGIN:VEVENT").slice(1);
  const importedEvents = [];

  events.forEach((eventBlock) => {
    const summary = getIcsField(eventBlock, "SUMMARY");
    if (!summary) {
      return;
    }

    const normalizedName = decodeIcsText(summary).trim();
    if (!normalizedName) {
      return;
    }

    const dtStartLine = getIcsLine(eventBlock, "DTSTART");
    const dtEndLine = getIcsLine(eventBlock, "DTEND");
    const dateRange = extractEventDateRange(dtStartLine, dtEndLine);

    if (!dateRange) {
      return;
    }

    importedEvents.push({
      id: crypto.randomUUID(),
      name: normalizedName,
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
      allDay: dateRange.allDay,
      startTime: dateRange.startTime,
      endTime: dateRange.endTime,
      notes: "",
      color: randomCalendarColor(normalizedName),
      source: "import"
    });
  });

  return importedEvents;
}

function unfoldIcsLines(raw) {
  return raw.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "");
}

function getIcsField(block, fieldName) {
  const line = getIcsLine(block, fieldName);

  if (!line) {
    return "";
  }

  return line.slice(line.indexOf(":") + 1).trim();
}

function getIcsLine(block, fieldName) {
  return block
    .split(/\r?\n/)
    .find((entry) => entry.startsWith(`${fieldName}:`) || entry.startsWith(`${fieldName};`)) || "";
}

function decodeIcsText(value) {
  return value
    .replace(/\\,/g, ",")
    .replace(/\\;/g, ";")
    .replace(/\\n/g, " ")
    .replace(/\\\\/g, "\\");
}

function extractEventDateRange(dtStartLine, dtEndLine) {
  const startValue = dtStartLine ? dtStartLine.slice(dtStartLine.indexOf(":") + 1).trim() : "";
  const endValue = dtEndLine ? dtEndLine.slice(dtEndLine.indexOf(":") + 1).trim() : "";
  const startDate = extractDateKey(startValue);

  if (!startDate) {
    return null;
  }

  const isAllDay = dtStartLine.includes("VALUE=DATE");
  const rawEndDate = extractDateKey(endValue);
  let endDate = startDate;

  if (rawEndDate) {
    if (isAllDay) {
      const previousDay = new Date(`${rawEndDate}T00:00:00`);
      previousDay.setDate(previousDay.getDate() - 1);
      endDate = toDateKey(previousDay);
    } else {
      endDate = rawEndDate;
    }
  }

  if (endDate < startDate) {
    endDate = startDate;
  }

  return {
    startDate,
    endDate,
    allDay: isAllDay,
    startTime: isAllDay ? "" : extractTimeValue(startValue),
    endTime: isAllDay ? "" : extractTimeValue(endValue)
  };
}

function extractDateKey(value) {
  if (!value) {
    return "";
  }

  const match = value.match(/(\d{4})(\d{2})(\d{2})/);
  if (!match) {
    return "";
  }

  return `${match[1]}-${match[2]}-${match[3]}`;
}

function extractTimeValue(value) {
  const match = value.match(/T(\d{2})(\d{2})/);
  if (!match) {
    return "";
  }

  return `${match[1]}:${match[2]}`;
}

function mergeImportedCalendarEvents(importedEvents) {
  const existingKeys = new Set(
    state.calendarEvents.map((event) => `${event.name}|${event.startDate}|${event.endDate}|${event.startTime}|${event.endTime}|${event.allDay}`)
  );

  importedEvents.forEach((event) => {
    const key = `${event.name}|${event.startDate}|${event.endDate}|${event.startTime}|${event.endTime}|${event.allDay}`;
    if (!existingKeys.has(key)) {
      state.calendarEvents.push(event);
      existingKeys.add(key);
    }
  });
}

function randomCalendarColor(seedText) {
  const palette = ["#f97316", "#0f766e", "#2563eb", "#7c3aed", "#db2777", "#ca8a04"];
  let hash = 0;

  for (const char of seedText) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  return palette[hash % palette.length];
}

function sanitizeCalendarEvents(events) {
  return events
    .filter((event) => event && typeof event.name === "string")
    .map((event) => ({
      id: typeof event.id === "string" && event.id ? event.id : crypto.randomUUID(),
      name: event.name.trim() || t("unnamedEvent"),
      startDate: typeof event.startDate === "string" ? event.startDate : todayKey(),
      endDate: typeof event.endDate === "string" ? event.endDate : (typeof event.startDate === "string" ? event.startDate : todayKey()),
      allDay: typeof event.allDay === "boolean" ? event.allDay : !event.startTime,
      startTime: typeof event.startTime === "string" ? event.startTime : "",
      endTime: typeof event.endTime === "string" ? event.endTime : "",
      notes: typeof event.notes === "string" ? event.notes.trim() : "",
      color: safeColor(event.color, randomCalendarColor(event.name || "event")),
      source: event.source === "import" ? "import" : "manual"
    }));
}

function getDatesBetween(startDate, endDate) {
  const dates = [];
  const cursor = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);

  while (cursor.getTime() <= end.getTime()) {
    dates.push(toDateKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }

  return dates;
}

function setStatusMessage(element, message, type = "") {
  element.textContent = message;
  element.classList.remove("is-success", "is-error");

  if (type) {
    element.classList.add(`is-${type}`);
  }
}

function openCalendarEventModal(eventId) {
  const event = state.calendarEvents.find((entry) => entry.id === eventId);
  if (!event) {
    return;
  }

  editCalendarEventButton.dataset.eventId = event.id;
  deleteCalendarEventButton.dataset.eventId = event.id;
  calendarEventModalTitle.textContent = event.name;
  calendarEventModalWhen.textContent = formatEventWhen(event);
  calendarEventModalDuration.textContent = formatEventDuration(event);
  calendarEventModalSource.textContent = event.source === "import" ? t("importedCalendar") : t("manualEntry");
  calendarEventModalNotes.textContent = event.notes || t("noteEmpty");
  calendarEventModal.classList.add("is-open");
  calendarEventModal.setAttribute("aria-hidden", "false");
}

function closeCalendarEventModal() {
  editCalendarEventButton.dataset.eventId = "";
  deleteCalendarEventButton.dataset.eventId = "";
  calendarEventModal.classList.remove("is-open");
  calendarEventModal.setAttribute("aria-hidden", "true");
}

function handleEditCalendarEvent() {
  const eventId = editCalendarEventButton.dataset.eventId;
  const event = state.calendarEvents.find((entry) => entry.id === eventId);
  if (!event) {
    return;
  }

  state.editingCalendarEventId = event.id;
  calendarEventNameInput.value = event.name;
  calendarEventStartDateInput.value = event.startDate;
  calendarEventEndDateInput.value = event.endDate;
  calendarEventAllDayInput.checked = event.allDay;
  calendarEventStartTimeInput.value = event.startTime || "09:00";
  calendarEventEndTimeInput.value = event.endTime || "10:00";
  calendarEventColorInput.value = event.color || "#2563eb";
  calendarEventNotesInput.value = event.notes || "";
  syncCalendarEventTimeInputs();
  calendarEventSubmitButton.textContent = t("eventUpdated").replace(".", "");
  cancelCalendarEditButton.hidden = false;
  closeCalendarEventModal();
  setActiveView("calendar");
  calendarEventForm.scrollIntoView({ behavior: "smooth", block: "start" });
  calendarEventNameInput.focus();
}

function handleDeleteCalendarEvent() {
  const eventId = deleteCalendarEventButton.dataset.eventId;
  if (!eventId) {
    return;
  }

  state.calendarEvents = state.calendarEvents.filter((entry) => entry.id !== eventId);
  persistCalendarEvents();
  if (state.editingCalendarEventId === eventId) {
    resetCalendarEventForm();
  }
  closeCalendarEventModal();
  renderCalendar();
  setStatusMessage(calendarStatus, t("eventDeleted"), "success");
}

function formatEventWhen(event) {
  const startDate = formatLongDate(event.startDate);
  const endDate = formatLongDate(event.endDate);

  if (event.allDay) {
    return event.startDate === event.endDate
      ? `${startDate}, ${t("allDayShort")}`
      : `${startDate} - ${endDate}, ${t("allDayShort")}`;
  }

  const startTime = event.startTime || "--:--";
  const endTime = event.endTime || "--:--";

  return event.startDate === event.endDate
    ? `${startDate}, ${startTime} - ${endTime}`
    : `${startDate}, ${startTime} - ${endDate}, ${endTime}`;
}

function formatEventDuration(event) {
  if (event.allDay) {
    return event.startDate === event.endDate ? t("allDayLabel") : t("multiDayAllDay");
  }

  if (event.startDate === event.endDate) {
    return `${event.startTime || "--:--"} - ${event.endTime || "--:--"}`;
  }

  return `${event.startDate} - ${event.endDate}`;
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat(locale(), {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long"
  }).format(new Date(`${date}T00:00:00`));
}
