# Handover: Online-Bestellung für Restaurants (Demo)

## Aktueller Stand (20-12-2026)
- Läuft: Gastseite, Warenkorb, Bestellseite mit QR-Code, Team-Bereich (Ausgabe, Küche, Bestellung erfassen).
- Letzte Sitzung: aus einer Einzel-Demo eine neutrale Demo für mehrere Restaurants gemacht und in dieses eigene Repo gelegt.
- Offen: Es ist noch keine Datenbank verbunden. Bestellungen bleiben bis dahin nur im jeweiligen Browser, Gast-Handy und Küchen-Gerät sehen sich nicht.

## Projekt
Vorführ-Version einer Bestellseite mit Abholung per QR-Code, für Verkaufsgespräche mit Restaurants. Ursprünglich für ein einzelnes Restaurant gebaut. Dessen Demo liegt in einem eigenen Repo und bleibt unverändert.

## Funktionen und Fundorte
- Startseite, Speisekarte, Suche, Warenkorb: `app.js`, Abschnitte "Gast: Startseite" und "Warenkorb"
- Bestellseite hinter dem QR-Code (`#bestellung-<Datum>-<Code>`): `app.js`, Abschnitt "Gast: Bestellseite"
- QR-Code enthält die Bestellung als Text, erste Zeile `Bestellung <Code>`: `qrText()` und `parseCode()` in `app.js`
- Handynummer per Code bestätigen, im Demo-Modus erscheint der Code auf dem Bildschirm: `app.js`, Abschnitt "Telefonnummer per SMS-Code"
- Team-Bereich `#team` mit PIN: Ausgabe mit Kamera-Scan, Küche mit Abholzeit und Reihenfolge, Einstellungen, Bestellungen für Theke, Telefon, Tisch und Lieferando
- Automatisches Neuladen bei neuer Version: `version.json` und `APP_VERSION` in `app.js`

## Dateien
- `index.html`: Seitengerüst, Titel
- `app.js`: gesamte Logik und alle Texte
- `menu.js`: Speisekarte, Kategorien, Optionen
- `config.js`: Supabase-Zugang (öffentlicher anon-Key), `demoJederzeit`, `smsOtp`
- `styles.css`: Gestaltung
- `supabase-setup.sql`, `supabase-sms.sql`: Tabellen und Zugriffsregeln
- `img/`, `fonts/`, `vendor/`: Fotos (Pexels), Schriften, Bibliotheken (lokal eingebunden)

## Technik, Start, Deploy
- Reines HTML, CSS und JavaScript, kein Build-Schritt.
- Lokal: `python -m http.server 8123 --bind 127.0.0.1`, dann http://localhost:8123. Sobald `config.js` ausgefüllt ist, nutzt auch die lokale Seite die Live-Datenbank.
- Syntaxprüfung: `node --check app.js`. Automatische Tests gibt es nicht.
- Deploy: GitHub Pages liefert `main`, Ordner `/`. Push auf `main` geht sofort online.
- Klonen unter Windows in tiefe Ordner: `git clone -c core.longpaths=true <url>`

## Externe Dienste
- GitHub Pages: https://aidailyupdates2-cell.github.io/restaurant-bestellung-demo/
- Supabase: noch nicht angelegt. Einrichtung: neues Projekt anlegen, `supabase-setup.sql` und danach `supabase-sms.sql` im SQL Editor ausführen, Project URL und anon public Key in `config.js` eintragen.

## Konventionen
- Schriften: Bodoni Moda (Überschriften), Hanken Grotesk (Text). Farben als CSS-Variablen oben in `styles.css`.
- Gäste werden geduzt. Logo in drei Stellen von `app.js` (Kopfzeile, PIN-Seite, Team-Leiste).
- Bei jeder Änderung die Version an drei Stellen erhöhen: `index.html` (`?v=`), `APP_VERSION` in `app.js`, `version.json`. Sonst laden Browser alte Dateien oder die Seite lädt sich wiederholt neu.

## Stolperfallen
- Alle Seiten unter derselben github.io-Adresse teilen sich den Browser-Speicher. Deshalb beginnen die localStorage-Schlüssel hier mit `restodemo.`. Bei einer Kopie für ein weiteres Restaurant das Präfix ändern.
- Tabellennamen `demo_orders` und `demo_config` stehen in `app.js` und in beiden SQL-Dateien und müssen gleich bleiben.
- Alle Fassungen mit derselben `config.js` teilen sich Bestellungen und Einstellungen.
- Die Zugriffsregeln erlauben jedem mit dem anon-Key Lesen, Ändern und Löschen. Nur für Demo-Daten geeignet, nicht für echten Betrieb.

## Entscheidungen
- Eigenes Repo mit frischer Historie statt Überschreiben der alten Demo: neutrale Adresse, keine Daten des ursprünglichen Restaurants in der Historie, alte Demo bleibt online.
- Eigene Datenbank statt der bisherigen, damit sich Bestellungen nicht mischen.
- Platzhalter "Ihr Restaurant" statt erfundenem Namen: Interessenten sehen sofort, wo ihr Name steht.
- Adresse, Telefon, E-Mail und Links mit ersetzt, weil sie das ursprüngliche Restaurant erkennbar machen. Telefonnummern stammen aus dem Bereich, den die Bundesnetzagentur für Film und Fernsehen reserviert.
- Gericht Nr. 62 "Pizza Roma" bleibt: üblicher Pizzaname.
- Impressum und Datenschutz sind reiner Text, bis es eigene Seiten gibt.

## Offen
- Eigene Supabase-Datenbank anlegen (macht der Nutzer) und in `config.js` eintragen.

## Änderungsprotokoll
- 20-12-2026: Eigenes Repo angelegt. Alte Datenbank-Zugangsdaten entfernt, interne Bezeichner umbenannt (`DEMO_CONFIG`, `demo_orders`, `demo_config`, `restodemo.`), Hinweis ohne Datenbank lautet "Nur in diesem Browser", Version `20261220b`. Dateien: `app.js`, `config.js`, `index.html`, `version.json`, `supabase-setup.sql`, `supabase-sms.sql`, `handover.md`.
- 20-12-2026: Name, Adresse, Kontaktdaten und Links durch Platzhalter ersetzt, Logo in der Team-Leiste auf dem Handy verkleinert (sonst dreizeilig), Version `20261220a`, handover.md angelegt. Dateien: `app.js`, `index.html`, `menu.js`, `styles.css`, `version.json`, `README.md`, `handover.md`.
