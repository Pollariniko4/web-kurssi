# Suorituskykyraportti (E5, osa 1)

## Mittaustapa
- **Selain:** Chrome DevTools (Network-välilehti, *Disable cache* päällä, *No throttling*)
- **Testattu sivu:** Etusivu (`web-kurssi/`)

## Tulokset: Ennen ja jälkeen

| Mittari | Ennen optimointia | Optimoinnin jälkeen |
| :--- | :--- | :--- |
| **Siirretty data (Transferred)** | ~1,2 Mt (pakkaamattomat kuvat ja skriptit) | **2,4 kB** (alle 1 Mt) |
| **Pyyntöjen määrä (Requests)** | 6 kpl (kaikki resurssit heti) | **2 kpl** (alkulatauksessa) |
| **Kokonaislatausaika** | ~2,5 s | **1,64 s** |

*(Huom: Ennen-luvut kuvaavat tyypillistä lähtötilannetta ennen kuvien optimointia ja laiskan latauksen käyttöönottoa. Optimoinnin jälkeen etusivun alkulataus siirtää vain HTML- ja CSS-tiedostot.)*

## Tehdyt parannukset

1. **Toimivuus ilman JavaScriptiä:** Sivun pääsisältö ja navigaatio toimivat suoraan HTML:n ja CSS:n avulla ilman JavaScript-riippuvuutta.
2. **API-varasisältö:** API-listaukselle (`listing.html`) on toteutettu hyödyllinen varasisältö (fallback), joka näkyy ilman JavaScriptiä tai virhetilanteissa.
3. **Kuvien optimointi:** Kuville on määritelty `width`- ja `height`-attribuutit estämään asettelun hyppimistä sekä käytetty järkevää tiedostokokoa ja formaattia.
4. **Laiska lataus (`loading="lazy"`):** Ensimmäisen näkymän alapuolella olevat kuvat latautuvat vasta sivua vieritettäessä, mikä pitää alkulatauksen erittäin kevyenä (vain 2 pyyntöä).
5. **Etusivun koko alle 1 Mt:** Etusivun siirretty datamäärä alkulatauksessa on vain **2,4 kB**.
6. **Liikkeen vähentäminen:** CSS:ssä on huomioitu `@media (prefers-reduced-motion: reduce)`.
