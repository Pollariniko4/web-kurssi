Luovutusdokumentti (Handover) – Pohjanpiha Festival


1. Projektin yleiskuvaus

• Sivusto: Pohjanpiha Festival (kesäfestivaali Alavudella)
• Julkinen osoite (GitHub Pages): https://pollariniko4.github.io/web-kurssi/
• Repositorio: https://github.com/Pollariniko4/web-kurssi
• Sivurakenne:
	• index.html – Etusivu ja johdanto festivaaliin
	• about.html – Festivaalialue ja esteettömyystiedot
	• listing.html – Esiintyjät, lavakohtainen aikataulu sekä haku- ja suodatustoiminnot
	• contact.html – Lippuhinnat (popover-ikkuna) ja yhteydenottolomake
	• 404.html – Mukautettu virhesivu

2. Käytettävyys- ja saavutettavuustestien pohjalta tehdyt korjaukset

Vertaisarviointien (9.12.2026 ja 13.12.2026) sekä saavutettavuusauditoinnin (a11y.md) pohjalta sivustoon tehtiin seuraavat korjaukset:

1. Rajapintahaun ja esiintyjälistan toiminta (listing.html, script.js)

• Löydös testeissä (vakavuus 4): Esiintyjät eivät latautuneet lainkaan 404-virheen vuoksi, sivu jäi latausviestiin tai näytti harhaanjohtavasti "Näytetään 0 / 0 esiintyjää", ja virhetilanteissa haku yritti uudelleen liian monta kertaa.
• Tehty korjaus: Korjattu rajapintaosoite (API_BASE), lisätty virheenkäsittely niin, että vain ruuhkatilanne (429) yritetään uudelleen ja palvelinvirheet (500) näytetään käyttäjälle viiveettä. Esiintyjät kuvineen, lavoineen ja aikatauluineen latautuvat nyt suoraan ruudulle (Näytetään 20 / 30 esiintyjää.), ja sivutus ("Näytä lisää esiintyjiä") toimii.

2. Yhteydenottolomakkeen palaute, validointi ja saavutettavuus (contact.html, script.js, style.css)

• Löydös testeissä (vakavuus 3): Lomakkeen lähetyksen jälkeen sivu latautui uudelleen eikä käyttäjä saanut selkeää vahvistusta viestin perillemenosta.
• Tehty korjaus: Estetty lomakkeen oletuslähetys (event.preventDefault()), lisätty kenttäkohtaiset virheilmoitukset (aria-describedby, aria-invalid) ja automaattinen kohdistuksen siirto ensimmäiseen virheelliseen kenttään (.focus()). Onnistuneen lähetyksen jälkeen tiedot tallentuvat localStorageen ja ruudunlukijoille sekä käyttäjälle näytetään selkeä vahvistusviesti (role="status", aria-live="polite"), jonka värikontrastia on parannettu tummaa taustaa vasten (#lomake-status).

3. Rakenteen yhtenäisyys ja hakukoneoptimointi (index.html, sitemap.xml, script.js)

• Tehty korjaus: Yhtenäistetty header-valikko ja footer-alatunniste kaikille sivuille, lisätty etusivulle og:image-meta-tagi, korjattu sitemap.xml-tiedoston syntaksivirhe ja optimoitu esiintyjäkorttien kuvien lataus niin, että neljä ensimmäistä kuvaa latautuu välittömästi ja loput viivästetysti (loading="lazy").

3. Tiedossa olevat puutteet ja jatkokehitysideat

Seuraavat vertaisraporteissa esiin nousseet kehityskohteet jäivät vielä jatkokehitykseen:
1. Suora puhelinnumero ja katuosoite yhteystietosivulle (contact.html):
	• Vertaisraportissa huomattiin, että yhteydenotto onnistuu tällä hetkellä vain lomakkeella (ja alatunnisteeseen rajapinnasta latautuvien asiakastietojen kautta), mutta contact.html-sivulla ei ole erillistä puhelinnumeroa tai käyntiosoitetta soittamista ja saapumista varten.
	• Suositus: Lisätä contact.html-sivulle selkeä yhteystietolaatikko, jossa on järjestäjän puhelinnumero, sähköpostiosoite ja festivaalialueen tarkka katuosoite Alavudella.
2. Kuvituksen lisääminen muille sivuille (index.html, about.html, contact.html):
	• Tällä hetkellä esiintyjäkuvat näkyvät listing.html-sivulla, mutta etusivu, alue- ja esteettömyyssivu sekä lippusivu ovat täysin tekstipohjaisia.
	• Suositus: Lisätä etusivulle ja alue-esittelyyn festivaalitunnelmaa välittäviä valokuvia tai aluekartta asianmukaisilla alt-teksteillä.
3. Lomaketietojen lähetys palvelimelle:
	• Yhteydenottolomake validoi tiedot ja tallentaa ne selaimen localStorageen demonstraatiotarkoituksessa. Tuotantokäytössä lomake tulee kytkeä oikeaan taustapalvelimeen tai sähköpostirajapintaan.

4. Keskeiset tiedostot ja ylläpito

• script.js – Sisältää rajapintahaun (haeApi, /customer, /items), esiintyjälistan suodatuksen ja sivutuksen sekä yhteydenottolomakkeen validoinnin. Asiakasnumero on määritetty vakioon CUSTOMER_ID = 3.
• style.css – Sivuston yhteinen tyylitiedosto (responsiivinen asettelu, kontrastit, lomakkeen virhe- ja tilaviestit).
• a11y.md – Saavutettavuusauditoinnin tarkempi raportti WCAG-kriteereineen.
• performance.md – Suorituskykytestauksen ja optimointien raportti.
• usability.md – Käytettävyystestauksen muistiinpanot.