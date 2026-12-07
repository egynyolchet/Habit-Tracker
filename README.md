# Habit Tracker

Statikus, böngészőben futó szokáskövető alkalmazás. Sima `HTML`, `CSS` és `JavaScript`,
## Fontos

Az app jelenleg `localStorage`-t használ, ezért mindenki a saját böngészőjében külön adatokat lát és külön nevet ment. Vagyis megosztható ugyanazzal a linkkel, de nem közös adatbázist használ.

## Asztali app

A `HabitTrackerApp/WebApp/` mappa a gyökér `index.html`, `styles.css` és `app.js` másolata (a mellette lévő `.exe` innen tölt be). Ha a gyökérfájlokat módosítod, másold át őket:

```bash
cp index.html styles.css app.js HabitTrackerApp/WebApp/
```

A weboldal fejlécében lévő **Asztali app** gomb a GitHub *Releases* oldalra visz (`/releases/latest`). A `HabitTrackerDesktop.exe` (~117 MB) Git LFS-ben van, ezért nincs a repóban; a letölthetőséghez Release-ként fel kell tölteni, pl.:

```bash
gh release create v0.1.5 HabitTrackerDesktop.exe --title "Desktop app" --notes "Windows"
```
