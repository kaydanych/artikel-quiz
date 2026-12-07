'use strict';

// Levels are approximate learning bands. Each entry uses the singular article.
const vocabulary = {
  A1: {
    der: `
Apfel|apple
Bahnhof|train station
Ball|ball
Baum|tree
Bleistift|pencil
Bruder|brother
Bus|bus
Fisch|fish
Garten|garden
Hund|dog
Kaffee|coffee
Käse|cheese
Koffer|suitcase
Löffel|spoon
Mann|man
Monat|month
Name|name
Schuh|shoe
Sohn|son
Stuhl|chair
Tag|day
Tee|tea
Tisch|table
Vater|father
Zug|train
`,
    die: `
Banane|banana
Blume|flower
Brille|glasses
Ecke|corner
Familie|family
Flasche|bottle
Frau|woman
Gabel|fork
Hand|hand
Karte|card
Katze|cat
Küche|kitchen
Lampe|lamp
Milch|milk
Mutter|mother
Nacht|night
Schule|school
Schwester|sister
Sonne|sun
Straße|street
Tasche|bag
Tochter|daughter
Tür|door
Uhr|clock or watch
Woche|week
`,
    das: `
Auto|car
Bett|bed
Brot|bread
Buch|book
Dorf|village
Ei|egg
Fahrrad|bicycle
Fenster|window
Foto|photo
Geld|money
Glas|drinking glass
Handy|mobile phone
Haus|house
Heft|notebook
Hotel|hotel
Jahr|year
Kind|child
Land|country
Licht|light
Mädchen|girl
Messer|knife
Obst|fruit
Salz|salt
Wasser|water
Zimmer|room
`,
  },
  A2: {
    der: `
Abfall|waste
Anruf|phone call
Aufzug|elevator
Ausflug|outing
Ausgang|exit
Bäcker|baker
Balkon|balcony
Besuch|visit
Bildschirm|screen
Boden|floor or ground
Briefkasten|mailbox
Drucker|printer
Eintritt|admission
Fahrplan|timetable
Flughafen|airport
Friseur|hairdresser
Geldautomat|ATM
Geschmack|taste
Hausmeister|caretaker
Kühlschrank|refrigerator
Nachbar|neighbor
Regenschirm|umbrella
Wasserkocher|kettle
Weg|path or way
Zeitpunkt|point in time
`,
    die: `
Abfahrt|departure
Ankunft|arrival
Apotheke|pharmacy
Bäckerei|bakery
Bibliothek|library
Decke|blanket or ceiling
Einladung|invitation
Fahrkarte|ticket
Feier|celebration
Fluggesellschaft|airline
Gebühr|fee
Gesundheit|health
Haltestelle|stop
Heizung|heating
Kreuzung|intersection
Quittung|receipt
Rechnung|bill or invoice
Reise|trip
Schublade|drawer
Speisekarte|menu
Treppe|stairs
Umleitung|detour
Unterkunft|accommodation
Wolke|cloud
Zahnbürste|toothbrush
`,
    das: `
Abendessen|dinner
Angebot|offer
Besteck|cutlery
Brötchen|bread roll
Datum|date
Erdgeschoss|ground floor
Fest|celebration
Feuer|fire
Formular|form
Frühstück|breakfast
Gebäude|building
Gepäck|luggage
Geschirr|dishes
Getränk|drink
Gewicht|weight
Kaufhaus|department store
Konto|account
Krankenhaus|hospital
Medikament|medicine
Paket|parcel
Postamt|post office
Rezept|recipe or prescription
Schwimmbad|swimming pool
Sofa|sofa
Theater|theater
`,
  },
  B1: {
    der: `
Abschnitt|section
Antrag|application
Aufenthalt|stay
Auftrag|assignment or order
Ausdruck|expression or printout
Beitrag|contribution
Bericht|report
Beweis|proof
Bürgersteig|sidewalk
Einfluss|influence
Eindruck|impression
Erfolg|success
Feierabend|end of the workday
Fortschritt|progress
Hinweis|hint or notice
Inhalt|content
Lärm|noise
Lebenslauf|CV
Mangel|shortage or deficiency
Rabatt|discount
Ratschlag|piece of advice
Teilnehmer|participant
Umzug|house move
Vergleich|comparison
Vertrag|contract
`,
    die: `
Abteilung|department
Änderung|change
Anleitung|instructions
Anmeldung|registration
Ausbildung|vocational training
Auskunft|information
Bedingung|condition
Behörde|authority
Beschwerde|complaint
Bewerbung|job application
Einrichtung|facility or furnishings
Entscheidung|decision
Erfahrung|experience
Erlaubnis|permission
Gewohnheit|habit
Herausforderung|challenge
Kenntnis|knowledge
Lösung|solution
Maßnahme|measure
Meinung|opinion
Nachbarschaft|neighborhood
Reihenfolge|order or sequence
Überschrift|heading
Veranstaltung|event
Verspätung|delay
`,
    das: `
Abenteuer|adventure
Abitur|school-leaving qualification
Arbeitszeugnis|employment reference
Ausland|foreign countries
Beispiel|example
Erlebnis|experience
Ergebnis|result
Experiment|experiment
Gedicht|poem
Gefühl|feeling
Geräusch|sound
Gesetz|law
Gespräch|conversation
Gewitter|thunderstorm
Hindernis|obstacle
Interesse|interest
Klima|climate
Missverständnis|misunderstanding
Praktikum|internship
Publikum|audience
Seminar|seminar
Täschchen|small bag
Treffen|meeting
Verhalten|behavior
Werkzeug|tool
`,
  },
  B2: {
    der: `
Abschluss|completion or qualification
Anspruch|claim or entitlement
Anteil|share or proportion
Antrieb|drive or motivation
Anwalt|lawyer
Aufwand|effort or expense
Ausgleich|compensation or balance
Befund|finding
Begriff|term or concept
Durchbruch|breakthrough
Durchschnitt|average
Eingriff|intervention
Einsatz|deployment or commitment
Einwand|objection
Entwurf|draft
Ertrag|yield or return
Grundsatz|principle
Handel|trade
Haushalt|household or budget
Nachweis|proof or documentation
Rahmen|frame or framework
Rückgang|decline
Schwerpunkt|main focus
Verlauf|course or progression
Zusammenhang|connection or context
`,
    die: `
Abhängigkeit|dependence
Absicht|intention
Anerkennung|recognition
Anforderung|requirement
Auffassung|view or interpretation
Auswirkung|effect or impact
Begeisterung|enthusiasm
Belastung|burden or strain
Bereitschaft|willingness
Chancengleichheit|equal opportunity
Darstellung|representation
Einstellung|attitude or setting
Entlastung|relief
Erkenntnis|insight
Förderung|support or funding
Grundlage|basis
Herkunft|origin
Kündigungsfrist|notice period
Nachfrage|demand
Rücksicht|consideration
Selbstständigkeit|self-employment or independence
Überzeugung|conviction
Verantwortung|responsibility
Voraussetzung|prerequisite
Wahrnehmung|perception
`,
    das: `
Abkommen|agreement
Anliegen|concern or request
Anzeichen|sign or indication
Ausmaß|extent or scale
Bewusstsein|awareness
Eigentum|property or ownership
Einkommen|income
Engagement|commitment or involvement
Ereignis|event or occurrence
Erscheinungsbild|appearance
Gebiet|area or territory
Gegenteil|opposite
Gleichgewicht|balance
Gutachten|expert report
Merkmal|feature or characteristic
Netzwerk|network
Potenzial|potential
Recht|right or law
Risiko|risk
Schicksal|fate
Urteil|judgment or verdict
Verfahren|procedure
Verhältnis|relationship or ratio
Vorhaben|plan or undertaking
Wissen|knowledge
`,
  },
};

const nouns = Object.entries(vocabulary).flatMap(([level, groups]) =>
  Object.entries(groups).flatMap(([article, lines]) =>
    lines.trim().split('\n').map((line) => {
      const [word, english] = line.split('|');
      return { word, article, english, level };
    })
  )
);
