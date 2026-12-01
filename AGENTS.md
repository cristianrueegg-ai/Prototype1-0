# AGENTS.md – FriendLibrary

Hinweise für Coding-Agents (Claude Code, Copilot, …). Bei Änderungen am Projekt aktuell halten.

## Projekt
**FriendLibrary**: Prototyp (ZHAW Prototyping, Übung 11). Ein Freundeskreis sammelt Filme, Serien, Anime und Bücher, bewertet sie mit 1–5 Sternen und sieht, was im Freundeskreis am besten ankommt.

**Hauptworkflow (muss immer funktionieren):** Titel hinzufügen (inkl. eigener Bewertung) → erscheint auf Start/Entdecken → Detailseite → andere bewerten → Score aktualisiert sich.

Mockup: `docs/mockup/*.png`. Das Mockup ist mobil, **die App ist eine Desktop-Web-App** (Top-Navigation, zentrierte Spalte max. 1120px).

## Stack
- SvelteKit 3, Svelte 5 (Runes: `$props`, `$state`, `$derived`), TypeScript
- MongoDB Atlas über den offiziellen `mongodb`-Treiber (kein Mongoose)
- Deployment: Netlify (`@sveltejs/adapter-netlify`, `netlify.toml`)

## Befehle
- `npm run dev` startet den Dev-Server (http://localhost:5173)
- `npm run check` führt den Typecheck aus. **Muss vor jedem Commit 0 Fehler zeigen.**
- `npm run build` erstellt den Produktions-Build
- `npm run seed` füllt die DB mit Beispieldaten (`-- --reset` löscht vorher alles)

## Struktur
- `src/routes/`: Seiten (`+page.svelte`) mit Server-Load und Form Actions (`+page.server.ts`)
- `src/lib/components/`: wiederverwendbare UI-Komponenten
- `src/lib/media.ts`: gemeinsame Typen und Konstanten (Medientypen, Genres, Formatierung)
- `src/lib/server/`: nur Server: `db.ts` (Verbindung), `titles.ts` (alle DB-Abfragen), `validation.ts`
- `src/env.ts`: Deklaration der Umgebungsvariablen (SvelteKit 3: Import aus `$app/env/private`, **nicht** `$env/...`)
- `src/hooks.server.ts`: setzt `locals.user` (aktuell fixer Demo-User «alex», Login folgt)

## Regeln
- UI-Texte auf **Deutsch (Schweiz)**: kein «ß», sondern «ss»; Guillemets «…».
- Imports aus `src/lib` über `#lib/...` **mit Dateiendung** (`#lib/server/titles.ts`, `#lib/components/X.svelte`).
- DB-Zugriffe nur in `src/lib/server/titles.ts`, nicht direkt in Routen.
- Eingaben immer **serverseitig** validieren (`validation.ts`), Fehler pro Feld zurückgeben und Eingaben erhalten.
- Formulare: Form Actions + `use:enhance`, sichtbares Feedback (Lade-Zustand, Erfolg via `?neu=1` / `?bewertet=1`, Fehler via `Notice`).
- Zugänglichkeit: Labels für alle Felder, `aria-invalid`/`aria-describedby` bei Fehlern.
- Secrets nie committen (`.env` ist in `.gitignore`); neue Variablen in `src/env.ts` und `.env.example` eintragen.

## Datenmodell
- `titles`: `{ type, name, genre, year|null, description, createdBy, createdAt }`
- `ratings`: `{ titleId, user, stars (1–5), comment, createdAt, updatedAt }`, eindeutiger Index auf `titleId + user`
- Score und Anzahl werden per Aggregation (`$lookup` + `$avg`) berechnet, nicht gespeichert.

## Stand / nächste Schritte
- [x] Iteration 1: Start, Entdecken (Typ-Chips + Suche), Detail, Bewerten, Hinzufügen
- [ ] Merkliste (Merken/Gemerkt auf Detailseite)
- [ ] Profil (Meine Bewertungen / Other Reviews)
- [ ] Filter-Panel (Genre, Sortierung)
- [ ] Login/Registrierung mit Einladungscode, «nur anschauen» ohne Login
- [ ] Sterne-Verteilung (Chart), Trailer-Platzhalter, Cover umdrehen
- [ ] `/api/db-check` vor der finalen Abgabe entfernen
