'use strict';

// Levels are approximate learning bands. Entries contain the noun, its English translation, and an article explanation.
const vocabulary = {
  A1: {
    der: `
Apfel|apple|An apple is a concrete object, so it fits Sana’s der mnemonic. Fruit names span all three genders: der Apfel, die Birne, das Obst. Learn der grüne Apfel as a unit.
Bahnhof|train station|A Bahnhof is a compound. Its final part, der Hof, supplies the gender, so you get der Bahnhof even when the station includes a whole complex.
Ball|ball|A ball is easy to picture and touch, which makes the der mnemonic handy here. Memorize der runde Ball. Other toys use different genders, like die Puppe and das Spielzeug.
Baum|tree|Individual trees can have der, as in der Baum. German also has feminine names such as die Eiche and neuter collectives such as das Gebüsch. Remember der hohe Baum.
Bleistift|pencil|The final part is der Stift. In a compound like this, that part determines the gender of the whole word, giving der Bleistift.
Bruder|brother|This is the masculine noun for “brother.”
Bus|bus|Bus has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der nächste Bus.
Fisch|fish|The basic word for fish is masculine, der Fisch. It can name an individual animal or fish as food. The article stays the same across those uses.
Garten|garden|Garten has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der kleine Garten.
Hund|dog|Hund has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der kleine Hund.
Kaffee|coffee|Kaffee is a masculine loanword. Its final -ee is a full vowel, outside the weak -e pattern in die Tasse. Pair der schwarze Kaffee with der heiße Tee as a memory cue.
Käse|cheese|The weak final -e often suggests die, so Käse is a useful exception to learn early. Remember der würzige Käse.
Koffer|suitcase|Koffer has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der schwere Koffer.
Löffel|spoon|Löffel has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der große Löffel.
Mann|man|This is the masculine noun for “man.”
Monat|month|Monat has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der nächste Monat.
Name|name|The weak final -e often suggests die, and Name is a masculine exception. Learn it as der richtige Name.
Schuh|shoe|Schuh has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der linke Schuh.
Sohn|son|This is the masculine noun for “son.”
Stuhl|chair|Stuhl has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der freie Stuhl.
Tag|day|Tag has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der erste Tag.
Tee|tea|Tee has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der heiße Tee.
Tisch|table|Tisch has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der runde Tisch.
Vater|father|This is the masculine noun for “father.”
Zug|train|Zug has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der letzte Zug.
`,
    die: `
Banane|banana|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die reife Banane.
Blume|flower|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die rote Blume.
Brille|glasses|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die neue Brille.
Ecke|corner|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die linke Ecke.
Familie|family|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die ganze Familie.
Flasche|bottle|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die leere Flasche.
Frau|woman|This is the feminine noun for “woman.”
Gabel|fork|Gabel has a fixed feminine gender. Its meaning offers little help in predicting the article. Learn it in the phrase die saubere Gabel.
Hand|hand|Hand is an everyday concrete noun with a fixed feminine gender. Body parts span all three genders: die Hand, der Fuß, das Bein. Remember die rechte Hand.
Karte|card|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die rote Karte.
Katze|cat|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die schwarze Katze.
Küche|kitchen|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die kleine Küche.
Lampe|lamp|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die helle Lampe.
Milch|milk|Milch is a substance word with a fixed feminine gender. Substance words can also be masculine, like der Kaffee, or neuter, like das Wasser.
Mutter|mother|This is the feminine noun for “mother.”
Nacht|night|Nacht has a fixed feminine gender. Its meaning offers little help in predicting the article. Learn it in the phrase die letzte Nacht.
Schule|school|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die neue Schule.
Schwester|sister|This is the feminine noun for “sister.”
Sonne|sun|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die warme Sonne.
Straße|street|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die breite Straße.
Tasche|bag|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die blaue Tasche.
Tochter|daughter|This is the feminine noun for “daughter.”
Tür|door|Tür has a fixed feminine gender. Its meaning offers little help in predicting the article. Learn it in the phrase die offene Tür.
Uhr|clock or watch|Uhr has a fixed feminine gender. Its meaning offers little help in predicting the article. Learn it in the phrase die kaputte Uhr.
Woche|week|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die nächste Woche.
`,
    das: `
Auto|car|Auto is short for das Automobil and keeps its article.
Bett|bed|Bett has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das weiche Bett.
Brot|bread|Bread is concrete and tangible. This word is neuter by convention, as in das frische Brot. Material and food nouns span all three genders.
Buch|book|Buch has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das dicke Buch.
Dorf|village|A village may contain many houses. Dorf names the place and has a fixed neuter gender. The phrase das kleine Dorf is a good memory cue.
Ei|egg|Ei has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das gekochte Ei.
Fahrrad|bicycle|The final part is das Rad. In a compound like this, that part determines the gender of the whole word, giving das Fahrrad.
Fenster|window|Fenster has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das offene Fenster.
Foto|photo|Foto is short for Fotografie, but the short form has its own gender. Learn it as das Foto.
Geld|money|Geld has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das ganze Geld.
Glas|drinking glass|Glas is neuter as a material and as a drinking vessel. Compare das klare Glas for the material and das leere Glas for the vessel.
Handy|mobile phone|Handy is neuter in German. Remember it in the phrase das neue Handy.
Haus|house|A house is concrete and touchable. Haus is neuter by convention, as in das alte Haus. Compounds such as das Krankenhaus inherit das from Haus.
Heft|notebook|Heft has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das blaue Heft.
Hotel|hotel|Hotel has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das kleine Hotel.
Jahr|year|Jahr has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das nächste Jahr.
Kind|child|Kind is grammatically neuter for any child. Gender belongs to the word itself, so das Kind applies to a boy or a girl. Remember das kleine Kind.
Land|country|Land has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das ganze Land.
Licht|light|Licht has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das helle Licht.
Mädchen|girl|The diminutive suffix -chen supplies neuter gender. That is why a word referring to a girl takes das in das Mädchen.
Messer|knife|Messer has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das scharfe Messer.
Obst|fruit|Obst groups different fruits under one word. Here the collective mnemonic fits: das Obst. Other collective words can be feminine or masculine, as in die Belegschaft and der Adel.
Salz|salt|Salz has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das grobe Salz.
Wasser|water|Wasser names a substance and has a fixed neuter gender. The related compound das Mineralwasser keeps that gender because Wasser is its final part.
Zimmer|room|Zimmer has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das freie Zimmer.
`,
  },
  A2: {
    der: `
Abfall|waste|Abfall can refer to waste as a whole and is masculine. Its collective meaning illustrates why the word form and the individual article matter. Remember der Abfall.
Anruf|phone call|Anruf belongs to the family of der Ruf. Remember der Anruf, like der Ruf.
Aufzug|elevator|Aufzug belongs to the family of der Zug. Remember der Aufzug, like der Zug.
Ausflug|outing|Ausflug belongs to the family of der Flug. Remember der Ausflug, like der Flug.
Ausgang|exit|Remember the family together: der Gang, der Eingang, der Ausgang.
Bäcker|baker|The masculine person ending -er names someone who does the action backen.
Balkon|balcony|Balkon has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der sonnige Balkon.
Besuch|visit|Besuch has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der kurze Besuch.
Bildschirm|screen|The final part is der Schirm. In a compound like this, that part determines the gender of the whole word, giving der Bildschirm.
Boden|floor or ground|Boden has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der saubere Boden.
Briefkasten|mailbox|The final part is der Kasten. In a compound like this, that part determines the gender of the whole word, giving der Briefkasten.
Drucker|printer|Drucker uses the common masculine -er ending for a device that performs an action, here drucken.
Eintritt|admission|Remember the family together: der Tritt, der Eintritt, der Auftritt.
Fahrplan|timetable|The final part is der Plan. In a compound like this, that part determines the gender of the whole word, giving der Fahrplan.
Flughafen|airport|The final part is der Hafen. In a compound like this, that part determines the gender of the whole word, giving der Flughafen.
Friseur|hairdresser|The masculine job title is der Friseur. The feminine form is die Friseurin.
Geldautomat|ATM|The final part is der Automat. In a compound like this, that part determines the gender of the whole word, giving der Geldautomat.
Geschmack|taste|Geschmack is related to schmecken and means taste or flavor. The letters Ge- also appear in nouns with other genders, such as die Geschichte. Remember der gute Geschmack.
Hausmeister|caretaker|The final part is der Meister. In a compound like this, that part determines the gender of the whole word, giving der Hausmeister.
Kühlschrank|refrigerator|The final part is der Schrank. In a compound like this, that part determines the gender of the whole word, giving der Kühlschrank.
Nachbar|neighbor|The masculine form is der Nachbar. The feminine form is die Nachbarin.
Regenschirm|umbrella|The final part is der Schirm. In a compound like this, that part determines the gender of the whole word, giving der Regenschirm.
Wasserkocher|kettle|The final part is der Kocher. In a compound like this, that part determines the gender of the whole word, giving der Wasserkocher.
Weg|path or way|Weg has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der kürzeste Weg.
Zeitpunkt|point in time|The final part is der Punkt. In a compound like this, that part determines the gender of the whole word, giving der Zeitpunkt.
`,
    die: `
Abfahrt|departure|Abfahrt follows die Fahrt. Remember die Fahrt, die Abfahrt and die Anfahrt together.
Ankunft|arrival|Remember this word family together: die Ankunft, die Herkunft and die Unterkunft.
Apotheke|pharmacy|Apotheke shares the feminine ending -thek(e) with die Bibliothek and die Mediathek.
Bäckerei|bakery|The suffix -erei makes this noun feminine. It often forms nouns for an activity or the place it happens.
Bibliothek|library|Bibliothek shares the feminine ending -thek with die Mediathek.
Decke|blanket or ceiling|The weak final -e is a useful clue for die. Decke keeps the same article whether it means a blanket or a ceiling. Remember die warme Decke.
Einladung|invitation|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Fahrkarte|ticket|The final part is die Karte. In a compound like this, that part determines the gender of the whole word, giving die Fahrkarte.
Feier|celebration|Feier has a fixed feminine gender. Its meaning offers little help in predicting the article. Learn it in the phrase die kleine Feier.
Fluggesellschaft|airline|The final part is die Gesellschaft. In a compound like this, that part determines the gender of the whole word, giving die Fluggesellschaft.
Gebühr|fee|Gebühr has a fixed feminine gender. Its meaning offers little help in predicting the article. Learn it in the phrase die monatliche Gebühr.
Gesundheit|health|The suffix -heit makes this noun feminine. It often turns a description into a noun for a quality or state.
Haltestelle|stop|The final part is die Stelle. In a compound like this, that part determines the gender of the whole word, giving die Haltestelle.
Heizung|heating|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Kreuzung|intersection|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Quittung|receipt|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Rechnung|bill or invoice|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Reise|trip|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die lange Reise.
Schublade|drawer|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die obere Schublade.
Speisekarte|menu|The final part is die Karte. In a compound like this, that part determines the gender of the whole word, giving die Speisekarte.
Treppe|stairs|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die steile Treppe.
Umleitung|detour|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Unterkunft|accommodation|Remember this word family together: die Unterkunft, die Ankunft and die Herkunft.
Wolke|cloud|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die dunkle Wolke.
Zahnbürste|toothbrush|The final part is die Bürste. In a compound like this, that part determines the gender of the whole word, giving die Zahnbürste.
`,
    das: `
Abendessen|dinner|The final part is das Essen. In a compound like this, that part determines the gender of the whole word, giving das Abendessen.
Angebot|offer|Remember the family together: das Gebot, das Angebot and das Verbot.
Besteck|cutlery|Besteck groups forks, knives and spoons under one word and takes das. The separate items have their own articles: die Gabel, das Messer and der Löffel.
Brötchen|bread roll|The suffix -chen makes this noun neuter. It forms diminutives and gives them das regardless of the original noun’s gender.
Datum|date|Latin-derived nouns in -um are typically neuter, as in das Datum and das Praktikum.
Erdgeschoss|ground floor|The final part is das Geschoss. In a compound like this, that part determines the gender of the whole word, giving das Erdgeschoss.
Fest|celebration|Fest has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das große Fest.
Feuer|fire|Feuer has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das offene Feuer.
Formular|form|Formular has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das ausgefüllte Formular.
Frühstück|breakfast|The final part is das Stück. In a compound like this, that part determines the gender of the whole word, giving das Frühstück.
Gebäude|building|Gebäude has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das alte Gebäude.
Gepäck|luggage|Gepäck is a Ge- collective for luggage. This word-formation pattern gives das, as in das Gebirge.
Geschirr|dishes|Geschirr groups plates, cups and other dishes under one word. It fits the neuter Ge- collective pattern, like das Gepäck. A single plate is der Teller.
Getränk|drink|Getränk comes from trinken. Learn the noun in the phrase das kalte Getränk.
Gewicht|weight|Gewicht has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das genaue Gewicht.
Kaufhaus|department store|The final part is das Haus. In a compound like this, that part determines the gender of the whole word, giving das Kaufhaus.
Konto|account|Konto has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das gemeinsame Konto.
Krankenhaus|hospital|The final part is das Haus. In a compound like this, that part determines the gender of the whole word, giving das Krankenhaus.
Medikament|medicine|Many loanwords with the ending -ment are neuter, like das Medikament and das Experiment.
Paket|parcel|Paket has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das schwere Paket.
Postamt|post office|The final part is das Amt. In a compound like this, that part determines the gender of the whole word, giving das Postamt.
Rezept|recipe or prescription|Rezept has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das neue Rezept.
Schwimmbad|swimming pool|The final part is das Bad. In a compound like this, that part determines the gender of the whole word, giving das Schwimmbad.
Sofa|sofa|Sofa has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das bequeme Sofa.
Theater|theater|Theater has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das alte Theater.
`,
  },
  B1: {
    der: `
Abschnitt|section|Remember the family together: der Schnitt, der Abschnitt and der Ausschnitt.
Antrag|application|Antrag is related to beantragen. Learn it in the phrase der schriftliche Antrag.
Aufenthalt|stay|Aufenthalt is related to sich aufhalten and means a stay. Use der Halt as a word-family cue. A stay is an event or period of time, and the noun itself is masculine: der kurze Aufenthalt.
Auftrag|assignment or order|Remember der Auftrag alongside der Antrag and der Beitrag. All three are masculine.
Ausdruck|expression or printout|Remember the family together: der Druck, der Ausdruck and der Eindruck.
Beitrag|contribution|Remember der Beitrag alongside der Antrag and der Auftrag. All three are masculine.
Bericht|report|Bericht has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der schriftliche Bericht.
Beweis|proof|Beweis is related to beweisen. Remember the phrase der eindeutige Beweis.
Bürgersteig|sidewalk|The final part is der Steig. In a compound like this, that part determines the gender of the whole word, giving der Bürgersteig.
Einfluss|influence|Einfluss belongs to the word family of der Fluss. Remember der Einfluss, like der Fluss.
Eindruck|impression|The final member is der Druck, and Eindruck keeps its masculine gender. An impression is abstract, so the word family is the stronger clue. Remember der erste Eindruck.
Erfolg|success|Erfolg belongs to the family of folgen. Remember der Erfolg alongside die Folge, which has its own article.
Feierabend|end of the workday|The final part is der Abend. In a compound like this, that part determines the gender of the whole word, giving der Feierabend.
Fortschritt|progress|The final part is der Schritt. In a compound like this, that part determines the gender of the whole word, giving der Fortschritt.
Hinweis|hint or notice|Hinweis comes from hinweisen. Learn it in the phrase der wichtige Hinweis.
Inhalt|content|Inhalt has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der genaue Inhalt.
Lärm|noise|Lärm historically developed from a shortened form of der Alarm. That gives you a word-family cue. Sounds span all three genders: der Lärm, die Musik, das Geräusch.
Lebenslauf|CV|The final part is der Lauf. In a compound like this, that part determines the gender of the whole word, giving der Lebenslauf.
Mangel|shortage or deficiency|Mangel has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der akute Mangel.
Rabatt|discount|Rabatt has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der volle Rabatt.
Ratschlag|piece of advice|The final part is der Schlag. In a compound like this, that part determines the gender of the whole word, giving der Ratschlag.
Teilnehmer|participant|The masculine person ending -er names someone who does the action teilnehmen.
Umzug|house move|Umzug belongs to the word family of der Zug. Remember der Umzug, like der Zug.
Vergleich|comparison|Vergleich is formed from vergleichen. Remember the phrase der direkte Vergleich.
Vertrag|contract|Remember der Vertrag alongside der Antrag and der Auftrag. All three are masculine.
`,
    die: `
Abteilung|department|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Änderung|change|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Anleitung|instructions|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Anmeldung|registration|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Ausbildung|vocational training|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Auskunft|information|Remember this word family together: die Auskunft, die Ankunft and die Herkunft.
Bedingung|condition|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Behörde|authority|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die zuständige Behörde.
Beschwerde|complaint|The weak final -e sound is a common clue for die. Words such as der Käse show that the clue has exceptions. Remember die schriftliche Beschwerde.
Bewerbung|job application|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Einrichtung|facility or furnishings|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Entscheidung|decision|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Erfahrung|experience|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Erlaubnis|permission|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as die Erlaubnis.
Gewohnheit|habit|The suffix -heit makes this noun feminine. It often turns a description into a noun for a quality or state.
Herausforderung|challenge|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Kenntnis|knowledge|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as die Kenntnis.
Lösung|solution|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Maßnahme|measure|Use the shared ending -nahme as a memory cue: die Maßnahme, die Einnahme and die Aufnahme.
Meinung|opinion|The verb meinen means to think or hold an opinion. The suffix -ung forms die Meinung and determines its gender. Its abstract meaning fits the broader classroom mnemonic.
Nachbarschaft|neighborhood|The suffix -schaft gives die. Nachbarschaft can describe a neighborhood or a community of neighbors, so it is also a good example of a collective idea with die.
Reihenfolge|order or sequence|The final part is die Folge. In a compound like this, that part determines the gender of the whole word, giving die Reihenfolge.
Überschrift|heading|Überschrift takes die, like die Schrift and die Unterschrift.
Veranstaltung|event|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Verspätung|delay|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
`,
    das: `
Abenteuer|adventure|Abenteuer has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das große Abenteuer.
Abitur|school-leaving qualification|Abitur has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das bestandene Abitur.
Arbeitszeugnis|employment reference|The final part is das Zeugnis. In a compound like this, that part determines the gender of the whole word, giving das Arbeitszeugnis.
Ausland|foreign countries|Ausland takes das from its final part, das Land.
Beispiel|example|Beispiel ends in Spiel. Use das Spiel as a memory cue for das Beispiel.
Erlebnis|experience|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as das Erlebnis.
Ergebnis|result|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as das Ergebnis.
Experiment|experiment|Many loanwords with the ending -ment are neuter, like das Experiment and das Medikament.
Gedicht|poem|Gedicht is related to dichten. Remember das Gedicht alongside das Lied.
Gefühl|feeling|Gefühl is related to fühlen. Learn it in the phrase das gute Gefühl.
Geräusch|sound|Geräusch is neuter and names a sound. The Ge- shape can occur in neuter words with several kinds of meaning. Learn das leise Geräusch as a unit.
Gesetz|law|Gesetz has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das neue Gesetz.
Gespräch|conversation|Gespräch is related to sprechen. Remember the neuter phrase das kurze Gespräch.
Gewitter|thunderstorm|Gewitter is neuter and names a weather event. A cluster of lightning and thunder fits the collective mnemonic as a memory aid. Learn das schwere Gewitter alongside der Donner and der Blitz.
Hindernis|obstacle|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as das Hindernis.
Interesse|interest|Interesse has the weak final -e associated with many feminine nouns, yet this established noun takes das. Remember das große Interesse.
Klima|climate|Several Greek-derived nouns in -ma are neuter, including das Klima, das Thema and das Drama.
Missverständnis|misunderstanding|Missverständnis keeps the gender of das Verständnis.
Praktikum|internship|Latin-derived nouns in -um are typically neuter, as in das Praktikum and das Studium.
Publikum|audience|Publikum refers to an audience and fits the neuter collective mnemonic. Its Latin -um ending is a useful clue too, as in das Studium and das Museum.
Seminar|seminar|Seminar has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das nächste Seminar.
Täschchen|small bag|The suffix -chen makes this noun neuter. It forms diminutives and gives them das regardless of the original noun’s gender.
Treffen|meeting|This is the infinitive treffen used as a noun. Nominalized infinitives take das.
Verhalten|behavior|This is the infinitive sich verhalten used as a noun. Nominalized infinitives take das.
Werkzeug|tool|The final part is das Zeug. In a compound like this, that part determines the gender of the whole word, giving das Werkzeug.
`,
  },
  B2: {
    der: `
Abschluss|completion or qualification|Remember the family together: der Schluss, der Abschluss and der Beschluss.
Anspruch|claim or entitlement|Remember the family together: der Spruch, der Anspruch and der Widerspruch.
Anteil|share or proportion|In the sense of a share or proportion, use der Anteil. The related noun is der Teil when it means a portion.
Antrieb|drive or motivation|Remember the family together: der Trieb, der Antrieb and der Betrieb.
Anwalt|lawyer|The masculine job title is der Anwalt. The feminine form is die Anwältin.
Aufwand|effort or expense|Aufwand has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der hohe Aufwand.
Ausgleich|compensation or balance|Ausgleich comes from ausgleichen. Remember the phrase der finanzielle Ausgleich.
Befund|finding|Befund is related to befinden. Use der Fund as a memory cue for der Befund.
Begriff|term or concept|Begriff is related to begreifen. Use der Griff as a memory cue for der Begriff.
Durchbruch|breakthrough|Remember the family together: der Bruch, der Durchbruch and der Ausbruch.
Durchschnitt|average|Remember the family together: der Schnitt, der Durchschnitt and der Abschnitt.
Eingriff|intervention|Remember the family together: der Griff, der Eingriff and der Zugriff.
Einsatz|deployment or commitment|Einsatz comes from einsetzen and can mean deployment, use or commitment. These are actions or ideas. The masculine form is easy to remember in der Einsatz der Feuerwehr.
Einwand|objection|Einwand comes from einwenden. Learn it in the phrase der berechtigte Einwand.
Entwurf|draft|Entwurf comes from entwerfen. Use der Wurf as a memory cue for der Entwurf.
Ertrag|yield or return|Remember der Ertrag alongside der Betrag and der Beitrag. All three are masculine.
Grundsatz|principle|The final part is der Satz. In a compound like this, that part determines the gender of the whole word, giving der Grundsatz.
Handel|trade|Handel is related to handeln and means trade or commerce. Its -el ending fits a common masculine tendency, as in der Wandel. The full infinitive used as a noun gives das Handeln.
Haushalt|household or budget|Haushalt can mean a household or a budget. A household may include several people, and the noun is masculine. Remember der private Haushalt.
Nachweis|proof or documentation|Nachweis comes from nachweisen. Remember der Nachweis alongside der Beweis.
Rahmen|frame or framework|Rahmen has a fixed masculine gender. Its meaning offers little help in predicting the article. Learn it in the phrase der rechtliche Rahmen.
Rückgang|decline|Rückgang takes der, like der Gang and der Ausgang.
Schwerpunkt|main focus|The final part is der Punkt. In a compound like this, that part determines the gender of the whole word, giving der Schwerpunkt.
Verlauf|course or progression|Verlauf comes from verlaufen. Use der Lauf as a memory cue for der Verlauf.
Zusammenhang|connection or context|Zusammenhang comes from zusammenhängen. Remember the phrase der direkte Zusammenhang.
`,
    die: `
Abhängigkeit|dependence|The suffix -keit makes this noun feminine. It often turns an adjective into a noun for a quality or state.
Absicht|intention|Remember die Absicht alongside die Sicht and die Aussicht.
Anerkennung|recognition|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Anforderung|requirement|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Auffassung|view or interpretation|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Auswirkung|effect or impact|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Begeisterung|enthusiasm|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Belastung|burden or strain|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Bereitschaft|willingness|The suffix -schaft makes this noun feminine. It can form nouns for a group, relationship or condition.
Chancengleichheit|equal opportunity|The final part is die Gleichheit. In a compound like this, that part determines the gender of the whole word, giving die Chancengleichheit.
Darstellung|representation|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Einstellung|attitude or setting|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Entlastung|relief|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Erkenntnis|insight|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as die Erkenntnis.
Förderung|support or funding|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Grundlage|basis|The final part is die Lage. In a compound like this, that part determines the gender of the whole word, giving die Grundlage.
Herkunft|origin|Remember this word family together: die Herkunft, die Ankunft and die Unterkunft.
Kündigungsfrist|notice period|The final part is die Frist. In a compound like this, that part determines the gender of the whole word, giving die Kündigungsfrist.
Nachfrage|demand|Nachfrage takes die, like die Frage and die Rückfrage.
Rücksicht|consideration|Rücksicht takes die, like die Sicht and die Vorsicht.
Selbstständigkeit|self-employment or independence|The suffix -keit makes this noun feminine. It often turns an adjective into a noun for a quality or state.
Überzeugung|conviction|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Verantwortung|responsibility|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Voraussetzung|prerequisite|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
Wahrnehmung|perception|The suffix -ung makes this noun feminine. It often turns a verb into a noun for a process, event or result.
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
Ereignis|event or occurrence|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as das Ereignis.
Erscheinungsbild|appearance|The final part is das Bild. In a compound like this, that part determines the gender of the whole word, giving das Erscheinungsbild.
Gebiet|area or territory|Gebiet has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das betroffene Gebiet.
Gegenteil|opposite|Gegenteil has its own article. Learn it in the phrase genau das Gegenteil.
Gleichgewicht|balance|The final part is das Gewicht. In a compound like this, that part determines the gender of the whole word, giving das Gleichgewicht.
Gutachten|expert report|Gutachten has the form of the verb gutachten and is neuter. Remember das medizinische Gutachten.
Merkmal|feature or characteristic|The final part is das Mal. In a compound like this, that part determines the gender of the whole word, giving das Merkmal.
Netzwerk|network|The final part is das Werk. In a compound like this, that part determines the gender of the whole word, giving das Netzwerk.
Potenzial|potential|Potenzial has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das volle Potenzial.
Recht|right or law|Recht in the sense of a right or law is an abstract noun with neuter gender. Learn das gleiche Recht as a unit.
Risiko|risk|Risiko has a fixed neuter gender. Its meaning offers little help in predicting the article. Learn it in the phrase das größte Risiko.
Schicksal|fate|Fate is an abstract idea, and Schicksal has a fixed neuter gender. Remember das gemeinsame Schicksal.
Urteil|judgment or verdict|A judgment or verdict is a result, and Urteil has a fixed neuter gender. Remember das endgültige Urteil.
Verfahren|procedure|A procedure is an abstract way of doing something. Verfahren comes from the infinitive verfahren (“to proceed”). When an infinitive is used as a noun, it takes das, as in vorgehen → das Vorgehen. Similar meanings can have other articles: die Methode, der Ablauf.
Verhältnis|relationship or ratio|The suffix -nis often forms abstract nouns, with both feminine and neuter examples such as die Kenntnis and das Erlebnis. Learn this one as das Verhältnis.
Vorhaben|plan or undertaking|The verb vorhaben means to intend or plan. The identical infinitive can be used as a noun, and that construction gives das Vorhaben.
Wissen|knowledge|Wissen is the verb wissen used as a noun, so it takes das. Knowledge is abstract, and the infinitive form supplies the decisive clue.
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
