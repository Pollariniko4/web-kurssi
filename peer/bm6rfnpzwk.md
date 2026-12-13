# Vertaistestiraportti: bm6rfnpzwk

* **Koodi:** bm6rfnpzwk
* **Päivämäärä:** 13.12.2026
* **Laite ja selain:** [Pc windows 11]

## Tehtävä 1: Ensivilkaisu (ennen mitään muuta)
Sivusto on hyvin pelkistetty ja huumorilla höystetty autokorjaamon verkkosivu, joka käyttää tummanvihreää/mustaa taustaa ja retrohenkistä konekirjoitusfonttia (monospace). Etusivulla on vain yksinkertainen navigaatiopalkki, otsikko *"Autokorjaamo Hakola"* sekä itse piirretty, meemityylinen kuva mekaanikosta kuvatekstillä *"Kuva by minä (ei AI)"*. Sivusto on erittäin minimalistinen, mutta etusivulta puuttuvat täysin yrityksen perustiedot, kuten sijainti, yhteystiedot tai palvelukuvaus.

## Tehtävät 2–5

### Tehtävä 2: [Kirjaa tehtävän 2 nimi/aihe, esim. Palveluiden ja hintojen etsiminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 25 sek]
* **Mitä tapahtui:** Klikkasin ylävalikosta *Palvelut*. Sivulla avautui luettelomainen hinnasto, josta näki palvelun nimen, alkaen-hinnan ja arvioidun keston. Sivulla pystyi myös hakemaan palveluita hakukentällä ja järjestämään listaa pudotusvalikosta.

### Tehtävä 3: [Kirjaa tehtävän 3 nimi/aihe, esim. Korjaamon osoitteen ja aukioloaikojen etsiminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 35 sek]
* **Mitä tapahtui:** Koska etusivulla ei ollut osoitetta eikä aukioloaikoja, klikkasin ylävalikosta *Yhteystiedot*. Sieltä löytyivät heti otsikon *Huoltopyyntö* alta aukioloajat, katuosoite sekä poikkeukselliset sulkemispäivät.

### Tehtävä 4: [Kirjaa tehtävän 4 nimi/aihe, esim. Yrityksen taustatietojen selvittäminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 15 sek]
* **Mitä tapahtui:** Klikkasin ylävalikosta *Meistä*, josta löytyi lyhyt kahden lauseen kuvaus Kauhavalla toimivasta perheyrityksestä.

### Tehtävä 5: [Kirjaa tehtävän 5 nimi/aihe, esim. Huoltopyynnön lähettäminen]
* **Tulos:** Onnistui
* **Aika:** [ 1 min 05 sek]
* **Mitä tapahtui:** Siirryin *Yhteystiedot*-sivulle, täytin *Huoltopyyntö*-lomakkeen kentät (*Rekisterinumero*, *Vian kuvaus*, *Nimi*, *Puhelinnumero* ja *Toivottu päivä*) ja klikkasin *Tallenna huoltopyyntö* -painiketta.

## Löydökset (vakavin ensin, heuristinen arviointi + testaus)

### 1. Puutteelliset yhteystiedot ja sivuotsikot (selaimen välilehden nimi ja puhelinnumero)
* **Kuvaus:** *Yhteystiedot*-sivulla on katuosoite ja aukioloajat, mutta yrityksen oma puhelinnumero ja sähköpostiosoite puuttuvat kokonaan – asiakas ei siis voi soittaa korjaamolle kiireellisissä asioissa, vaan ainoa tapa ottaa yhteyttä on lomake. Lisäksi sivun HTML-otsikko (`<title>`) on jäänyt oletusmuotoon *"Page title"*, mikä heikentää sivun tunnistettavuutta välilehdissä ja hakutuloksissa.
* **Todiste:** *Yhteystiedot*-sivun yläosan yhteystietorivi (*"Autokorjaamo Hakola · Aukioloajat: ... · Teollisuustie 8, 62200 Kauhava"*) sekä sivun `<title>`-elementti (*"Page title"*).

### 2. Etusivulta puuttuvat keskeiset tiedot ja toimintakehotteet (CTA)
* **Kuvaus:** Etusivulla on vain otsikko ja suuri kuva ilman mitään selitystä siitä, mitä yritys tekee, missä se sijaitsee tai miten huollon voi varata. Käyttäjän täytyy itse arvata klikata ylävalikon linkkejä löytääkseen perustiedot.
* **Todiste:** Etusivu (`index.html`), jossa on navigaation lisäksi vain `<h1>`-otsikko ja `<img>`-kuva kuvateksteineen.

### 3. Lomakkeesta puuttuvat pakollisten kenttien merkinnät ja virheenesto
* **Kuvaus:** *Yhteystiedot*-sivun *Huoltopyyntö*-lomakkeessa ei ole kerrottu, mitkä kentät ovat pakollisia (ei tähtiä `*` eikä ohjetekstiä). Lisäksi lomakkeen yläpuolella listataan suljetut poikkeuspäivät (17.12., 22.12., 25.12., 26.12.2026) sekä sunnuntait, mutta *Toivottu päivä* -kentässä ei ohjeisteta tästä erikseen.
* **Todiste:** *Yhteystiedot*-sivun *Huoltopyyntö*-lomake (*Rekisterinumero*, *Vian kuvaus*, *Nimi*, *Puhelinnumero*, *Toivottu päivä*).

### 4. Epäjohdonmukainen navigaatio ja sivun otsikointi Yhteystiedot-sivulla
* **Kuvaus:** Ylävalikossa linkin nimi on *Yhteystiedot*, mutta sivulle siirryttäessä pääotsikkona on *Huoltopyyntö*. Lisäksi sivuilta puuttuu selkeä visuaalinen merkintä siitä, millä sivulla käyttäjä kulloinkin on (aktiivisen valikkolinkin korostus).
* **Todiste:** Ylävalikon linkki *Yhteystiedot* vs. kyseisen sivun pääotsikko *Huoltopyyntö*.

## Mikä toimi hyvin
* **Nopea ja selkeä palveluhaku:** *Palvelut*-sivun hakukenttä, järjestysvalikko sekä näkyvä laskuri (*"Näytetään 9 / 9 palvelua"*) tekevät sopivan huollon ja hinta-arvion löytämisestä erittäin vaivatonta.
* **Hyvä tekstin luettavuus ja kontrasti:** Tumman taustan ja vaalean tekstin kontrasti on selkeä, ja sivusto on täysin vailla häiritseviä animaatioita tai ponnahdusikkunoita.
* **Yksinkertainen ja kevyt rakenne:** Sivut latautuvat välittömästi ja navigaatio pysyy identtisenä kaikilla sivuilla.
* **Selkeät esimerkkitekstit lomakkeessa:** Esimerkiksi *Rekisterinumero*-kentän paikkamerkki (`ABC-123`) ja *Toivottu päivä* -kentän päivämäärävalitsin helpottavat lomakkeen täyttämistä.


