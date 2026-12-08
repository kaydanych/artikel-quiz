'use strict';

// Levels are approximate learning bands. Entries contain the noun, its English translation, and an article explanation.
const vocabulary = {
  A1: {
    der: `
Apfel|apple|Learn the article with the noun in a phrase: der grüne Apfel.
Bahnhof|train station|A compound takes its gender from its last part, der Hof.
Ball|ball|Learn the article with the noun in a phrase: der runde Ball.
Baum|tree|Learn the article with the noun in a phrase: der hohe Baum.
Bleistift|pencil|A compound takes its gender from its last part, der Stift.
Bruder|brother|This is the masculine noun for “brother.”
Bus|bus|Learn the article with the noun in a phrase: der nächste Bus.
Fisch|fish|Learn the article with the noun in a phrase: der frische Fisch.
Garten|garden|Learn the article with the noun in a phrase: der kleine Garten.
Hund|dog|Learn the article with the noun in a phrase: der kleine Hund.
Kaffee|coffee|Learn the article with the noun in a phrase: der schwarze Kaffee.
Käse|cheese|Learn the article with the noun in a phrase: der würzige Käse.
Koffer|suitcase|Learn the article with the noun in a phrase: der schwere Koffer.
Löffel|spoon|Learn the article with the noun in a phrase: der große Löffel.
Mann|man|This is the masculine noun for “man.”
Monat|month|Learn the article with the noun in a phrase: der nächste Monat.
Name|name|Learn the article with the noun in a phrase: der richtige Name.
Schuh|shoe|Learn the article with the noun in a phrase: der linke Schuh.
Sohn|son|This is the masculine noun for “son.”
Stuhl|chair|Learn the article with the noun in a phrase: der freie Stuhl.
Tag|day|Learn the article with the noun in a phrase: der erste Tag.
Tee|tea|Learn the article with the noun in a phrase: der heiße Tee.
Tisch|table|Learn the article with the noun in a phrase: der runde Tisch.
Vater|father|This is the masculine noun for “father.”
Zug|train|Learn the article with the noun in a phrase: der letzte Zug.
`,
    die: `
Banane|banana|An unstressed -e often points to die. Remember die reife Banane.
Blume|flower|An unstressed -e often points to die. Remember die rote Blume.
Brille|glasses|An unstressed -e often points to die. Remember die neue Brille.
Ecke|corner|An unstressed -e often points to die. Remember die linke Ecke.
Familie|family|An unstressed -e often points to die. Remember die ganze Familie.
Flasche|bottle|An unstressed -e often points to die. Remember die leere Flasche.
Frau|woman|This is the feminine noun for “woman.”
Gabel|fork|Learn the article with the noun in a phrase: die saubere Gabel.
Hand|hand|Learn the article with the noun in a phrase: die rechte Hand.
Karte|card|An unstressed -e often points to die. Remember die rote Karte.
Katze|cat|An unstressed -e often points to die. Remember die schwarze Katze.
Küche|kitchen|An unstressed -e often points to die. Remember die kleine Küche.
Lampe|lamp|An unstressed -e often points to die. Remember die helle Lampe.
Milch|milk|Learn the article with the noun in a phrase: die frische Milch.
Mutter|mother|This is the feminine noun for “mother.”
Nacht|night|Learn the article with the noun in a phrase: die letzte Nacht.
Schule|school|An unstressed -e often points to die. Remember die neue Schule.
Schwester|sister|This is the feminine noun for “sister.”
Sonne|sun|An unstressed -e often points to die. Remember die warme Sonne.
Straße|street|An unstressed -e often points to die. Remember die breite Straße.
Tasche|bag|An unstressed -e often points to die. Remember die blaue Tasche.
Tochter|daughter|This is the feminine noun for “daughter.”
Tür|door|Learn the article with the noun in a phrase: die offene Tür.
Uhr|clock or watch|Learn the article with the noun in a phrase: die kaputte Uhr.
Woche|week|An unstressed -e often points to die. Remember die nächste Woche.
`,
    das: `
Auto|car|Auto is short for das Automobil and keeps its article.
Bett|bed|Learn the article with the noun in a phrase: das weiche Bett.
Brot|bread|Learn the article with the noun in a phrase: das frische Brot.
Buch|book|Learn the article with the noun in a phrase: das dicke Buch.
Dorf|village|Learn the article with the noun in a phrase: das kleine Dorf.
Ei|egg|Learn the article with the noun in a phrase: das gekochte Ei.
Fahrrad|bicycle|A compound takes its gender from its last part, das Rad.
Fenster|window|Learn the article with the noun in a phrase: das offene Fenster.
Foto|photo|Foto is short for Fotografie, but the short form has its own gender. Learn it as das Foto.
Geld|money|Learn the article with the noun in a phrase: das ganze Geld.
Glas|drinking glass|Learn the article with the noun in a phrase: das leere Glas.
Handy|mobile phone|Handy is neuter in German. Remember it in the phrase das neue Handy.
Haus|house|Learn the article with the noun in a phrase: das alte Haus.
Heft|notebook|Learn the article with the noun in a phrase: das blaue Heft.
Hotel|hotel|Learn the article with the noun in a phrase: das kleine Hotel.
Jahr|year|Learn the article with the noun in a phrase: das nächste Jahr.
Kind|child|Kind is grammatically neuter for any child. Remember das kleine Kind.
Land|country|Learn the article with the noun in a phrase: das ganze Land.
Licht|light|Learn the article with the noun in a phrase: das helle Licht.
Mädchen|girl|The suffix -chen makes this noun neuter.
Messer|knife|Learn the article with the noun in a phrase: das scharfe Messer.
Obst|fruit|Obst is a collective noun for fruit. Learn it as das frische Obst. Collective nouns can have any gender.
Salz|salt|Learn the article with the noun in a phrase: das grobe Salz.
Wasser|water|Learn the article with the noun in a phrase: das kalte Wasser.
Zimmer|room|Learn the article with the noun in a phrase: das freie Zimmer.
`,
  },
  A2: {
    der: `
Abfall|waste|Abfall can refer to waste as a whole, and its gender is masculine. Remember der Abfall.
Anruf|phone call|Anruf belongs to the family of der Ruf. Remember der Anruf, like der Ruf.
Aufzug|elevator|Aufzug belongs to the family of der Zug. Remember der Aufzug, like der Zug.
Ausflug|outing|Ausflug belongs to the family of der Flug. Remember der Ausflug, like der Flug.
Ausgang|exit|Remember the family together: der Gang, der Eingang, der Ausgang.
Bäcker|baker|The masculine person ending -er names someone who does the action backen.
Balkon|balcony|Learn the article with the noun in a phrase: der sonnige Balkon.
Besuch|visit|Learn the article with the noun in a phrase: der kurze Besuch.
Bildschirm|screen|A compound takes its gender from its last part, der Schirm.
Boden|floor or ground|Learn the article with the noun in a phrase: der saubere Boden.
Briefkasten|mailbox|A compound takes its gender from its last part, der Kasten.
Drucker|printer|Drucker uses the common masculine -er ending for a device that performs an action, here drucken.
Eintritt|admission|Remember the family together: der Tritt, der Eintritt, der Auftritt.
Fahrplan|timetable|A compound takes its gender from its last part, der Plan.
Flughafen|airport|A compound takes its gender from its last part, der Hafen.
Friseur|hairdresser|The masculine job title is der Friseur. The feminine form is die Friseurin.
Geldautomat|ATM|A compound takes its gender from its last part, der Automat.
Geschmack|taste|The beginning Ge- alone is only a weak clue. Remember the masculine phrase der gute Geschmack.
Hausmeister|caretaker|A compound takes its gender from its last part, der Meister.
Kühlschrank|refrigerator|A compound takes its gender from its last part, der Schrank.
Nachbar|neighbor|The masculine form is der Nachbar. The feminine form is die Nachbarin.
Regenschirm|umbrella|A compound takes its gender from its last part, der Schirm.
Wasserkocher|kettle|A compound takes its gender from its last part, der Kocher.
Weg|path or way|Learn the article with the noun in a phrase: der kürzeste Weg.
Zeitpunkt|point in time|A compound takes its gender from its last part, der Punkt.
`,
    die: `
Abfahrt|departure|Abfahrt follows die Fahrt. Remember die Fahrt, die Abfahrt and die Anfahrt together.
Ankunft|arrival|Remember this word family together: die Ankunft, die Herkunft and die Unterkunft.
Apotheke|pharmacy|Apotheke shares the feminine ending -thek(e) with die Bibliothek and die Mediathek.
Bäckerei|bakery|The suffix -erei makes this noun feminine.
Bibliothek|library|Bibliothek shares the feminine ending -thek with die Mediathek.
Decke|blanket or ceiling|An unstressed -e often points to die. Remember die warme Decke.
Einladung|invitation|The suffix -ung makes this noun feminine.
Fahrkarte|ticket|A compound takes its gender from its last part, die Karte.
Feier|celebration|Learn the article with the noun in a phrase: die kleine Feier.
Fluggesellschaft|airline|A compound takes its gender from its last part, die Gesellschaft.
Gebühr|fee|Learn the article with the noun in a phrase: die monatliche Gebühr.
Gesundheit|health|The suffix -heit makes this noun feminine.
Haltestelle|stop|A compound takes its gender from its last part, die Stelle.
Heizung|heating|The suffix -ung makes this noun feminine.
Kreuzung|intersection|The suffix -ung makes this noun feminine.
Quittung|receipt|The suffix -ung makes this noun feminine.
Rechnung|bill or invoice|The suffix -ung makes this noun feminine.
Reise|trip|An unstressed -e often points to die. Remember die lange Reise.
Schublade|drawer|An unstressed -e often points to die. Remember die obere Schublade.
Speisekarte|menu|A compound takes its gender from its last part, die Karte.
Treppe|stairs|An unstressed -e often points to die. Remember die steile Treppe.
Umleitung|detour|The suffix -ung makes this noun feminine.
Unterkunft|accommodation|Remember this word family together: die Unterkunft, die Ankunft and die Herkunft.
Wolke|cloud|An unstressed -e often points to die. Remember die dunkle Wolke.
Zahnbürste|toothbrush|A compound takes its gender from its last part, die Bürste.
`,
    das: `
Abendessen|dinner|A compound takes its gender from its last part, das Essen.
Angebot|offer|Remember the family together: das Gebot, das Angebot and das Verbot.
Besteck|cutlery|Besteck is a collective noun for cutlery. Remember the neuter phrase das saubere Besteck.
Brötchen|bread roll|The suffix -chen makes this noun neuter.
Datum|date|Latin-derived nouns in -um are typically neuter, as in das Datum and das Praktikum.
Erdgeschoss|ground floor|A compound takes its gender from its last part, das Geschoss.
Fest|celebration|Learn the article with the noun in a phrase: das große Fest.
Feuer|fire|Learn the article with the noun in a phrase: das offene Feuer.
Formular|form|Learn the article with the noun in a phrase: das ausgefüllte Formular.
Frühstück|breakfast|A compound takes its gender from its last part, das Stück.
Gebäude|building|Learn the article with the noun in a phrase: das alte Gebäude.
Gepäck|luggage|Gepäck is a Ge- collective for luggage. This word-formation pattern gives das, as in das Gebirge.
Geschirr|dishes|Geschirr means dishes as a group. Remember the neuter phrase das saubere Geschirr.
Getränk|drink|Getränk comes from trinken. Learn the noun in the phrase das kalte Getränk.
Gewicht|weight|Learn the article with the noun in a phrase: das genaue Gewicht.
Kaufhaus|department store|A compound takes its gender from its last part, das Haus.
Konto|account|Learn the article with the noun in a phrase: das gemeinsame Konto.
Krankenhaus|hospital|A compound takes its gender from its last part, das Haus.
Medikament|medicine|Many loanwords with the ending -ment are neuter, like das Medikament and das Experiment.
Paket|parcel|Learn the article with the noun in a phrase: das schwere Paket.
Postamt|post office|A compound takes its gender from its last part, das Amt.
Rezept|recipe or prescription|Learn the article with the noun in a phrase: das neue Rezept.
Schwimmbad|swimming pool|A compound takes its gender from its last part, das Bad.
Sofa|sofa|Learn the article with the noun in a phrase: das bequeme Sofa.
Theater|theater|Learn the article with the noun in a phrase: das alte Theater.
`,
  },
  B1: {
    der: `
Abschnitt|section|Remember the family together: der Schnitt, der Abschnitt and der Ausschnitt.
Antrag|application|Antrag is related to beantragen. Learn it in the phrase der schriftliche Antrag.
Aufenthalt|stay|Aufenthalt is related to sich aufhalten. Learn it in the phrase der kurze Aufenthalt.
Auftrag|assignment or order|Remember der Auftrag alongside der Antrag and der Beitrag. All three are masculine.
Ausdruck|expression or printout|Remember the family together: der Druck, der Ausdruck and der Eindruck.
Beitrag|contribution|Remember der Beitrag alongside der Antrag and der Auftrag. All three are masculine.
Bericht|report|Learn the article with the noun in a phrase: der schriftliche Bericht.
Beweis|proof|Beweis is related to beweisen. Remember the phrase der eindeutige Beweis.
Bürgersteig|sidewalk|A compound takes its gender from its last part, der Steig.
Einfluss|influence|Einfluss belongs to the word family of der Fluss. Remember der Einfluss, like der Fluss.
Eindruck|impression|Remember the family together: der Druck, der Eindruck and der Ausdruck.
Erfolg|success|Erfolg belongs to the family of folgen. Remember der Erfolg alongside die Folge, which has its own article.
Feierabend|end of the workday|A compound takes its gender from its last part, der Abend.
Fortschritt|progress|A compound takes its gender from its last part, der Schritt.
Hinweis|hint or notice|Hinweis comes from hinweisen. Learn it in the phrase der wichtige Hinweis.
Inhalt|content|Learn the article with the noun in a phrase: der genaue Inhalt.
Lärm|noise|Learn the article with the noun in a phrase: der ständige Lärm.
Lebenslauf|CV|A compound takes its gender from its last part, der Lauf.
Mangel|shortage or deficiency|Learn the article with the noun in a phrase: der akute Mangel.
Rabatt|discount|Learn the article with the noun in a phrase: der volle Rabatt.
Ratschlag|piece of advice|A compound takes its gender from its last part, der Schlag.
Teilnehmer|participant|The masculine person ending -er names someone who does the action teilnehmen.
Umzug|house move|Umzug belongs to the word family of der Zug. Remember der Umzug, like der Zug.
Vergleich|comparison|Vergleich is formed from vergleichen. Remember the phrase der direkte Vergleich.
Vertrag|contract|Remember der Vertrag alongside der Antrag and der Auftrag. All three are masculine.
`,
    die: `
Abteilung|department|The suffix -ung makes this noun feminine.
Änderung|change|The suffix -ung makes this noun feminine.
Anleitung|instructions|The suffix -ung makes this noun feminine.
Anmeldung|registration|The suffix -ung makes this noun feminine.
Ausbildung|vocational training|The suffix -ung makes this noun feminine.
Auskunft|information|Remember this word family together: die Auskunft, die Ankunft and die Herkunft.
Bedingung|condition|The suffix -ung makes this noun feminine.
Behörde|authority|An unstressed -e often points to die. Remember die zuständige Behörde.
Beschwerde|complaint|An unstressed -e often points to die. Remember die schriftliche Beschwerde.
Bewerbung|job application|The suffix -ung makes this noun feminine.
Einrichtung|facility or furnishings|The suffix -ung makes this noun feminine.
Entscheidung|decision|The suffix -ung makes this noun feminine.
Erfahrung|experience|The suffix -ung makes this noun feminine.
Erlaubnis|permission|Nouns in -nis can be feminine or neuter. Learn this one as die Erlaubnis.
Gewohnheit|habit|The suffix -heit makes this noun feminine.
Herausforderung|challenge|The suffix -ung makes this noun feminine.
Kenntnis|knowledge|Nouns in -nis can be feminine or neuter. Learn this one as die Kenntnis.
Lösung|solution|The suffix -ung makes this noun feminine.
Maßnahme|measure|Use the shared ending -nahme as a memory cue: die Maßnahme, die Einnahme and die Aufnahme.
Meinung|opinion|The suffix -ung makes this noun feminine.
Nachbarschaft|neighborhood|The suffix -schaft makes this noun feminine.
Reihenfolge|order or sequence|A compound takes its gender from its last part, die Folge.
Überschrift|heading|Überschrift takes die, like die Schrift and die Unterschrift.
Veranstaltung|event|The suffix -ung makes this noun feminine.
Verspätung|delay|The suffix -ung makes this noun feminine.
`,
    das: `
Abenteuer|adventure|Learn the article with the noun in a phrase: das große Abenteuer.
Abitur|school-leaving qualification|Learn the article with the noun in a phrase: das bestandene Abitur.
Arbeitszeugnis|employment reference|A compound takes its gender from its last part, das Zeugnis.
Ausland|foreign countries|Ausland takes das from its final part, das Land.
Beispiel|example|Beispiel ends in Spiel. Use das Spiel as a memory cue for das Beispiel.
Erlebnis|experience|Nouns in -nis can be feminine or neuter. Learn this one as das Erlebnis.
Ergebnis|result|Nouns in -nis can be feminine or neuter. Learn this one as das Ergebnis.
Experiment|experiment|Many loanwords with the ending -ment are neuter, like das Experiment and das Medikament.
Gedicht|poem|Gedicht is related to dichten. Remember das Gedicht alongside das Lied.
Gefühl|feeling|Gefühl is related to fühlen. Learn it in the phrase das gute Gefühl.
Geräusch|sound|Learn the article with the noun in a phrase: das leise Geräusch.
Gesetz|law|Learn the article with the noun in a phrase: das neue Gesetz.
Gespräch|conversation|Gespräch is related to sprechen. Remember the neuter phrase das kurze Gespräch.
Gewitter|thunderstorm|Learn the article with the noun in a phrase: das schwere Gewitter.
Hindernis|obstacle|Nouns in -nis can be feminine or neuter. Learn this one as das Hindernis.
Interesse|interest|Interesse shows that an ending in -e is only a clue. Remember the neuter phrase das große Interesse.
Klima|climate|Several Greek-derived nouns in -ma are neuter, including das Klima, das Thema and das Drama.
Missverständnis|misunderstanding|Missverständnis keeps the gender of das Verständnis.
Praktikum|internship|Latin-derived nouns in -um are typically neuter, as in das Praktikum and das Studium.
Publikum|audience|Latin-derived nouns in -um are typically neuter, as in das Publikum and das Museum.
Seminar|seminar|Learn the article with the noun in a phrase: das nächste Seminar.
Täschchen|small bag|The suffix -chen makes this noun neuter.
Treffen|meeting|This is the infinitive treffen used as a noun. Nominalized infinitives take das.
Verhalten|behavior|This is the infinitive sich verhalten used as a noun. Nominalized infinitives take das.
Werkzeug|tool|A compound takes its gender from its last part, das Zeug.
`,
  },
  B2: {
    der: `
Abschluss|completion or qualification|Remember the family together: der Schluss, der Abschluss and der Beschluss.
Anspruch|claim or entitlement|Remember the family together: der Spruch, der Anspruch and der Widerspruch.
Anteil|share or proportion|In the sense of a share or proportion, use der Anteil. The related noun is der Teil when it means a portion.
Antrieb|drive or motivation|Remember the family together: der Trieb, der Antrieb and der Betrieb.
Anwalt|lawyer|The masculine job title is der Anwalt. The feminine form is die Anwältin.
Aufwand|effort or expense|Learn the article with the noun in a phrase: der hohe Aufwand.
Ausgleich|compensation or balance|Ausgleich comes from ausgleichen. Remember the phrase der finanzielle Ausgleich.
Befund|finding|Befund is related to befinden. Use der Fund as a memory cue for der Befund.
Begriff|term or concept|Begriff is related to begreifen. Use der Griff as a memory cue for der Begriff.
Durchbruch|breakthrough|Remember the family together: der Bruch, der Durchbruch and der Ausbruch.
Durchschnitt|average|Remember the family together: der Schnitt, der Durchschnitt and der Abschnitt.
Eingriff|intervention|Remember the family together: der Griff, der Eingriff and der Zugriff.
Einsatz|deployment or commitment|Einsatz comes from einsetzen and names an action or commitment. Learn its masculine article in der Einsatz der Feuerwehr.
Einwand|objection|Einwand comes from einwenden. Learn it in the phrase der berechtigte Einwand.
Entwurf|draft|Entwurf comes from entwerfen. Use der Wurf as a memory cue for der Entwurf.
Ertrag|yield or return|Remember der Ertrag alongside der Betrag and der Beitrag. All three are masculine.
Grundsatz|principle|A compound takes its gender from its last part, der Satz.
Handel|trade|Handel is related to handeln. Remember the phrase der internationale Handel.
Haushalt|household or budget|Remember der Haushalt as a unit, as in der private Haushalt.
Nachweis|proof or documentation|Nachweis comes from nachweisen. Remember der Nachweis alongside der Beweis.
Rahmen|frame or framework|Learn the article with the noun in a phrase: der rechtliche Rahmen.
Rückgang|decline|Rückgang takes der, like der Gang and der Ausgang.
Schwerpunkt|main focus|A compound takes its gender from its last part, der Punkt.
Verlauf|course or progression|Verlauf comes from verlaufen. Use der Lauf as a memory cue for der Verlauf.
Zusammenhang|connection or context|Zusammenhang comes from zusammenhängen. Remember the phrase der direkte Zusammenhang.
`,
    die: `
Abhängigkeit|dependence|The suffix -keit makes this noun feminine.
Absicht|intention|Remember die Absicht alongside die Sicht and die Aussicht.
Anerkennung|recognition|The suffix -ung makes this noun feminine.
Anforderung|requirement|The suffix -ung makes this noun feminine.
Auffassung|view or interpretation|The suffix -ung makes this noun feminine.
Auswirkung|effect or impact|The suffix -ung makes this noun feminine.
Begeisterung|enthusiasm|The suffix -ung makes this noun feminine.
Belastung|burden or strain|The suffix -ung makes this noun feminine.
Bereitschaft|willingness|The suffix -schaft makes this noun feminine.
Chancengleichheit|equal opportunity|A compound takes its gender from its last part, die Gleichheit.
Darstellung|representation|The suffix -ung makes this noun feminine.
Einstellung|attitude or setting|The suffix -ung makes this noun feminine.
Entlastung|relief|The suffix -ung makes this noun feminine.
Erkenntnis|insight|Nouns in -nis can be feminine or neuter. Learn this one as die Erkenntnis.
Förderung|support or funding|The suffix -ung makes this noun feminine.
Grundlage|basis|A compound takes its gender from its last part, die Lage.
Herkunft|origin|Remember this word family together: die Herkunft, die Ankunft and die Unterkunft.
Kündigungsfrist|notice period|A compound takes its gender from its last part, die Frist.
Nachfrage|demand|Nachfrage takes die, like die Frage and die Rückfrage.
Rücksicht|consideration|Rücksicht takes die, like die Sicht and die Vorsicht.
Selbstständigkeit|self-employment or independence|The suffix -keit makes this noun feminine.
Überzeugung|conviction|The suffix -ung makes this noun feminine.
Verantwortung|responsibility|The suffix -ung makes this noun feminine.
Voraussetzung|prerequisite|The suffix -ung makes this noun feminine.
Wahrnehmung|perception|The suffix -ung makes this noun feminine.
`,
    das: `
Abkommen|agreement|Abkommen has the form of the infinitive abkommen and is neuter. Remember das internationale Abkommen.
Anliegen|concern or request|Anliegen has the form of the infinitive anliegen and is neuter. Remember das persönliche Anliegen.
Anzeichen|sign or indication|Anzeichen takes das, like das Zeichen and das Vorzeichen.
Ausmaß|extent or scale|Ausmaß takes das, like das Maß and das Höchstmaß.
Bewusstsein|awareness|The phrase bewusst sein becomes a noun here. The infinitive sein gives it neuter gender.
Eigentum|property or ownership|The ending -tum often gives das, as in das Eigentum and das Wachstum. Der Reichtum is an exception.
Einkommen|income|Einkommen has the form of the infinitive einkommen and is neuter. Remember das monatliche Einkommen.
Engagement|commitment or involvement|Many loanwords with the ending -ment are neuter, like das Engagement and das Dokument.
Ereignis|event or occurrence|Nouns in -nis can be feminine or neuter. Learn this one as das Ereignis.
Erscheinungsbild|appearance|A compound takes its gender from its last part, das Bild.
Gebiet|area or territory|Learn the article with the noun in a phrase: das betroffene Gebiet.
Gegenteil|opposite|Gegenteil has its own article. Learn it in the phrase genau das Gegenteil.
Gleichgewicht|balance|A compound takes its gender from its last part, das Gewicht.
Gutachten|expert report|Gutachten has the form of the verb gutachten and is neuter. Remember das medizinische Gutachten.
Merkmal|feature or characteristic|A compound takes its gender from its last part, das Mal.
Netzwerk|network|A compound takes its gender from its last part, das Werk.
Potenzial|potential|Learn the article with the noun in a phrase: das volle Potenzial.
Recht|right or law|Learn the article with the noun in a phrase: das gleiche Recht.
Risiko|risk|Learn the article with the noun in a phrase: das größte Risiko.
Schicksal|fate|Learn the article with the noun in a phrase: das gemeinsame Schicksal.
Urteil|judgment or verdict|Learn the article with the noun in a phrase: das endgültige Urteil.
Verfahren|procedure|Verfahren has the form of the infinitive verfahren and is neuter. Remember das neue Verfahren.
Verhältnis|relationship or ratio|Nouns in -nis can be feminine or neuter. Learn this one as das Verhältnis.
Vorhaben|plan or undertaking|This is the infinitive vorhaben used as a noun. Nominalized infinitives take das.
Wissen|knowledge|This is the infinitive wissen used as a noun. Nominalized infinitives take das.
`,
  },
};

const nouns = Object.entries(vocabulary).flatMap(([level, groups]) =>
  Object.entries(groups).flatMap(([article, lines]) =>
    lines.trim().split('\n').map((line) => {
      const [word, english, explanation] = line.split('|');
      return { word, article, english, explanation, level };
    })
  )
);
