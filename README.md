# Portfolio Lab

Portfolio Lab ist eine interaktive Lernplattform zum Thema Aktien-ETFs. Sie vermittelt finanzwirtschaftliche Grundlagen und ermöglicht den Vergleich historischer Portfolioentwicklungen. Der Zugang richtet sich nach den Vorkenntnissen der Nutzer. Die Plattform entstand im Rahmen einer wissenschaftlichen Staatsexamensarbeit und dient dem Lernen und Analysieren, nicht der persönlichen Anlageberatung.

## Plattform öffnen

Die veröffentlichte Plattform ist über **[GitHub Pages](https://jennifer7283.github.io/portfolio-lab-web/?version=7e8ccfe)** erreichbar. Für den Aufruf ist keine Installation erforderlich. Änderungen an einer lokal gespeicherten Kopie erscheinen dort erst nach ihrer Veröffentlichung.

Alternativ lässt sich die Version aus diesem Repository lokal öffnen:

1. Das Repository herunterladen und entpacken oder klonen.
2. Im Terminal in den Ordner mit der Datei `index.html` wechseln.
3. Einen lokalen Webserver starten, beispielsweise mit einer vorhandenen Python-3-Installation:

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

4. Im Browser **[http://127.0.0.1:8000](http://127.0.0.1:8000)** öffnen. Der Server bleibt aktiv, solange der Terminalprozess läuft. Mit `Strg+C` wird er beendet.

Die Datei `index.html` sollte über einen Webserver geöffnet werden. Ein Doppelklick auf die Datei kann das Laden der JavaScript-Module verhindern.

### Analysedaten importieren

Die allgemeinen Lerninhalte sind ohne Datenimport zugänglich. Für historische Portfoliovergleiche wird zusätzlich eine passende Portfolio-Lab-Analysedatei im JSON-Format benötigt. Diese wird über „Datei auswählen“ in der Plattform geöffnet. Sie ist nicht Bestandteil dieses öffentlichen Repositorys.

Der Import verarbeitet die Datei im Arbeitsspeicher des Browsers und lädt sie nicht hoch. Nach einem Neuladen muss sie erneut importiert werden. Die öffentliche Plattform ruft keine aktuellen Börsenkurse ab.

## Aufbau der Lernplattform

Zu Beginn werden Anlagezweck, Anlagehorizont und Vorkenntnisse abgefragt. Für Personen ohne Vorkenntnisse bietet Lernbegleiter Lotti einen geführten Einstieg. Wer bereits Grundlagen kennt, kann direkt selbstständig arbeiten. Eine Fortgeschrittenenansicht ergänzt zusätzliche Kennzahlen, Diagramme und den Vergleich mit vorberechneten optimierten Portfolios. Quizze greifen die zentralen Lerninhalte auf.

Die wesentlichen Bereiche sind:

- **Investieren in a nutshell:** Grundlagen zu Anlagen, ETFs, Rendite und Risiko.
- **Vermögenssimulation:** Historische Verläufe bei veränderbarem Startkapital, Investitionsbeginn und monatlichen Einzahlungen.
- **Eigenes Portfolio erstellen:** Anlagen auswählen, gewichten und ihre gemeinsame Entwicklung vergleichen.
- **Sparformenvergleich und Inflationsauswirkungen:** Anlagealternativen gegenüberstellen und nominale Entwicklung von Kaufkraft unterscheiden.
- **ETF-Monatsradar:** Veröffentlichte ETF-Ranglisten mit Quellenhinweisen einordnen.

### KI-Funktionen der öffentlichen Version

„Ergebnisse mit KI zusammenfassen“, „Portfolio verstehen“ und „Historischer Nachrichtenbericht“ stellen kopierbare Prompts bereit. Diese berücksichtigen die aktuelle Auswahl, den Zeitraum und die Erklärungstiefe. Die Nutzer können die Prompts in einem externen KI-Dienst verwenden. Für Nachrichtenrecherchen ist dort eine Websuche erforderlich.

Die Website selbst stellt keine direkte Verbindung zu einer KI-Schnittstelle her und benötigt keinen API-Schlüssel. Lotti bleibt als Chatbot-Schaltfläche grau und deaktiviert sichtbar. Der geführte Lernbegleiter funktioniert weiterhin. Der interaktive KI-Chat ist der lokalen Anwendung vorbehalten.

## Aufbau des Codes

Die öffentliche Version besteht aus HTML, CSS und JavaScript-Modulen. Sie benötigt keinen eigenen Anwendungsserver und keine zusätzlichen JavaScript-Pakete.

| Datei | Aufgabe |
| --- | --- |
| `index.html` | Grundgerüst der Seite und Einbindung der Module. |
| `app.mjs` | Navigation, Eingabeverarbeitung, Diagramme, Datenimport und Berichtsprompts. Enthält auch den erzeugten gemeinsamen Lernbereich. |
| `core.mjs` | Berechnungen im Browser, Kennzahlen, Datenprüfung und gemeinsame Hilfsfunktionen. |
| `experience.mjs` | Erklärungstiefen, erläuternde Inhalte und Vergleichsbeispiele. |
| `radar.mjs` | Datenprüfung, Ranglisten und Prompts des ETF-Monatsradars. |
| `learning-core.mjs` | Gemeinsame Logik für Lerninhalte und den geführten Einstieg. |
| `learning-utils.mjs`, `learning-chat-system.mjs` | Gemeinsame Hilfsfunktionen und Vorgaben für die Berichtsprompts. |
| `learning-chat.mjs` | Deaktivierter Chatbot-Platzhalter der öffentlichen Version. |
| `style.css`, `learning.css`, `learning-chat.css` | Gestaltung der Oberfläche, Lernführung und Chatbot-Schaltfläche. |
| `hedgehog-*.png` | Abbildungen des Lernbegleiters Lotti. |

## Grenzen der Modellrechnung

Die Darstellung beruht auf historischen Monatsdaten und vereinfachten Modellannahmen. Handelskosten werden modelliert, Steuern nicht berücksichtigt. Vergangene Entwicklungen erlauben keine verlässliche Vorhersage zukünftiger Ergebnisse. Private Analysedateien, die lokale Datenbank und Zugangsdaten gehören nicht in dieses Repository.
