# 🎁 Wichtel-Advent

Ein Adventsspiel für 6 Wichtel, jeder auf dem eigenen Gerät. Vom 1. bis 24. Dezember öffnet sich jeden Tag ein Raum,
in dem Geschenke und ein versiegelter Brief versteckt sind.

## Spielprinzip

- **Steckbrief:** Jeder Spieler legt beim ersten Start Beruf, Hobby, Leibspeise und Sehnsuchtsort fest
  (Kategorie und optional ein eigener Satz).
- **Briefe:** In jedem Tagesraum ist ein Brief versteckt, der eine Eigenschaft eines Wichtels verrät
  (4 Eigenschaften × 6 Wichtel = 24 Briefe). Gefundene Briefe landen bei den „Steckbriefen“.
- **Geschenke:** In jedem Raum sind mehrere Geschenke versteckt. Intern hat jedes Etiketten (z. B. Musik, Berge), die Spieler sehen aber nur den Namen und müssen selbst herausfinden, zu wem es passt.
- **Verschenken:** Jeder darf pro Tag bis zu 3 Geschenke verschicken. Sie kommen am nächsten Morgen an.
- **Post:** Jeder Wichtel bekommt **jeden Tag genau ein Paket**. Hat niemand etwas geschickt, schickt der Nordpol eins, das zum Steckbrief passt.
- **Punkte:** Passt ein Etikett zum Steckbrief des Beschenkten, bekommt der Absender **10 Weihnachtsgeister-Punkte** 👻.
  Unpassende Geschenke landen im Sack des Beschenkten und können weiterverschenkt werden.

Aktuell gibt es nur den Raum für **Tag 1 (Die Wichtelwerkstatt)**. Für die anderen Türchen zeigt der Kalender „im Bau“.

## Einrichtung

### 1. Firebase (gemeinsame Datenbank, kostenlos)

Ohne Firebase läuft das Spiel im **Demo-Modus**: Alles bleibt auf einem Gerät, gut zum Ausprobieren.

1. Auf <https://console.firebase.google.com> ein neues Projekt anlegen (Google Analytics wird nicht gebraucht).
2. **Build → Authentication → Jetzt starten → Anmeldeanbieter „Anonym“ aktivieren.**
3. **Build → Firestore Database → Datenbank erstellen** (Standort z. B. `europe-west3`, Produktionsmodus).
4. Im Firestore-Tab **Regeln** den Inhalt von [`firestore.rules`](firestore.rules) einfügen und veröffentlichen.
5. **Projekteinstellungen → Allgemein → Deine Apps → Web-App (`</>`) hinzufügen.** Die angezeigte `firebaseConfig`
   in [`js/firebase-config.js`](js/firebase-config.js) eintragen und committen.
6. Unter **Authentication → Einstellungen → Autorisierte Domains** die GitHub-Pages-Domain eintragen (`<nutzer>.github.io`).

Die Firebase-Konfiguration ist kein Geheimnis und darf im Repository stehen. Der Schutz kommt aus den Firestore-Regeln.

### 2. GitHub Pages

1. Im Repository: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**, Branch `main`, Ordner `/ (root)`.
2. Jeder Push auf `main` wird danach automatisch veröffentlicht (dauert 1–2 Minuten).
3. **Hinweis:** Bei privaten Repositories gibt es GitHub Pages nur mit einem kostenpflichtigen Plan (Pro/Team).
   Sonst das Repository öffentlich machen. Die Wichtel-Schlüssel stehen nur als Hash im Code.

### 3. Persönliche Links

Jeder Wichtel meldet sich über einen geheimen Link an: `https://<nutzer>.github.io/<repo>/?w=SCHLÜSSEL`.
Beim ersten Öffnen merkt sich das Gerät den Schlüssel.
Neue Schlüssel erzeugt `tools/neue-links.html`. Die Hashes kommen in `js/config.js`.

## Adventswerkstatt

Ab Türchen 3 gestalten die Wichtel reihum die Räume, in einer geheimen, gemischten Reihenfolge.
Der Gestalter wird zwei Tage vorher im Spiel berufen und reicht seinen Plan bis 20:00 Uhr am Vorabend über das Menü ein.
Eine geplante Claude-Aufgabe baut jeden Abend das Türchen für den nächsten Tag nach
[`werkstatt/BAUANLEITUNG.md`](werkstatt/BAUANLEITUNG.md), prüft die Spielmechanik (`node tools/test-room.cjs <tag>`)
und veröffentlicht es. Ohne Plan erfindet die Zimmerei selbst ein Türchen.
Die Spielleitung kann zusätzlich über ein GitHub-Issue mit der Vorlage „Türchen-Auftrag“ Wünsche einreichen.

## Erinnerungen (Web Push)

- Spieler aktivieren sie im Spiel unter ☰ Menü → 🔔 Erinnerungen. Auf dem iPhone muss das Spiel dafür als App-Symbol
  auf dem Home-Bildschirm liegen (iOS 16.4+).
- Der Versand läuft über GitHub Actions ([`.github/workflows/reminders.yml`](.github/workflows/reminders.yml)):
  7:30 Uhr neues Türchen + Berufungen, 17:00 Uhr Abgabeschluss-Erinnerung für den Gestalter, 20:00 Uhr persönliche
  Abend-Erinnerung (was ist heute noch offen?). Die Uhrzeiten stehen als Zeitpläne in der Workflow-Datei.
- Einrichtung: Repo → Settings → Secrets and variables → Actions → **New repository secret**
  `VAPID_PRIVATE_KEY` (privater Teil zum öffentlichen Schlüssel `vapidPublicKey` in `js/config.js`).
- Test: Actions → „Erinnerungen“ → **Run workflow** mit `mode = test`.
- Nachrichten der Spielleitung: im Spiel unter ☰ Menü → 📊 Spielleitung → 📣 Nachricht. Ein Ablauf alle 5 Minuten
  verschickt sie. Dafür zusätzlich das Secret `ADMIN_KEY` (Schlüssel des Spielleiter-Links) anlegen – damit wird die
  Signatur jeder Nachricht geprüft, sodass nur die Spielleitung senden kann.

## Schlusssprint: Wichtel-Dash und Zielraum

- Beides öffnet sich zum Zeitpunkt `GAME.finaleFrom` in `js/config.js`. Vorschau jederzeit: `?demo&tag=24`, als
  Spielleitung `?demo&tag=24&leitung`.
- **Wichtel-Dash** (`js/wichtel-dash.js`): 3D-Rennen mit Three.js vom CDN. Jede Punktestufe aus `GAME.dashMilestones`
  bringt einmalig ein Extra-Geschenk und eine Extra-Briefmarke.
- **Gemeinsam fahren** (`js/rennen-netz.js`): Wer Wichtel-Dash öffnet, steht im Startraum. Ab zwei Wichteln kann einer das
  gemeinsame Rennen starten und die Rundenzahl wählen. Der Stand läuft über Firestore (`designs/rennen-<id>`), etwa eine Meldung
  pro Sekunde und Schlitten. Alle fahren unter Tarnnamen.
- **Strecke:** `js/dash-strecke.js` baut jede Strecke aus Abschnitten nach alten Türchen (`SECTIONS`, zehn Stück). Jeder
  Mitfahrer, auch ein Gast, wünscht sich im Startraum einen; der Rest wird ausgelost. Es sind vier Abschnitte, bei mehr als
  vier Fahrern einer je Fahrer (höchstens sechs Fahrer). Die Liste steht im Startsignal, alle Geräte bauen daraus dieselbe Strecke.
  Nach Änderungen an der Strecke `VERSION` in `js/rennen-netz.js` erhöhen, damit alte offene Seiten nicht mitfahren.
- **Gast-Link** `?gast` (Vorschau `?demo&tag=24&gast`): nur das Rennen, ohne Anmeldung, Punkte und Geschenke.
- **Zielraum:** Siegerehrung nach Weihnachtsgeister-Punkten und „Wer war wer?“. Die Spielleitung trägt unter
  ☰ Menü → 📊 Spielleitung → ✍️ die echten Namen pro Link-Endung ein und gibt dort die Auflösung frei.
  Die Namen stehen nur in der Datenbank, nie im Repository.

## Stellvertreter-Spieler

`tools/bot.mjs` stellt die Spielknöpfe bereit (status, search, open, send, profile), mit denen eine geplante
Claude-Aufgabe abwesende Mitspieler spielt. Das Werkzeug entscheidet nichts selbst – die Entscheidungen trifft Claude.

## Veröffentlichen

Vor jedem Commit `node tools/bump-version.mjs` ausführen: Das versieht alle Spieldateien mit neuen Versionsnummern
(Import-Map in `index.html`), damit Browser sofort die neue Version laden.

## Neue Funktionen freigeben

Neue Funktionen stehen in `js/config.js` → `FEATURES`. In der Demo (`?demo`) sind sie immer aktiv, im echten Spiel
erst, wenn der Schalter auf `true` steht („Go“ der Spielleitung).

## Anpassen

| Was | Wo |
|---|---|
| Namen, Farben, Hintergrundgeschichten der Wichtel | `js/config.js` → `WICHTEL` |
| Stationen auf der Karte (Ort pro Türchen) | `js/config.js` → `STATIONS` |
| Punkte pro Treffer, Versandlimit pro Tag | `js/config.js` → `GAME` |
| Kategorien und Geschenke | `js/catalog.js` |
| Neuer Tagesraum | `js/rooms/dayXX.js` anlegen (Vorlage `day01.js`) und in `js/rooms/index.js` eintragen |

## Testen

Lokal starten mit `python3 -m http.server` und <http://localhost:8000> öffnen.
Vorschau ohne echte Daten: `?demo&tag=1` an die Adresse hängen (läuft nur lokal im Browser).
Im Demo-Modus lässt sich der Tag mit `?tag=5` vorspulen und der Wichtel mit `?wichtel=zimtstern` wählen.
Mit Firebase geht das nur, wenn in `js/config.js` `allowDayOverride: true` gesetzt ist.
