# Vertaistestiraportti: ubemq8a0zk

* **Koodi:** ubemq8a0zk
* **Päivämäärä:** 13.12.2026
* **Laite ja selain:** [Pc Windows 11]

## Tehtävä 1: Ensivilkaisu (ennen mitään muuta)
Sivusto on Alajärvellä toimivan Autokoulu Ajokaistan verkkosivu, joka on suunnattu henkilöauto-, moottoripyörä- ja traktoriajokorttia hankkiville. Yleisilme on moderni, rauhallinen ja selkeä: tummanharmaa tausta yhdistettynä turkoosiin korostusväriin toimii visuaalisesti hyvin. Etusivulta käy heti ilmi sivuston tarkoitus (*"Matka kohti omaa ajokorttia alkaa tästä"*), tarjottavat ajokorttiluokat (B, A, T) sekä selkeät toimintakehotteet (*Tutustu kursseihin* ja *Ilmoittaudu mukaan*).

## Tehtävät 2–5

### Tehtävä 2: [Kirjaa tehtävän 2 nimi/aihe, esim. Tulevien kurssien ja hintojen etsiminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 40 sek]
* **Mitä tapahtui:** Klikkasin ylävalikosta *Kurssit* (tai etusivun *Tutustu kursseihin* -painiketta). Sivulle latautui lista tulevista kursseista korttinäkymänä, josta näki ajokorttiluokan, alkamispäivän, vapaat paikat ja hinnan. Yläpuolella olevasta pudotusvalikosta kursseja pystyi rajaamaan ajokorttiluokan mukaan.

### Tehtävä 3: [Kirjaa tehtävän 3 nimi/aihe, esim. Ilmoittautuminen valitulle kurssille]
* **Tulos:** Onnistui
* **Aika:** [ 1 min 10 sek]
* **Mitä tapahtui:** Klikkasin kurssikortin *Ilmoittaudu kurssille* -painiketta (tai ylävalikon *Ilmoittaudu*-linkkiä). Sivulla avautui kaksiosainen lomake (*1. Henkilötiedot* ja *2. Kurssin valinta*), jonka täytin ja lähetin.

### Tehtävä 4: [Kirjaa tehtävän 4 nimi/aihe, esim. Autokoulun osoitteen ja aukioloaikojen etsiminen]
* **Tulos:** Onnistui vaikeuksien kautta
* **Aika:** [ 0 min 55 sek]
* **Mitä tapahtui:** Etsin osoitetta ja aukioloaikoja ensin *Yhteystiedot*-sivulta, jossa olikin vain yhteydenottolomake sekä maininta paikkakunnasta (Alajärvi), mutta ei katuosoitetta eikä aukioloaikoja. Nämä tiedot löytyivät lopulta *Kurssit*-sivun yläosasta.

### Tehtävä 5: [Kirjaa tehtävän 5 nimi/aihe, esim. Yhteydenottopyynnön lähettäminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 45 sek]
* **Mitä tapahtui:** Siirryin ylävalikon *Yhteystiedot*-sivulle, täytin *Ota yhteyttä* -lomakkeen (*Nimi*, *Sähköposti*, *Aihe*, *Viesti*) ja klikkasin *Lähetä viesti* -painiketta.

## Löydökset (vakavin ensin, heuristinen arviointi + testaus)

### 1. Osoite- ja aukiolotiedot puuttuvat Yhteystiedot-sivulta
* **Kuvaus:** Käyttäjä olettaa löytävänsä katuosoitteen, puhelinnumeron ja aukioloajat *Yhteystiedot*-sivulta, mutta siellä on vain yhteydenottolomake ja kolme yleistä tietolaatikkoa (joista *01 Sijainti* kertoo vain paikkakunnan Alajärvi). Sen sijaan tarkka katuosoite (*Keskustie 15, 62900 Alajärvi*) ja aukioloajat (*ma–to 12:00–16:00*) on sijoitettu yllättäen *Kurssit*-sivun yläosaan.
* **Todiste:** *Yhteystiedot*-sivun *01 Sijainti* -laatikko verrattuna *Kurssit*-sivun *Autokoulu Ajokaista* -tieto-osioon.

### 2. Täynnä oleville kursseille voi silti klikata "Ilmoittaudu kurssille" (virheenesto)
* **Kuvaus:** *Kurssit*-sivulla osassa kursseista lukee *Vapaat paikat: 0* (esim. Moottoripyörä (A) 2027-03-02 ja Traktori (T) 2027-03-26), mutta niiden alla on edelleen aktiivinen *Ilmoittaudu kurssille* -painike ilman mainintaa jonotuspaikasta tai siitä, että kurssi on täynnä.
* **Todiste:** *Kurssit*-sivun alaosan kurssikortit (*Moottoripyörä (A)* ja *Traktori (T)*), joissa vapaiden paikkojen määrä on 0.

### 3. Etusivun toissijaisen painikkeen heikko kontrasti ("Ilmoittaudu mukaan")
* **Kuvaus:** Etusivun yläosan hero-osiossa turkoosilla taustalla olevan *Ilmoittaudu mukaan* -painikkeen tumma teksti sulautuu melko voimakkaasti painikkeen läpinäkyvään/tummaan taustaan, mikä heikentää tekstin erottuvuutta ja saavutettavuutta verrattuna viereiseen *Tutustu kursseihin* -painikkeeseen.
* **Todiste:** Etusivun yläosan hero-osio tekstin *"Me autamme sinua matkalla kohti uusia vapauksia liikenteessä."* alapuolella.

### 4. Kaksivaiheinen ilmoittautuminen vaatii erillisen kurssivalinnan lomakkeella
* **Kuvaus:** Jos käyttäjä klikkaa tietyn kurssikortin *Ilmoittaudu kurssille* -painiketta *Kurssit*-sivulla, hän siirtyy *Ilmoittaudu*-sivulle, jossa kurssi täytyy valita uudelleen *Valitse haluamasi kurssi* -pudotusvalikosta (olettaen, ettei valinta esitäyty automaattisesti). Lisäksi *Yhteystiedot*-sivun lomakkeesta puuttuvat pakollisten kenttien merkinnät (`*`), toisin kuin *Ilmoittaudu*-lomakkeessa.
* **Todiste:** *Ilmoittaudu*-sivun *2. Kurssin valinta* -pudotusvalikko sekä *Yhteystiedot*-sivun *Ota yhteyttä* -lomake.

## Mikä toimi hyvin
* **Selkeä ja rauhallinen visuaalinen ilme:** Sivuston värimaailma, typografia ja korttipohjainen asettelu tekevät sisällöstä helposti lähestyttävää ja luettavaa.
* **Kurssien suodatus ja selkeät tiedot:** *Kurssit*-sivun ajokorttiluokkasuodatin sekä kurssikorttien yhtenäinen rakenne (luokka, alkamispäivä, vapaat paikat, hinta) auttavat vertailemaan vaihtoehtoja nopeasti.
* **Hyvin jäsennelty ilmoittautumislomake:** *Ilmoittaudu*-sivun lomake on jaettu loogisesti kahteen osaan (*1. Henkilötiedot* ja *2. Kurssin valinta*), pakolliset kentät on merkitty selkeästi tähdellä (`*`) ja esimerkkitekstit helpottavat täyttämistä.
* **Johdonmukainen navigaatio:** Yläpalkin valikko pysyy samana kaikilla sivuilla ja sivujen alaosassa on selkeät siirtymäpainikkeet seuraavaan vaiheeseen (esim. *Siirry ilmoittautumaan*).
