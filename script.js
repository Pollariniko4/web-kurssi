// Pohjanpiha Festival – 30 esiintyjää (Perjantai & Lauantai, 3 lavaa)
const API_BASE = "https://vectorsigma.org";
const CUSTOMER_ID = 3;

// Yleinen fetch-apuri, joka odottaa ja yrittää uudelleen 429-virheessä
async function haeApi(polku) {
  const erotin = polku.includes("?") ? "&" : "?";
  const url = `${API_BASE}${polku}${erotin}customer=${CUSTOMER_ID}&lang=fi`;

  for (let yritys = 0; yritys < 4; yritys++) {
    try {
      const vastaus = await fetch(url);

      if (vastaus.status === 429) {
        const retryAfter = parseInt(vastaus.headers.get("Retry-After") || "3", 10);
        await new Promise((r) => setTimeout(r, retryAfter * 1000));
        continue;
      }

      if (!vastaus.ok) {
        throw new Error(`Virhe tietojen haussa (${vastaus.status})`);
      }

      return await vastaus.json();
    } catch (virhe) {
      if (yritys === 3) {
        throw virhe;
      }
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

}

// 1. Asiakkaan tiedot (/customer)
async function lataaAsiakasTiedot() {
  const kohde = document.getElementById("asiakas-tiedot") || document.querySelector("footer");
  if (!kohde) return;

  try {
    const asiakas = await haeApi("/customer");
    const nimi = asiakas.company || "Pohjanpiha Festival";
    const aukiolo = asiakas.hours || asiakas.dates || "";
    const osoite = asiakas.address || asiakas.town || "";
    const yhteys = asiakas.contact || "";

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
    // Ei kaadeta sivua, jos footer-tiedot epäonnistuvat
    console.warn("Asiakkaan tietojen haku epäonnistui:", virhe);
  }
}

lataaAsiakasTiedot();

// 2. Esiintyjät ja sivutus (/items)
const hakuKentta = document.getElementById("haku");
const lavaSuodatin = document.getElementById("lava-suodatin");
const paivaSuodatin = document.getElementById("paiva-suodatin");
const jarjestysValikko = document.getElementById("jarjestys");
const tilarivi = document.getElementById("tilarivi");
const esiintyjalista = document.getElementById("esiintyjalista");

if (esiintyjalista && tilarivi) {
  let ladatutEsiintyjat = [];
  let seuraavaCursor = null;
  let yhteensa = 0;

  // Luodaan "Näytä lisää" -nappi listan alle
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

    let suodatetut = ladatutEsiintyjat.filter((item) => {
      const nimi = (item.name || item.nimi || "").toLowerCase();
      const genre = (item.genre || item.style || item.category || "").toLowerCase();
      const lava = item.stage || item.lava || item.location || "";
      const paiva = item.day || item.paiva || item.date || "";

      const sopiiHakuun = nimi.includes(hakusana) || genre.includes(hakusana);
      const sopiiLavalle = valittuLava === "kaikki" || lava.toLowerCase().includes(valittuLava.toLowerCase());
      const sopiiPaivaan = valittuPaiva === "kaikki" || paiva.toLowerCase().includes(valittuPaiva.toLowerCase());

      return sopiiHakuun && sopiiLavalle && sopiiPaivaan;
    });

    if (jarjestys === "nimi") {
      suodatetut.sort((a, b) => (a.name || a.nimi || "").localeCompare(b.name || b.nimi || "", "fi"));
    } else if (jarjestys === "aika") {
      suodatetut.sort((a, b) => (a.time || a.aika || "").localeCompare(b.time || b.aika || ""));
    }

    tilarivi.textContent = `Näytetään ${suodatetut.length} / ${yhteensa || ladatutEsiintyjat.length} esiintyjää.`;
    esiintyjalista.innerHTML = "";

    if (suodatetut.length === 0) {
      const tyhja = document.createElement("li");
      tyhja.className = "esiintyja-kortti";
      tyhja.textContent = "Ei esiintyjiä valituilla hakuehdoilla.";
      esiintyjalista.appendChild(tyhja);
      return;
    }

    suodatetut.forEach((item) => {
      const nimi = item.name || item.nimi || "Tuntematon esiintyjä";
      const lava = item.stage || item.lava || "Lava ilmoitetaan myöhemmin";
      const paiva = item.day || item.paiva || "";
      const aika = item.time || item.aika || "";
      const genre = item.genre || item.style || item.category || "";
      const kuva = item.image || null;

      const aikaTeksti = [paiva, aika ? `klo ${aika}` : ""].filter(Boolean).join(" ");
      const lisatiedot = [aikaTeksti, genre].filter(Boolean).join(" · ");

      const li = document.createElement("li");
      li.className = "esiintyja-kortti";
      li.innerHTML = `
        <span class="badge">${lava}</span>
        ${kuva ? `<img src="${kuva}" alt="${nimi}" style="max-width: 100%; height: auto; margin-top: 0.5rem;" onerror="this.style.display='none'">` : ""}
        <h2>${nimi}</h2>
        ${lisatiedot ? `<p><strong>${lisatiedot}</strong></p>` : ""}
      `;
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
      const polku = cursor ? `/items?limit=20&cursor=${encodeURIComponent(cursor)}` : "/items?limit=20";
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
  naytaLisaaNappi.addEventListener("click", () => {
    if (seuraavaCursor) lataaSivu(seuraavaCursor);
  });

  lataaSivu();
}









// === E3: Yhteydenottolomakkeen tarkistus ja localStorage ===
const lomake = document.getElementById("yhteydenotto-lomake");

if (lomake) {
  const nimiKentta = document.getElementById("nimi");
  const spostiKentta = document.getElementById("sahkoposti");
  const aiheKentta = document.getElementById("aihe");
  const viestiKentta = document.getElementById("viesti");
  const statusAlue = document.getElementById("lomake-status");

  const nimiVirhe = document.getElementById("nimi-virhe");
  const spostiVirhe = document.getElementById("sahkoposti-virhe");
  const viestiVirhe = document.getElementById("viesti-virhe");

  // Ladataan aiemmin tallennetut tiedot selaimen muistista (localStorage), jos niitä on
  const tallennettu = localStorage.getItem("pohjanpiha_yhteydenotto");
  if (tallennettu) {
    try {
      const data = JSON.parse(tallennettu);
      if (data.nimi) nimiKentta.value = data.nimi;
      if (data.sahkoposti) spostiKentta.value = data.sahkoposti;
      if (data.aihe) aiheKentta.value = data.aihe;
    } catch (e) {
      // Ohitetaan virheellinen tallenne
    }
  }

  lomake.addEventListener("submit", function (event) {
    event.preventDefault();

    // Nollataan aiemmat virheet
    nimiVirhe.textContent = "";
    spostiVirhe.textContent = "";
    viestiVirhe.textContent = "";
    nimiKentta.removeAttribute("aria-invalid");
    spostiKentta.removeAttribute("aria-invalid");
    viestiKentta.removeAttribute("aria-invalid");
    statusAlue.textContent = "";

    let ensimmainenVirheKentta = null;

    // 1. Nimen tarkistus
    if (nimiKentta.value.trim().length < 2) {
      nimiVirhe.textContent = "Kirjoita nimesi (vähintään 2 merkkiä).";
      nimiKentta.setAttribute("aria-invalid", "true");
      if (!ensimmainenVirheKentta) ensimmainenVirheKentta = nimiKentta;
    }

    // 2. Sähköpostin tarkistus
    const spostiArvo = spostiKentta.value.trim();
    if (!spostiArvo.includes("@") || !spostiArvo.includes(".")) {
      spostiVirhe.textContent = "Anna kelvollinen sähköpostiosoite (esim. nimi@esimerkki.fi).";
      spostiKentta.setAttribute("aria-invalid", "true");
      if (!ensimmainenVirheKentta) ensimmainenVirheKentta = spostiKentta;
    }

    // 3. Viestin tarkistus
    if (viestiKentta.value.trim().length < 10) {
      viestiVirhe.textContent = "Kirjoita viestiin vähintään 10 merkkiä.";
      viestiKentta.setAttribute("aria-invalid", "true");
      if (!ensimmainenVirheKentta) ensimmainenVirheKentta = viestiKentta;
    }

    // Jos virheitä löytyi, siirretään fokus ensimmäiseen virheelliseen kenttään
    if (ensimmainenVirheKentta) {
      ensimmainenVirheKentta.focus();
      return;
    }

    // Tallennetaan tiedot selaimeen (localStorage)
    const lomakeData = {
      nimi: nimiKentta.value.trim(),
      sahkoposti: spostiArvo,
      aihe: aiheKentta.value,
      viesti: viestiKentta.value.trim(),
      aika: new Date().toISOString()
    };
    localStorage.setItem("pohjanpiha_yhteydenotto", JSON.stringify(lomakeData));

    // Ilmoitetaan onnistumisesta ruudunlukijalle ja käyttäjälle
    statusAlue.textContent = "Pyyntö on valmis ja tietosi on tallennettu selaimeen. Palaamme asiaan pian.";
    viestiKentta.value = "";
  });
}
