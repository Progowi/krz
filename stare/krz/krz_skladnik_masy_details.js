// Node.js + puppeteer + Prisma (bez TS)
// uruchamiaj: node src/krz/krz_skladnik_masy_details_100.js
//
// Ten plik pobiera szczegóły dla rekordów z tabeli SkladnikiMasy i zapisuje je od razu do bazy
// (PodstawoweDane + tabele szczegółowe + Usuniecie + Podmiot + PodmiotPowiazanie)

import puppeteer from "puppeteer";
import { PrismaClient } from "../../krz_prisma/generated/index.js";

const REJPUB_APP_URL =
  "https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.WyszukiwanieSkladnikowMasy?params=JTdCJTdE&itemId=item-4&seq=0";

const BASE_API =
  "https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl";

const TAKE = 100;        // ile rekordów pobrać z SkladnikiMasy
const CONCURRENCY = 1;   // na razie 1 równolegle (bezpiecznie)

const prisma = new PrismaClient();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const mapWithConcurrency = async (items, limit, mapper) => {
  const results = new Array(items.length);
  let index = 0;

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (true) {
        const current = index++;
        if (current >= items.length) break;
        results[current] = await mapper(items[current], current);
      }
    }
  );

  await Promise.all(workers);
  return results;
};

const safeStr = (v) => {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  return s === "" ? null : s;
};

const toDate = (v) => {
  if (!v) return null;
  const d = new Date(v); // KRZ: "YYYY-MM-DD"
  return Number.isNaN(d.getTime()) ? null : d;
};

const toFloat = (v) => {
  if (v === undefined || v === null) return null;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const s = String(v).replace(",", ".").trim();
  if (!s) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
};

// Mapowanie grupy na endpoint szczegółów
const ENDPOINT_BY_GROUP = {
  PM: "/api/v1/skladnik-masy/prawo-majatkowe",
  RU: "/api/v1/skladnik-masy/ruchomosc",
  SP: "/api/v1/skladnik-masy/srodek-pieniezny",
  NR: "/api/v1/skladnik-masy/nieruchomosc",
  NA: "/api/v1/skladnik-masy/naleznosc",
};

const buildDetailUrl = ({ grupa, uuid }) => {
  const ep = ENDPOINT_BY_GROUP[grupa];
  if (!ep) return null;
  return `${BASE_API}${ep}?uuid=${encodeURIComponent(uuid)}`;
};

const getJsonInPageFactory = (page) => {
  return async ({ token, url }) => {
    return page.evaluate(
      async ({ url, authHeader }) => {
        try {
          const res = await fetch(url, {
            method: "GET",
            headers: {
              accept: "application/json, text/plain, */*",
              authorization: authHeader,
            },
          });

          const text = await res.text();
          return { ok: res.ok, status: res.status, text };
        } catch (error) {
          return {
            ok: false,
            status: null,
            text: null,
            error: error?.message || String(error),
          };
        }
      },
      { url, authHeader: token }
    );
  };
};

// “Fingerprint” podmiotu bez zmiany schemy (żeby znaleźć istniejący rekord)
const podmiotKey = (p = {}) => {
  const parts = [
    safeStr(p.pesel),
    safeStr(p.krs),
    safeStr(p.nip),
    safeStr(p.nazwa),
    safeStr(p.imie),
    safeStr(p.nazwisko),
    safeStr(p.miejsceZamieszkania),
    safeStr(p.siedziba),
    safeStr(p.innyIdentyfikator),
  ].filter(Boolean);

  return parts.join("|").toLowerCase();
};

const upsertDetailsToDb = async ({ uuid, sygnatura, grupa, json }) => {
  const ob = json?.aktualnyObiekt;
  if (!ob) return;

  const pd = ob?.podstawoweDane;
  if (!pd) return;

  // 1) PodstawoweDane (klucz: @@id([sygnatura, idZewnetrzny]))
  await prisma.podstawoweDane.upsert({
    where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
    create: {
      sygnatura,
      idZewnetrzny: uuid,

      nazwaSkladnika: safeStr(pd.nazwaSkladnika) || "",
      typSkladnika: safeStr(pd.typSkladnika),
      szacunkowaWycena: toFloat(pd.szacunkowaWycena),
      waluta: safeStr(pd.waluta),
      status: safeStr(pd.status) || "",
      spisMasy: safeStr(pd.spisMasy) || "",
      ilosc: safeStr(pd.ilosc),
      pozostalo: toFloat(pd.pozostalo),
      sumaKwotaUzyskaniaPln: toFloat(pd.sumaKwotaUzyskaniaPln),
      iloscZlikwidowana: toFloat(pd.iloscZlikwidowana),
      miejscowosc: safeStr(pd.miejscowosc),
      stanPosredni: safeStr(pd.stanPosredni),
    },
    update: {
      nazwaSkladnika: safeStr(pd.nazwaSkladnika) || "",
      typSkladnika: safeStr(pd.typSkladnika),
      szacunkowaWycena: toFloat(pd.szacunkowaWycena),
      waluta: safeStr(pd.waluta),
      status: safeStr(pd.status) || "",
      spisMasy: safeStr(pd.spisMasy) || "",
      ilosc: safeStr(pd.ilosc),
      pozostalo: toFloat(pd.pozostalo),
      sumaKwotaUzyskaniaPln: toFloat(pd.sumaKwotaUzyskaniaPln),
      iloscZlikwidowana: toFloat(pd.iloscZlikwidowana),
      miejscowosc: safeStr(pd.miejscowosc),
      stanPosredni: safeStr(pd.stanPosredni),
    },
  });

  // 2) Informacje zależne od endpointu
  if (ob.informacjePrawaMajatkowego) {
    const x = ob.informacjePrawaMajatkowego;

    await prisma.informacjePrawaMajatkowego.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        wycenaJednostkowa: toFloat(x.wycenaJednostkowa),
        ilosc: toFloat(x.ilosc) ?? 0,
        jednostka: safeStr(x.jednostka) || "",
        wartoscOszacowana: toFloat(x.wartoscOszacowana),
        waluta: safeStr(x.waluta),
        dodatkowyOpis: safeStr(x.dodatkowyOpis),
      },
      update: {
        wycenaJednostkowa: toFloat(x.wycenaJednostkowa),
        ilosc: toFloat(x.ilosc) ?? 0,
        jednostka: safeStr(x.jednostka) || "",
        wartoscOszacowana: toFloat(x.wartoscOszacowana),
        waluta: safeStr(x.waluta),
        dodatkowyOpis: safeStr(x.dodatkowyOpis),
      },
    });
  }

  if (ob.informacjeRuchomosc) {
    const x = ob.informacjeRuchomosc;

    await prisma.informacjeRuchomosc.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        wycenaJednostkowa: toFloat(x.wycenaJednostkowa),
        ilosc: toFloat(x.ilosc),
        jednostka: safeStr(x.jednostka),
        wartoscOszacowana: toFloat(x.wartoscOszacowana),
        waluta: safeStr(x.waluta),
        dodatkowyOpis: safeStr(x.dodatkowyOpis),
        oznaczenie: safeStr(x.oznaczenie),
        rokProdukcji: safeStr(x.rokProdukcji),
        numerFabryczny: safeStr(x.numerFabryczny),
      },
      update: {
        wycenaJednostkowa: toFloat(x.wycenaJednostkowa),
        ilosc: toFloat(x.ilosc),
        jednostka: safeStr(x.jednostka),
        wartoscOszacowana: toFloat(x.wartoscOszacowana),
        waluta: safeStr(x.waluta),
        dodatkowyOpis: safeStr(x.dodatkowyOpis),
        oznaczenie: safeStr(x.oznaczenie),
        rokProdukcji: safeStr(x.rokProdukcji),
        numerFabryczny: safeStr(x.numerFabryczny),
      },
    });
  }

  if (ob.informacjeSrodkaPienieznego) {
    const x = ob.informacjeSrodkaPienieznego;

    await prisma.informacjeSrodkaPienieznego.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: { sygnatura, idZewnetrzny: uuid, opis: safeStr(x.opis) },
      update: { opis: safeStr(x.opis) },
    });
  }

  if (ob.informacjeNieruchomosc) {
    const x = ob.informacjeNieruchomosc;

    await prisma.informacjeNieruchomosc.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        tytulPrawny: safeStr(x.tytulPrawny) || "",
        wartoscUdzialu: safeStr(x.wartoscUdzialu),
        dodatkowyOpis: safeStr(x.dodatkowyOpis),
      },
      update: {
        tytulPrawny: safeStr(x.tytulPrawny) || "",
        wartoscUdzialu: safeStr(x.wartoscUdzialu),
        dodatkowyOpis: safeStr(x.dodatkowyOpis),
      },
    });
  }

  if (ob.polozenie) {
    const x = ob.polozenie;

    await prisma.polozenie.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        kraj: safeStr(x.kraj),
        kodPocztowy: safeStr(x.kodPocztowy),
        miejscowosc: safeStr(x.miejscowosc),
        ulica: safeStr(x.ulica),
        wojewodztwo: safeStr(x.wojewodztwo),
      },
      update: {
        kraj: safeStr(x.kraj),
        kodPocztowy: safeStr(x.kodPocztowy),
        miejscowosc: safeStr(x.miejscowosc),
        ulica: safeStr(x.ulica),
        wojewodztwo: safeStr(x.wojewodztwo),
      },
    });
  }

  if (ob.informacjeNaleznosci) {
    const x = ob.informacjeNaleznosci;

    await prisma.informacjeNaleznosci.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        opis: safeStr(x.opis),
        wartoscOszacowana: toFloat(x.wartoscOszacowana),
        walutaOszacowana: safeStr(x.walutaOszacowana),
        wartoscNominalna: toFloat(x.wartoscNominalna),
        rodzajOdsetek: safeStr(x.rodzajOdsetek),
        terminZaplaty: safeStr(x.terminZaplaty),
        stawkaOdsetek: safeStr(x.stawkaOdsetek),
      },
      update: {
        opis: safeStr(x.opis),
        wartoscOszacowana: toFloat(x.wartoscOszacowana),
        walutaOszacowana: safeStr(x.walutaOszacowana),
        wartoscNominalna: toFloat(x.wartoscNominalna),
        rodzajOdsetek: safeStr(x.rodzajOdsetek),
        terminZaplaty: safeStr(x.terminZaplaty),
        stawkaOdsetek: safeStr(x.stawkaOdsetek),
      },
    });
  }

  // JSON czasem ma to pole z wielkiej litery
  const ndp =
    ob.InformacjeNaleznosciDanePodstawowe ||
    ob.informacjeNaleznosciDanePodstawowe ||
    null;

  if (ndp) {
    await prisma.informacjeNaleznosciDanePodstawowe.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        nazwa: safeStr(ndp.nazwa),
        krs: safeStr(ndp.krs),
        kodPocztowy: safeStr(ndp.kodPocztowy),
        miejscowosc: safeStr(ndp.miejscowosc),
        imie: safeStr(ndp.imie),
        nazwisko: safeStr(ndp.nazwisko),
        nip: safeStr(ndp.nip),
      },
      update: {
        nazwa: safeStr(ndp.nazwa),
        krs: safeStr(ndp.krs),
        kodPocztowy: safeStr(ndp.kodPocztowy),
        miejscowosc: safeStr(ndp.miejscowosc),
        imie: safeStr(ndp.imie),
        nazwisko: safeStr(ndp.nazwisko),
        nip: safeStr(ndp.nip),
      },
    });
  }

  // 3) PodsumowanieUsuniecia
  if (ob.podsumowanieUsuniecia) {
    const x = ob.podsumowanieUsuniecia;

    await prisma.podsumowanieUsuniecia.upsert({
      where: { sygnatura_idZewnetrzny: { sygnatura, idZewnetrzny: uuid } },
      create: {
        sygnatura,
        idZewnetrzny: uuid,
        sumaUzyskanaWPlan: toFloat(x.sumaUzyskanaWPlan),
        iloscZlikwidowana: toFloat(x.iloscZlikwidowana),
        iloscUsunietaZinnychPrzyczyn: toFloat(x.iloscUsunietaZinnychPrzyczyn),
        iloscPozostala: toFloat(x.iloscPozostala),
        jednostka: safeStr(x.jednostka),
        kwotaZlikwidowana: toFloat(x.kwotaZlikwidowana),
        waluta: safeStr(x.waluta),
        kwotaUsunietaZinnychPrzyczyn: toFloat(x.kwotaUsunietaZinnychPrzyczyn),
        kwotaPozostala: toFloat(x.kwotaPozostala),
      },
      update: {
        sumaUzyskanaWPlan: toFloat(x.sumaUzyskanaWPlan),
        iloscZlikwidowana: toFloat(x.iloscZlikwidowana),
        iloscUsunietaZinnychPrzyczyn: toFloat(x.iloscUsunietaZinnychPrzyczyn),
        iloscPozostala: toFloat(x.iloscPozostala),
        jednostka: safeStr(x.jednostka),
        kwotaZlikwidowana: toFloat(x.kwotaZlikwidowana),
        waluta: safeStr(x.waluta),
        kwotaUsunietaZinnychPrzyczyn: toFloat(x.kwotaUsunietaZinnychPrzyczyn),
        kwotaPozostala: toFloat(x.kwotaPozostala),
      },
    });
  }

  // 4) Usuniecie (1-N): usuń poprzednie i wstaw aktualne
  const us = ob.usuniecie;
  const usArr = Array.isArray(us) ? us : (us ? Object.values(us) : []);

  await prisma.usuniecie.deleteMany({
    where: { sygnatura, idZewnetrzny: uuid },
  });

  if (usArr.length) {
    await prisma.usuniecie.createMany({
      data: usArr.map((u) => ({
        sygnatura,
        idZewnetrzny: uuid,
        dataUsuniecie: toDate(u.dataUsuniecie),
        przyczynaUsuniecia: safeStr(u.przyczynaUsuniecia),
        kwotaUzyskana: toFloat(u.kwotaUzyskana),
        jednostkaMiary: safeStr(u.jednostkaMiary),
        ilosc: toFloat(u.ilosc),
        waluta: safeStr(u.waluta),
        cenaJednostkowa: toFloat(u.cenaJednostkowa),
      })),
    });
  }

  // 5) Podmiot + powiązanie N-N
  if (ob.podmiot) {
    const p = ob.podmiot;
    const key = podmiotKey(p);
    if (key) {
      const byPesel = p.pesel
        ? await prisma.podmiot.findFirst({ where: { pesel: safeStr(p.pesel) } })
        : null;

      const byKrs = !byPesel && p.krs
        ? await prisma.podmiot.findFirst({ where: { krs: safeStr(p.krs) } })
        : null;

      const byNip = !byPesel && !byKrs && p.nip
        ? await prisma.podmiot.findFirst({ where: { nip: safeStr(p.nip) } })
        : null;

      const existing = byPesel || byKrs || byNip;

      const podmiotRow = existing
        ? await prisma.podmiot.update({
            where: { id: existing.id },
            data: {
              imie: safeStr(p.imie),
              nazwisko: safeStr(p.nazwisko),
              miejsceZamieszkania: safeStr(p.miejsceZamieszkania),
              pesel: safeStr(p.pesel),
              nazwa: safeStr(p.nazwa),
              siedziba: safeStr(p.siedziba),
              krs: safeStr(p.krs),
              nip: safeStr(p.nip),
              rodzajIdentyfikatora: safeStr(p.rodzajIdentyfikatora),
              innyIdentyfikator: safeStr(p.innyIdentyfikator),
            },
          })
        : await prisma.podmiot.create({
            data: {
              imie: safeStr(p.imie),
              nazwisko: safeStr(p.nazwisko),
              miejsceZamieszkania: safeStr(p.miejsceZamieszkania),
              pesel: safeStr(p.pesel),
              nazwa: safeStr(p.nazwa),
              siedziba: safeStr(p.siedziba),
              krs: safeStr(p.krs),
              nip: safeStr(p.nip),
              rodzajIdentyfikatora: safeStr(p.rodzajIdentyfikatora),
              innyIdentyfikator: safeStr(p.innyIdentyfikator),
            },
          });

      await prisma.podmiotPowiazanie.upsert({
        where: {
          podmiotId_sygnatura_idZewnetrzny: {
            podmiotId: podmiotRow.id,
            sygnatura,
            idZewnetrzny: uuid,
          },
        },
        create: { podmiotId: podmiotRow.id, sygnatura, idZewnetrzny: uuid },
        update: {},
      });
    }
  }
};

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  page.setDefaultTimeout(120000);
  page.setDefaultNavigationTimeout(120000);

  // bearer token z requestów
  let bearerToken = null;

  page.on("request", (req) => {
    const auth = req.headers()?.["authorization"];
    if (auth?.toLowerCase().startsWith("bearer ")) {
      bearerToken = auth.trim();
    }
  });

  const waitForToken = async (timeoutMs = 60000) => {
    const start = Date.now();
    while (!bearerToken && Date.now() - start < timeoutMs) {
      await sleep(200);
    }
    if (!bearerToken) {
      throw new Error(
        "Nie złapano tokena (bearer). Na otwartej stronie kliknij w UI i wykonaj dowolne wyszukanie, żeby poszły requesty."
      );
    }
    bearerToken = bearerToken.replace(/\s+/g, " ");
    return bearerToken;
  };

  const getJsonInPage = getJsonInPageFactory(page);

  try {
    console.log(`➡ Pobieram ${TAKE} rekordów z SkladnikiMasy...`);

    const skladniki = await prisma.skladnikiMasy.findMany({
      orderBy: { idZewnetrzny: "asc" },
      select: {
        idZewnetrzny: true,
        sygnatura: true,
        grupaSkladnika: true,
        nazwaSkladnika: true,
        typSladnika: true,
      },
    });

    console.log(`➡ Pobrano z DB: ${skladniki.length} rekordów`);

    console.log("➡ Otwieram KRZ RejPub GUI...");
    await page.goto(REJPUB_APP_URL, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("body");

    console.log("➡ Czekam na token...");
    console.log("   Jeśli nie złapie sam: kliknij w UI i zrób wyszukanie (żeby poleciały requesty).");
    const token = await waitForToken(60000);
    console.log("✅ Token złapany:", token.slice(0, 25) + "..." + token.slice(-15));

    console.log(`➡ Pobieram szczegóły i zapisuję do DB (CONCURRENCY=${CONCURRENCY})...`);

    let okCount = 0;
    let failCount = 0;

    await mapWithConcurrency(
      skladniki,
      CONCURRENCY,
      async (it, idx) => {
        const uuid = safeStr(it?.idZewnetrzny);
        const grupa = safeStr(it?.grupaSkladnika);
        const sygnatura = safeStr(it?.sygnatura);

        if (!uuid || !grupa || !sygnatura) {
          failCount += 1;
          console.error(`❌ [${idx + 1}/${skladniki.length}] Brak uuid/grupa/sygnatura`, { uuid, grupa, sygnatura });
          return;
        }

        const url = buildDetailUrl({ grupa, uuid });
        if (!url) {
          failCount += 1;
          console.error(`❌ [${idx + 1}/${skladniki.length}] Nieznana grupaSkladnika: ${grupa} (uuid=${uuid})`);
          return;
        }

        console.log(`➡ [${idx + 1}/${skladniki.length}] GET ${grupa} uuid=${uuid}`);

        const { ok, status, text, error } = await getJsonInPage({ token, url });

        if (!ok) {
          failCount += 1;
          console.error("❌ GET failed", { uuid, grupa, status, error, url });
          return;
        }

        let json = null;
        try {
          json = text ? JSON.parse(text) : null;
        } catch {
          failCount += 1;
          console.error("❌ JSON parse failed", { uuid, grupa, status, url });
          return;
        }

        try {
          await upsertDetailsToDb({ uuid, sygnatura, grupa, json });
          okCount += 1;
          console.log(`✅ [${idx + 1}/${skladniki.length}] Zapisano do DB: ${grupa} uuid=${uuid}`);
        } catch (e) {
          failCount += 1;
          console.error("❌ DB upsert failed", {
            uuid,
            grupa,
            sygnatura,
            message: e?.message || String(e),
          });
        }
      }
    );

    console.log(`🏁 Koniec. OK=${okCount}, FAIL=${failCount}`);
  } catch (err) {
    console.error("❌ Błąd:", err?.message || err);
  } finally {
    await prisma.$disconnect();
    await browser.close();
  }
})();
