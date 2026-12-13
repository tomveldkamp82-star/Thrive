# Min 5: afvalcoach (PWA)

Persoonlijke app voor een 12-wekenprogramma om af te vallen. Alle data blijft op je telefoon (localStorage); er is geen server en er is geen account nodig.

## Wat zit erin
- **Vandaag**: training van de dag (schema voor 12 weken), water, stappen, slaap, maaltijden (goed/te groot/overgeslagen), snacks, alcohol, gewicht, buikomvang en een live dagbalans in kcal.
- **Voortgang**: trendgewicht, plan, model (wat je logboek voorspelt), dagtekort, buikomvang, discipline-heatmap, stappen en water.
- **Impact**: hoeveel dagen vertraging (of winst) elke afwijking kost, een prijslijst per misser en een wat-als-simulator.
- **Plan**: de rekensom, het trainingsschema en de voedingsregels.
- **Meldingen**: water elk uur, maaltijden, tussendoortjes, training, wegen, avond-log, bedtijd en weekendwaarschuwing. Allemaal met humor.

## Op je telefoon zetten
Een PWA moet via **https** geladen worden (pas dan werken installeren en meldingen).

1. Zet de map online op een https-adres. De makkelijkste route: ga op je pc naar `app.netlify.com/drop` en sleep deze map erop (gratis, wel een account nodig). Je krijgt dan een adres zoals `https://iets.netlify.app`.
2. Open dat adres op je telefoon:
   - **iPhone (Safari)**: Deel-knop → *Zet op beginscherm*. Open de app daarna vanaf je beginscherm.
   - **Android (Chrome)**: menu ⋮ → *App installeren*.
3. In de app: **Instellingen → Meldingen aanzetten**.
4. **Instellingen → Herinneringen naar agenda (.ics)** voor meldingen die altijd doorkomen:
   - iPhone: open het bestand en kies *Voeg alles toe* (het liefst in een aparte agenda "Min 5").
   - Android/Google Agenda: importeer het bestand via calendar.google.com → Instellingen → Importeren.

### Waarom ook de agenda?
Een web-app mag alleen meldingen plannen terwijl hij open is of op de achtergrond draait. Echte push-meldingen bij een gesloten app vereisen een pushserver. De agenda-export lost dat op zonder server: je telefoonagenda geeft de herinneringen, ook als de app dicht is.

## Lokaal testen op je pc
```
node server.js
```
Open daarna http://localhost:5175

## Back-up
Instellingen → *Back-up downloaden*. Doe dit af en toe: als je de browserdata wist, ben je je logboek kwijt.
