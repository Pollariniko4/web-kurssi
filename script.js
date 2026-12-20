// Pohjanpiha Festival – API-haku ja suosikit

const API_BASE = "https://vectorsigma.org" + "/briefer/api/v1";

const CUSTOMER_ID = 3;

function siistiArvo(arvo, oletus = "") {
  if (arvo === null || arvo === undefined || Number.isNaN(arvo)) return oletus;
  const teksti = String(arvo).trim();
  if (
    teksti === "" ||
    teksti.toLowerCase() === "null" ||
    teksti.toLowerCase() === "undefined" ||
    teksti === "NaN"
  ) {
    return oletus;
  }
  return teksti;
}

function haeNimi(item, oletus = "") {
  return siistiArvo(item.title ?? item.artist ?? item.name ?? item.nimi, oletus);
}

async function haeApi(polku) {
  let url;

  if (polku.startsWith("http")) {
    url = polku;
  } else if (polku.startsWith("/briefer/api/v1")) {
    url = "https://vectorsigma.org" + polku;
  } else {
    const erotin = polku.includes("?") ? "&" : "?";
    url = `${API_BASE}${polku}${erotin}customer=${CUSTOMER_ID}&lang=fi`;
  }

  const urlObj = new URL(url);
  if (!urlObj.searchParams.has("customer")) {
    urlObj.searchParams.set("customer", CUSTOMER_ID);
  }
  if (!urlObj.searchParams.has("lang")) {
    urlObj.searchParams.set("lang", "fi");
  }

  for (let yritys = 0; yritys < 4; yritys++) {
    const vastaus = await fetch(urlObj.toString());

    if (vastaus.status === 429 && yritys < 3) {
      const retryAfter = parseInt(vastaus.headers.get("Retry-After") || "3", 10);
      await new Promise((r) => setTimeout(r, (isNaN(retryAfter) ? 3 : retryAfter) * 1000));
      continue;
    }

    if (!vastaus.ok) {
      throw new Error(`Virhe tietojen haussa (${vastaus.status})`);
    }

    return await vastaus.json();
  }
}

// 1. Asiakkaan tiedot (/customer)
async function lataaAsiakasTiedot() {
  const kohde = document.getElementById("asiakas-tiedot") || document.querySelector("footer");
  if (!kohde) return;

  try {
    const asiakas = await haeApi("/customer");
    const nimi = siistiArvo(asiakas.company, "Pohjanpiha Festival");
    const aukiolo = siistiArvo(asiakas.hours ?? asiakas.dates);
    const osoite = siistiArvo(asiakas.address ?? asiakas.town);
    const yhteys = siistiArvo(asiakas.contact);

    const infoDiv = document.createElement("div");
    infoDiv.id = "api-asiakas-info";
    infoDiv.style.marginTop = "0.75rem";
    infoDiv.innerHTML = `
      <p><strong>${nimi}</strong>${osoite ? ` · ${osoite}` : ""}</p>
      ${aukiolo ? `<p>Aukiolo / ajankohta: ${aukiolo}</p>` : ""}
      ${yhteys ? `<p>Yhteyshenkilö: ${yhteys}</p>` : ""}
    `;
    kohde.prepend(infoDiv);
  } catch (virhe) {
    console.warn("Asiakkaan tietojen haku epäonnistui:", virhe);
  }
}

lataaAsiakasTiedot();

// 2. Esiintyjät, tähtimerkinnät ja sivutus (/items)
const hakuKentta = document.getElementById("haku");
const lavaSuodatin = document.getElementById("lava-suodatin");
const paivaSuodatin = document.getElementById("paiva-suodatin");
const jarjestysValikko = document.getElementById("jarjestys");
const vainTahdetCheckbox = document.getElementById("vain-tahdet");
const tilarivi = document.getElementById("tilarivi");
const esiintyjalista = document.getElementById("esiintyjalista");

if (esiintyjalista && tilarivi) {
  let ladatutEsiintyjat = [];
  let seuraavaCursor = null;
  let yhteensa = 0;

  let tahdillaMerkityt = [];
  try {
    const tallennetut = JSON.parse(localStorage.getItem("pohjanpiha_tahdet") || "[]");
    if (Array.isArray(tallennetut)) tahdillaMerkityt = tallennetut;
  } catch (e) {
    tahdillaMerkityt = [];
  }

  function haeKeikkaId(item) {
    return String(item.id ?? `${haeNimi(item)}-${siistiArvo(item.day ?? item.paiva ?? item.date)}-${siistiArvo(item.time ?? item.aika)}`);
  }

  function vaihdaTahti(keikkaId) {
    if (tahdillaMerkityt.includes(keikkaId)) {
      tahdillaMerkityt = tahdillaMerkityt.filter((id) => id !== keikkaId);
    } else {
      tahdillaMerkityt.push(keikkaId);
    }
    localStorage.setItem("pohjanpiha_tahdet", JSON.stringify(tahdillaMerkityt));
    suodataJaPiirra();
  }

  const naytaLisaaNappi = document.createElement("button");
  naytaLisaaNappi.type = "button";
  naytaLisaaNappi.textContent = "Näytä lisää esiintyjiä";
  naytaLisaaNappi.style.display = "none";
  naytaLisaaNappi.style.marginTop = "1.5rem";
  naytaLisaaNappi.style.padding = "0.75rem 1.5rem";
  naytaLisaaNappi.style.cursor = "pointer";
  esiintyjalista.insertAdjacentElement("afterend", naytaLisaaNappi);

  function suodataJaPiirra() {
    const hakusana = hakuKentta ? hakuKentta.value.trim().toLowerCase() : "";
    const valittuLava = lavaSuodatin ? lavaSuodatin.value : "kaikki";
    const valittuPaiva = paivaSuodatin ? paivaSuodatin.value : "kaikki";
    const jarjestys = jarjestysValikko ? jarjestysValikko.value : "oletus";
    const vainTahdet = vainTahdetCheckbox ? vainTahdetCheckbox.checked : false;

    let suodatetut = ladatutEsiintyjat.filter((item) => {
      const nimi = haeNimi(item).toLowerCase();
      const genre = siistiArvo(item.genre ?? item.style ?? item.category).toLowerCase();
      const lava = siistiArvo(item.stage ?? item.lava ?? item.location);
      const paiva = siistiArvo(item.day ?? item.paiva ?? item.date);
      const keikkaId = haeKeikkaId(item);

      const sopiiHakuun = nimi.includes(hakusana) || genre.includes(hakusana);
      const sopiiLavalle = valittuLava === "kaikki" || lava.toLowerCase().includes(valittuLava.toLowerCase());
      const sopiiTahtiin = !vainTahdet || tahdillaMerkityt.includes(keikkaId);

      let sopiiPaivaan = true;
      if (valittuPaiva !== "kaikki") {
        const p = paiva.toLowerCase();
        if (/^\d{4}-\d{2}-\d{2}/.test(p)) {
          const viikonpaiva = new Date(p.slice(0, 10)).getDay();
          if (valittuPaiva === "Perjantai") sopiiPaivaan = viikonpaiva === 5;
          else if (valittuPaiva === "Lauantai") sopiiPaivaan = viikonpaiva === 6;
        } else if (valittuPaiva === "Perjantai") {
          sopiiPaivaan = p.includes("perjantai") || p.startsWith("pe") || p.includes("fri");
        } else if (valittuPaiva === "Lauantai") {
          sopiiPaivaan = p.includes("lauantai") || p.startsWith("la") || p.includes("sat");
        } else {
          sopiiPaivaan = p.includes(valittuPaiva.toLowerCase());
        }
      }

      return sopiiHakuun && sopiiLavalle && sopiiPaivaan && sopiiTahtiin;
    });

    if (jarjestys === "nimi") {
      suodatetut.sort((a, b) => haeNimi(a).localeCompare(haeNimi(b), "fi"));
    } else if (jarjestys === "aika") {
      suodatetut.sort((a, b) => siistiArvo(a.time ?? a.aika).localeCompare(siistiArvo(b.time ?? b.aika)));
    }

    tilarivi.textContent = `Näytetään ${suodatetut.length} / ${yhteensa || ladatutEsiintyjat.length} esiintyjää.`;
    esiintyjalista.innerHTML = "";

    if (suodatetut.length === 0) {
      const tyhja = document.createElement("li");
      tyhja.className = "esiintyja-kortti";
      tyhja.textContent = vainTahdet
        ? "Ei tähdellä merkittyjä keikkoja valituilla hakuehdoilla."
        : "Ei esiintyjiä valituilla hakuehdoilla.";
      esiintyjalista.appendChild(tyhja);
      return;
    }

    suodatetut.forEach((item, index) => {
      const nimi = haeNimi(item, "Tuntematon esiintyjä");
      const lava = siistiArvo(item.stage ?? item.lava, "Lava ilmoitetaan myöhemmin");
      const paiva = siistiArvo(item.day ?? item.paiva ?? item.date);
      const aika = siistiArvo(item.time ?? item.aika);
      const genre = siistiArvo(item.genre ?? item.style ?? item.category);
      const kuvaus = siistiArvo(item.description ?? item.kuvaus);
      const kuva = siistiArvo(item.image, null);
      const keikkaId = haeKeikkaId(item);
      const onTahti = tahdillaMerkityt.includes(keikkaId);

      const aikaTeksti = [paiva, aika ? `klo ${aika}` : ""].filter(Boolean).join(" ");
      const lisatiedot = [aikaTeksti, genre].filter(Boolean).join(" · ");
      const latausTapa = index < 4 ? "" : ' loading="lazy"';

      const li = document.createElement("li");
      li.className = "esiintyja-kortti";
      li.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
          <span class="badge">${lava}</span>
          <button type="button" class="tahti-nappi" aria-pressed="${onTahti}" aria-label="${onTahti ? `Poista tähti: ${nimi}` : `Merkitse tähdellä: ${nimi}`}">
            ${onTahti ? "★ Suosikki" : "☆ Merkitse"}
          </button>
        </div>
        ${kuva ? `<img src="${kuva}" alt="${nimi}" width="400" height="400"${latausTapa} style="max-width: 100%; height: auto; margin-top: 0.5rem;" onerror="this.style.display='none'">` : ""}
        <h2>${nimi}</h2>
        ${lisatiedot ? `<p><strong>${lisatiedot}</strong></p>` : ""}
        ${kuvaus ? `<p>${kuvaus}</p>` : ""}
      `;

      const tahtiNappi = li.querySelector(".tahti-nappi");
      tahtiNappi.addEventListener("click", () => vaihdaTahti(keikkaId));

      esiintyjalista.appendChild(li);
    });
  }

  async function lataaSivu(cursor = null) {
    if (!cursor) {
      tilarivi.textContent = "Ladataan esiintyjiä...";
      esiintyjalista.innerHTML = "";
    } else {
      naytaLisaaNappi.disabled = true;
      naytaLisaaNappi.textContent = "Ladataan...";
    }

    try {
      let polku = "/items?limit=20";
      if (cursor) {
        polku = (cursor.startsWith("http") || cursor.startsWith("/"))
          ? cursor
          : `/items?limit=20&cursor=${encodeURIComponent(cursor)}`;
      }

      const data = await haeApi(polku);

      const uudet = Array.isArray(data.items) ? data.items : [];
      ladatutEsiintyjat = cursor ? [...ladatutEsiintyjat, ...uudet] : uudet;
      yhteensa = data.total ?? ladatutEsiintyjat.length;
      seuraavaCursor = data.next || null;

      if (seuraavaCursor) {
        naytaLisaaNappi.style.display = "inline-block";
        naytaLisaaNappi.disabled = false;
        naytaLisaaNappi.textContent = "Näytä lisää esiintyjiä";
      } else {
        naytaLisaaNappi.style.display = "none";
      }

      suodataJaPiirra();
    } catch (virhe) {
tilarivi.textContent = "Virhe: Tietojen lataus epäonnistui.";
esiintyjalista.innerHTML = `<li class="esiintyja-kortti"><strong>Tietojen haku epäonnistui.</strong> Tarkista verkkoyhteys ja päivitä sivu yrittääksesi uudelleen. (${virhe.message})</li>`;
naytaLisaaNappi.style.display = "none";
}
}
if (hakuKentta) hakuKentta.addEventListener("input", suodataJaPiirra);
if (lavaSuodatin) lavaSuodatin.addEventListener("change", suodataJaPiirra);
if (paivaSuodatin) paivaSuodatin.addEventListener("change", suodataJaPiirra);
if (jarjestysValikko) jarjestysValikko.addEventListener("change", suodataJaPiirra);
if (vainTahdetCheckbox) vainTahdetCheckbox.addEventListener("change", suodataJaPiirra);
naytaLisaaNappi.addEventListener("click", () => {
if (seuraavaCursor) lataaSivu(seuraavaCursor);
});
lataaSivu();
}
// 3. Yhteydenottolomakkeen käsittely (E3)
const yhteydenottoLomake = document.getElementById("yhteydenotto-lomake");
if (yhteydenottoLomake) {
yhteydenottoLomake.addEventListener("submit", (event) => {
event.preventDefault();
const nimi = document.getElementById("nimi");
const sahkoposti = document.getElementById("sahkoposti");
const aihe = document.getElementById("aihe");
const viesti = document.getElementById("viesti");
const nimiVirhe = document.getElementById("nimi-virhe");
const sahkopostiVirhe = document.getElementById("sahkoposti-virhe");
const viestiVirhe = document.getElementById("viesti-virhe");
const status = document.getElementById("lomake-status");
nimiVirhe.textContent = "";
sahkopostiVirhe.textContent = "";
viestiVirhe.textContent = "";
status.textContent = "";
nimi.removeAttribute("aria-invalid");
sahkoposti.removeAttribute("aria-invalid");
viesti.removeAttribute("aria-invalid");
let ensimmainenVirhe = null;
if (nimi.value.trim() === "") {
nimiVirhe.textContent = "Kirjoita nimesi.";
nimi.setAttribute("aria-invalid", "true");
ensimmainenVirhe = nimi;
}
if (sahkoposti.value.trim() === "" || !sahkoposti.value.includes("@")) {
sahkopostiVirhe.textContent = "Kirjoita kelvollinen sähköpostiosoite.";
sahkoposti.setAttribute("aria-invalid", "true");
if (!ensimmainenVirhe) ensimmainenVirhe = sahkoposti;
}
if (viesti.value.trim().length < 10) {
viestiVirhe.textContent = "Viestin tulee olla vähintään 10 merkkiä pitkä.";
viesti.setAttribute("aria-invalid", "true");
if (!ensimmainenVirhe) ensimmainenVirhe = viesti;
}
if (ensimmainenVirhe) {
ensimmainenVirhe.focus();
return;
}
const lahetetytTiedot = {
nimi: nimi.value.trim(),
sahkoposti: sahkoposti.value.trim(),
aihe: aihe.value,
viesti: viesti.value.trim(),
aika: new Date().toISOString()
};
localStorage.setItem("pohjanpiha_yhteydenotto", JSON.stringify(lahetetytTiedot));
status.textContent = `Valmis! Kiitos yhteydenotosta, ${lahetetytTiedot.nimi}. Viestisi (${aihe.options[aihe.selectedIndex].text}) on vastaanotettu.`;
yhteydenottoLomake.reset();
});
}