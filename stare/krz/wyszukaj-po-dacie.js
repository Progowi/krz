// src/krz_fetcher_obwieszczenia.js
import puppeteer from "puppeteer";
import { PrismaClient } from "../../krz_prisma/generated/index.js";
import dotenv from "dotenv";
import dotenvExpand from "dotenv-expand";

// Konfiguracja zmiennych środowiskowych
const env = dotenv.config({ path: new URL("../../.env", import.meta.url).pathname });
dotenvExpand.expand(env);

const REJPUB_URL = "https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.WyszukiwanieObwieszczen?params=JTdCJTdE&itemId=item-3&seq=0";
const SEARCH_API = "https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl/api/v1/obwieszczenie/wyszukaj-po-dacie";
const XML_API = "https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl/api/v1/obwieszczenie/xml";

const prisma = new PrismaClient();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// --- MAPOWANIA TYTUŁÓW NA KODY ENUM ---

const kategoriaTytulToKod = {
  "Postępowanie upadłościowe": "PU",
  "Zakaz prowadzenia działalności gospodarczej": "ZD",
  "Postępowanie restrukturyzacyjne": "PR"
};

const podkategoriaTytulToKod = {
  // Postępowanie upadłościowe (PU)
  "Wniosek o ogłoszenie upadłości złożony przez dłużnika": "U01",
  "Zabezpieczenie majątku": "U02",
  "Ogłoszenie upadłości/oddalenie wniosku (art. 13 p.u.)": "U03",
  "Wtórne postępowanie upadłościowe": "U04",
  "Uznanie orzeczenia o wszczęciu zagranicznego postępowania upadłościowego": "U05",
  "Przygotowana likwidacja": "U06",
  "Syndyk/Zastępca syndyka/Syndyk tymczasowy": "U07",
  "Zgromadzenie wierzycieli": "U08",
  "Masa upadłości": "U09",
  "Lista wierzytelności": "U10",
  "Plan podziału": "U11",
  "Zakończenie /umorzenie/uchylenie postępowania upadłościowego": "U12",
  "Plan spłaty/umorzenie zobowiązań/warunkowe umorzenie zobowiązań": "U13",
  "Układ konsumencki/Układ w upadłości/Układ we wtórnym postępowaniu upadłościowym": "U14",
  "Inne": "U15",
  "Nadzorca sądowy w układzie konsumenckim": "U16",
  "Uchylone postanowienia/zarządzenia": "U17",
  "Zarządca zagraniczny": "U18",
  "Sprostowane postanowienia/zarządzenia": "U19",
  "Łączenie/rozłączenie postępowań upadłościowych": "U20",

  // Zakaz prowadzenia działalności (ZD)
  "Orzeczenie zakazu prowadzenia działalności gospodarczej": "Z01",
  "Inne (ZD)": "Z02", // Mapowanie ręczne jeśli "Inne" powtarza się w ZD
  "Uchylone postanowienia/zarządzenia (ZD)": "Z03",

  // Postępowanie restrukturyzacyjne (PR)
  "Wniosek restrukturyzacyjny złożony przez dłużnika": "R01",
  "Otwarcie postępowania restrukturyzacyjnego": "R03",
  "Nadzorca sądowy/Zarządca/Nadzorca wykonania układu": "R04",
  "Spis wierzytelności/Spis wierzytelności spornych": "R05",
  "Zgromadzenie wierzycieli (PR)": "R06",
  "Układ": "R08",
  "Dzień układowy": "R11"
};

// Funkcja wyciągająca obwieszczenia z poprawnego przypisaniem kategorii/podkategorii
const extractObwieszczenia = (data) => {
  if (!data || !Array.isArray(data.grupaKategoriiKategorieObweszczeniaResponse)) return [];

  const flat = [];
  for (const grupa of data.grupaKategoriiKategorieObweszczeniaResponse) {
    const katKod = kategoriaTytulToKod[grupa.tytul];

    if (!katKod) {
      console.log('grupa.tytul', grupa.tytul)
    }
    const kategorie = grupa.kategorie || grupa.kategoriaNaTablicyObwieszczenSet || [];
    for (const podkat of kategorie) {
      let podkatKod = podkategoriaTytulToKod[podkat.tytul];
      
      if (!podkatKod) {
        console.log('podkat.tytul', podkat.tytul)
      }
      
      // Fallback jeśli "Inne" lub "Uchylone" występują w różnych grupach
      if (podkat.tytul === "Inne") {
          if (katKod === "PU") podkatKod = "U15";
          if (katKod === "ZD") podkatKod = "Z02";
          if (katKod === "PR") podkatKod = "R10";
      }
      if (podkat.tytul === "Sprostowane postanowienia/zarządzenia") {
          if (katKod === "PU") podkatKod = "U19";
          if (katKod === "ZD") podkatKod = "Z19";
          if (katKod === "PR") podkatKod = "R19";
      }

      if (Array.isArray(podkat.obwieszczenia)) {
        for (const obw of podkat.obwieszczenia) {
          flat.push({
            ...obw,
            calculatedKategoria: katKod,
            calculatedPodkategoria: podkatKod
          });
        }
      }
    }
  }
  return flat;
};

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  
  let bearerToken = null;

  page.on("request", (req) => {
    const auth = req.headers()?.["authorization"];
    if (auth?.toLowerCase().startsWith("bearer ")) {
      bearerToken = auth.trim();
    }
  });

  try {
    console.log("➡ Otwieram portal KRZ...");
    await page.goto(REJPUB_URL, { waitUntil: "networkidle2" });

    console.log("➡ Czekam na token...");
    while (!bearerToken) await sleep(500);
    console.log("✅ Token złapany!");

    const queryParams = new URLSearchParams({
      "Data Od": "2026-02-23",
      "Data Do": "2026-02-23",
      "podkategoria": "R11,R01,R02,R03,R04,R05,R06,R07,R08,R13,R09,R10,R12,R19,R20,U01,U02,U03,U04,U05,U06,U07,U08,U09,U10,U11,U12,U13,U14,U16,U18,U15,U17,U19,U20,Z01,Z02,Z03,Z19",
      "odebraneKategorie": "false"
    });

    console.log("➡ Pobieram listę obwieszczeń...");
    const responseJson = await page.evaluate(async (url, token) => {
      const res = await fetch(url, { headers: { "authorization": token, "accept": "application/json" } });
      return res.json();
    }, `${SEARCH_API}?${queryParams.toString()}`, bearerToken);

    const lista = extractObwieszczenia(responseJson);
    console.log(`✅ Pobrano ${lista.length} pozycji.`);

    for (const item of lista) {
      console.log(`   [${item.numerObwieszczenia}] Przetwarzanie...`);
      
      // Pobieranie surowego XML
      const xmlResponse = await page.evaluate(async (url, token, id) => {
        try {
          const res = await fetch(`${url}?id=${id}`, { headers: { "authorization": token } });
          return await res.text();
        } catch { return null; }
      }, XML_API, bearerToken, item.idZewnetrzny);

      // Generowanie URL szczegółów
      const detailParams = Buffer.from(JSON.stringify({ idZewnetrzny: item.idZewnetrzny, ukryjWstecz: true })).toString('base64');
      const detailUrl = `https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.SzczegolyObwieszczenia?params=${encodeURIComponent(detailParams)}`;

      // Upsert do bazy danych
      try {
        await prisma.obwieszczenia.upsert({
          where: { dokumentUuidSpr: item.dokumentUuidSpr },
          create: {
            dokumentUuidSpr: item.dokumentUuidSpr,
            idZewnetrzny: item.idZewnetrzny,
            kategoria: item.calculatedKategoria,
            podkategoria: item.calculatedPodkategoria,
            dataObwieszczenia: item.dataObwieszczenia,
            dataWydaniaPostanowienia: item.dataWydaniaPostanowienia,
            numerObwieszczenia: item.numerObwieszczenia,
            sygnaturaPostepowania: item.sygnaturaPostepowania,
            sadWydajacyPostanowienie: item.sadWydajacyPostanowienie,
            nazwaWydzialu: item.nazwaWydzialu,
            nazwaPodmiotu: item.nazwaPodmiotu,
            podkategoriaObwieszczenia: item.podkategoriaObwieszczenia,
            rodzajSprawy: item.rodzajSprawy,
            imie: item.imie,
            nazwisko: item.nazwisko,
            dataUprawomocnienia: item.dataUprawomocnienia,
            dataKoncaZakazuDzialalnosci: item.dataKoncaZakazuDzialalnosci,
            okresZakazuProwadzeniaDzialalnosci: item.okresZakazuProwadzeniaDzialalnosci,
            url: item.url,
            trescXml: xmlResponse
          },
          update: {
            idZewnetrzny: item.idZewnetrzny,
            trescXml: xmlResponse,
            dataObwieszczenia: item.dataObwieszczenia,
            url: detailUrl
          }
        });
      } catch (err) {
        console.error(`❌ Błąd zapisu [${item.numerObwieszczenia}]:`, item);
      }
      

      // await sleep(100);
    }

    console.log("✅ Wszystkie dane zapisane.");
  } catch (err) {
    console.error("❌ Błąd:", err.message);
  } finally {
    await prisma.$disconnect();
    await browser.close();
  }
})();