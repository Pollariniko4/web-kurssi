Ensivaikutelma on sellainen että: Sivusto on selkeästi Kauhavalla toimivan Autokorjaamo Hakolan verkkosivu, joka on suunnattu henkilö-, paketti- ja maatalousajoneuvojen omistajille. Yleisilme on tumma ja retrohenkinen.

# Vertaistestiraportti: e2nzwnmp2k

* **Koodi:** e2nzwnmp2k
* **Päivämäärä:** 13.12.2026
* **Laite ja selain:** [pc, Windows 11]

## Tehtävä 1: Ensivilkaisu (ennen mitään muuta)
Sivusto on selkeästi Kauhavalla toimivan autokorjaamon verkkosivu, joka on suunnattu henkilö-, paketti- ja maatalousajoneuvojen omistajille. Yleisilme on omaperäinen ja retrohenkinen, sillä se muistuttaa vanhoja mediasoittimia (kuten Winampia) ikkunoiden oikean yläkulman `_ □ ×` -kuvakkeiden sekä yläpalkin *Hakola FM* -soittimen ansiosta. Tärkeimmät tiedot, kuten puhelinnumero, osoite, aukioloajat ja *Tilaa huolto* -painike, löytyvät heti etusivulta ilman vierittämistä. Tumman taustan ja keltaisten korostusvärien kontrasti tekee sivusta helposti silmäiltävän.

## Tehtävät 2–5

### Tehtävä 2: [Kirjaa tehtävän 2 nimi/aihe, esim. Palvelun ja hinnan etsiminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 35 sek]
* **Mitä tapahtui:** Klikkasin ylävalikosta *Palvelut* (tai etusivun *Katso palvelut ja hinnat* -linkkiä). Sivulta löytyi selkeä *Hinnasto (sis. alv)* -taulukko sekä hakukenttä (*Hae palvelua*) ja suodattimet (*Hintaan sisältyy*, *Järjestä*). Palvelun hinta, kesto ja hintaan sisältyvät toimenpiteet löytyivät nopeasti.

### Tehtävä 3: [Kirjaa tehtävän 3 nimi/aihe, esim. Aukioloaikojen ja osoitteen tarkistaminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 20 sek]
* **Mitä tapahtui:** Osoite ja perusaukioloajat näkyivät suoraan etusivulla. Klikkasin myös *Ota yhteyttä* -sivulle, jonka alaosassa olevasta *Aukioloajat*-laatikosta löytyivät tarkemmat tiedot sekä poikkeukselliset sulkemispäivät.

### Tehtävä 4: [Kirjaa tehtävän 4 nimi/aihe, esim. Yrityksen taustatietojen ja huoltoprosessin selvittäminen]
* **Tulos:** Onnistui
* **Aika:** [ 0 min 30 sek]
* **Mitä tapahtui:** Avasin ylävalikosta *Meistä*-sivun. Sivulla oli kaksi selkeää osiota: lyhyt esittely perheyrityksestä sekä numeroitu 3-vaiheinen ohje (*Näin pääset huoltoon*) ja suora *Tee huoltopyyntö* -painike.

### Tehtävä 5: [Kirjaa tehtävän 5 nimi/aihe, esim. Huoltopyynnön lähettäminen lomakkeella]
* **Tulos:** Onnistui
* **Aika:** [ 1 min 15 sek]
* **Mitä tapahtui:** Siirryin lomakkeelle yläpalkin *Tilaa huolto* -painikkeesta. Täytin pakolliset kentät (*Rekisterinumero*, *Ajoneuvo*, *Vian kuvaus*, *Nimi*, *Puhelinnumero* ja *Toivottu päivä*) ja lähetin lomakkeen.

## Löydökset (vakavin ensin, heuristinen arviointi + testaus)

### 1. Epäjohdonmukaisuus käyttöliittymäelementeissä (ikkunapainikkeet ja etusivun laatikot)
* **Kuvaus:** Jokaisen sisältölaatikon oikeassa yläkulmassa on ikkunanhallintaa muistuttavat `_ □ ×` -kuvakkeet. Käyttäjä olettaa niiden pienentävän, suurentavan tai sulkevan osion, mutta ne ovat visuaalisia koristeita eivätkä toimi ikkunapainikkeina (rikkoo yhdenmukaisuuden ja standardien heuristiikkaa). Lisäksi etusivun *Mitä teemme* -osion laatikot (`» Määräaikaishuollot` jne.) näyttävät klikattavilta painikkeilta, mutta niissä ei ole selkeää osoitusta siitä, minne ne johtavat tai ovatko ne staattisia.
* **Todiste:** Näkyy jokaisen sivun sisältölaatikoiden yläkulmissa (esim. *Huollot ja korjaukset Kauhavalla*, *Palvelut ja hinnat*, *Huoltopyyntö*) sekä etusivun *Mitä teemme* -osiossa.

### 2. Liikkuva uutisbanneri (marquee) heikentää luettavuutta ja keskittymistä
* **Kuvaus:** Ylävalikon alapuolella kulkee jatkuvasti vaakasuunnassa liikkuva tekstinauha (*"★ Huoltopyynnöt nyt myös verkossa! ★ Soitamme takaisin..."*). Liikkuva teksti voi häiritä lukemista muilla sivuilla (kuten hinnastoa tai lomaketta täyttäessä), ja teksti katkeaa kesken ruudun reunassa ilman mahdollisuutta pysäyttää liikettä.
* **Todiste:** Esiintyy navigaatiopalkin alapuolella kaikilla sivuilla (esim. *Palvelut ja hinnat* -sivulla teksti näkyy katkeavana muodossa *"ttiautot ja maatalousajoneuvot ★"*).

### 3. Huoltopyyntölomakkeen päivämääräkentän rajoitukset ja virheenesto
* **Kuvaus:** *Ota yhteyttä* -sivun huoltopyyntölomakkeessa *Toivottu päivä* -kentän alla ohjeistetaan: *"Arkipäivä. Lauantai sopimuksen mukaan, sunnuntaisin suljettu"*, ja sivun alalaidassa mainitaan poikkeukselliset sulkemispäivät (esim. 17.12.2026). Käyttäjän on itse muistettava tarkistaa nämä päivät alalaidasta, koska päivämäärävalitsin ei suoraan estä tai varoita suljetuista päivistä lomaketta täytettäessä.
* **Todiste:** *Ota yhteyttä* -sivun *Huoltopyyntö*-lomakkeen kenttä *Toivottu päivä \** verrattuna sivun alaosan *Aukioloajat*-laatikon poikkeuspäiviin.

### 4. Yläpalkin soittimen (*Hakola FM*) tarkoitus ja saavutettavuus
* **Kuvaus:** Yläpalkissa on mediasoittimen näköinen elementti (*Hakola FM*, play/stop-painikkeet ja äänenvoimakkuussäädin), jonka tarkoitus autokorjaamon sivustolla jää aluksi epäselväksi ja voi viedä huomiota tärkeältä *Tilaa huolto* -toiminnolta.
* **Todiste:** Yläpalkin keskiosa puhelinnumeron ja *Vaalea tila* -painikkeen välissä.

## Mikä toimi hyvin
* **Selkeä informaatioarkkitehtuuri ja nopea tiedon löytyminen:** Tärkeimmät tiedot (puhelinnumero, osoite, aukioloajat ja ajanvaraus) ovat välittömästi näkyvissä etusivulla ja yläpalkissa.
* **Hinnaston suodatus ja läpinäkyvyys:** *Palvelut ja hinnat* -sivun hakutoiminto, hintaan sisältyvien töiden erittely sekä arvioitu kesto tekevät palveluiden vertailusta todella helppoa.
* **Teemanvaihto ja kontrasti:** Sivustolla on selkeä *Vaalea tila* -painike yläkulmassa, ja tumman tilan värimaailma erottaa toimintakehotteet (keltaiset *Tilaa huolto* / *Tee huoltopyyntö* -painikkeet) erinomaisesti.
* **Selkeä lomakeohjeistus:** Huoltopyyntölomakkeessa pakolliset kentät on merkitty selkeästi tähdellä (`*`) ja esimerkkitekstit (kuten `ABC-123`) ohjaavat täyttämistä.
