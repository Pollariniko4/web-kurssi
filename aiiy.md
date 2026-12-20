# Saavutettavuusauditointi (a11y.md) – Pohjanpiha Festival

## Löydökset ja WCAG-kriteerit

### 1. Lomakkeen virheilmoitukset ja kohdistus (WCAG 3.3.1, 3.3.3, 2.4.3)
- **Ongelma:** Yhteydenottolomake latasi sivun uudelleen lähetyksen yhteydessä eikä näyttänyt ruudunlukijoille kytkettyjä virheilmoituksia tai siirtänyt fokusta virheelliseen kenttään.
- **Korjaus:** Estetty oletuslähetys (`preventDefault`), yhdistetty kenttäkohtaiset virhetekstit `aria-describedby`- ja `aria-invalid`-attribuuteilla sekä siirretty kohdistus ensimmäiseen virheelliseen kenttään (`.focus()`).
- **Korjaava commit:** Lisää lomakkeen validointi (esim. `git log -n 5 --oneline` -listasta saatava commit-tunniste)

### 2. Tila- ja vahvistusviestien välittyminen (WCAG 4.1.3)
- **Ongelma:** Lomakkeen onnistuneesta lähetyksestä ei välittynyt ilmoitusta avustaville teknologioille eikä tekstin kontrasti erottunut riittävästi tummasta taustasta.
- **Korjaus:** Lisätty ilmoitusalueelle `role="status"` ja `aria-live="polite"` sekä parannettu ilmoitustekstin värikontrastia (`#lomake-status`).
- **Korjaava commit:** Lisaa status-tekstin vari

### 3. Kuvien tekstivastineet ja rakenteen selkeys (WCAG 1.1.1, 1.3.1)
- **Ongelma:** Dynaamisesti rajapinnasta ladatuilla esiintyjäkorteilla ja sivuilla tulee olla yksilölliset tekstivastineet sekä yhtenäinen navigaatio- ja alatunnisterakenne.
- **Korjaus:** Lisätty esiintyjien kuville esiintyjän nimen sisältävät `alt`-tekstit, korjattu HTML-tagien syntaksivirheet (`<footer>`) ja yhtenäistetty sivupohjat.
- **Korjaava commit:** Korjaa footer ja API-haku
