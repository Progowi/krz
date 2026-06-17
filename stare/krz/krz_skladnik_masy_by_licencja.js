// src/krz_skladnik_masy_by_licencja.js
import puppeteer from "puppeteer";
import { PrismaClient } from "../../krz_prisma/generated/index.js";
import fs from "fs";

const REJPUB_APP_URL =
  "https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.WyszukiwanieSkladnikowMasy?params=JTdCJTdE&itemId=item-4&seq=0";

const API_ABS_URL =
  "https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl/api/v1/skladnik-masy/wyszukaj";

const TAKE = 2;        // 2 pierwsze licencje z bazy
const CONCURRENCY = 1; // na razie 1 równolegle
const PAGE = 0;

const OUTPUT_FILE = "skladnik_masy_by_licencja.json";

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

const buildPayload = ({ nrLicencji, page }) => ({
  page,
  formularzeRodzajow: {
    ruchomosc: {
      nazwa: null,
      wycenaJednostkowaOd: null,
      wycenaJednostkowaDo: null,
      wartoscOszacowanaOd: null,
      wartoscOszacowanaDo: null,
      rodzajSklanika: "RU",
    },
    wszystkie: true,
  },
  formularzeOsoby: {},
  formularzSygnatury: {},
  formularzSyndyka: {
    imie: null,
    nazwisko: null,
    nazwa: null,
    numerKrs: null,
    nrLicencji: String(nrLicencji),
  },
});

const safeStr = (v) => {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  return s === "" ? null : s;
};

const safeBool = (v) => {
  if (v === undefined || v === null) return null;
  if (typeof v === "boolean") return v;
  const s = String(v).trim().toLowerCase();
  if (["true", "1", "tak", "yes"].includes(s)) return true;
  if (["false", "0", "nie", "no"].includes(s)) return false;
  return null;
};

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  page.setDefaultTimeout(120000);
  page.setDefaultNavigationTimeout(120000);

  // Łapiemy dowolny bearer token z requestów (bez ograniczania do hosta/ścieżki)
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
        "Nie złapano tokena (bearer). Na otwartej stronie kliknij w UI i wykonaj wyszukanie, żeby poszły requesty."
      );
    }
    bearerToken = bearerToken.replace(/\s+/g, " ");
    return bearerToken;
  };

  const postJson = async ({ token, payload }) => {
    return page.evaluate(
      async ({ url, authHeader, payload }) => {
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: {
              accept: "application/json, text/plain, */*",
              "content-type": "application/json",
              authorization: authHeader,
            },
            body: JSON.stringify(payload),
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
      { url: API_ABS_URL, authHeader: token, payload }
    );
  };

  const saveListaZnalezionychMasToDb = async (lista = []) => {
    if (!Array.isArray(lista) || lista.length === 0) return { postepowania: 0, skladniki: 0 };

    // 1) upewnij się, że postępowania istnieją (relacja wymaga FK)
    const uniqueSygnatury = Array.from(
      new Set(lista.map((x) => safeStr(x?.sygnatura)).filter(Boolean))
    );

    let postepowaniaUpserted = 0;
    for (const sygnatura of uniqueSygnatury) {
      await prisma.krzPostepowanie.upsert({
        where: { sygnatura },
        create: { sygnatura }, // wToku/sad na razie null
        update: {},
      });
      postepowaniaUpserted += 1;
    }

    // 2) upsert składników masy po idZewnetrzny
    let skladnikiUpserted = 0;

    for (const it of lista) {
      const idZewnetrzny = safeStr(it?.idZewnetrzny);
      const sygnatura = safeStr(it?.sygnatura);

      // w Twoim modelu oba są wymagane
      if (!idZewnetrzny || !sygnatura) continue;

      const data = {
        grupaSkladnika: safeStr(it?.grupaSkladnika),
        nazwaSkladnika: safeStr(it?.nazwaSkladnika),
        typSladnika: safeStr(it?.typSladnika),
        ilosc: safeStr(it?.ilosc),
        pozostalo: safeStr(it?.pozostalo),
        szacunkowaWycena: safeStr(it?.szacunkowaWycena),
        waluta: safeStr(it?.waluta),
        status: safeStr(it?.status),
        podmiot: safeStr(it?.podmiot),
        pokazSygnature: safeBool(it?.pokazSygnature),
        idBiznesowy: safeStr(it?.idBiznesowy),
        idZewnetrznyPostepowania: safeStr(it?.idZewnetrznyPostepowania),
        miejscowosc: safeStr(it?.miejscowosc),
      };

      // Prisma delegate nazwie się prisma.skladnikiMasy dla modelu SkladnikiMasy
      await prisma.skladnikiMasy.upsert({
        where: { idZewnetrzny },
  create: { sygnatura, idZewnetrzny, ...data },
  update: { sygnatura, ...data },
      });

      skladnikiUpserted += 1;
    }

    return { postepowania: postepowaniaUpserted, skladniki: skladnikiUpserted };
  };

  try {
    console.log("➡ Pobieram 2 pierwsze numery licencji z bazy...");

    const rows = await prisma.krzDoradca.findMany({
      select: { numerLicencji: true },
      orderBy: { numerLicencji: "asc" },
    });

    const licencje = rows.map((r) => r.numerLicencji);
    console.log("➡ Licencje:", licencje);

    console.log("➡ Otwieram KRZ RejPub GUI (na krz.ms.gov.pl)...");
    await page.goto(REJPUB_APP_URL, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("body");

    console.log("➡ Czekam na token...");
    console.log("   Jeśli nie złapie sam: kliknij w UI i zrób wyszukanie (żeby poleciały requesty).");
    const token = await waitForToken(60000);
    console.log("✅ Token złapany:", token.slice(0, 25) + "..." + token.slice(-15));

    console.log("➡ Wysyłam POST (pełny URL) dla licencji...");

    const results = await mapWithConcurrency(
      licencje,
      CONCURRENCY,
      async (nrLicencji) => {
        const payload = buildPayload({ nrLicencji, page: PAGE });
        const { ok, status, text, error } = await postJson({ token, payload });

        let json = null;
        try {
          json = text ? JSON.parse(text) : null;
        } catch {
          json = { __notJson: true, __raw: text };
        }

        if (!ok) {
          console.error("❌ POST failed", {
            nrLicencji,
            status,
            error,
            url: API_ABS_URL,
            payload,
            body: json,
          });
          return { nrLicencji, ok, status, error, result: json, saved: null };
        }

        const lista = json?.listaZnalezionychMas || [];
        const saved = await saveListaZnalezionychMasToDb(lista);

        console.log(
          `✅ nrLicencji=${nrLicencji} | HTTP ${status} | listaZnalezionychMas=${Array.isArray(lista) ? lista.length : 0
          } | zapisano: postepowania=${saved.postepowania}, skladniki=${saved.skladniki}`
        );

        return { nrLicencji, ok, status, error, result: json, saved };
      }
    );

    console.log("✅ Wyniki:");
    console.dir(results, { depth: null });

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(results, null, 2), "utf-8");
    console.log(`💾 Zapisano wyniki do pliku ${OUTPUT_FILE}`);
  } catch (err) {
    console.error("❌ Błąd:", err?.message || err);
  } finally {
    await prisma.$disconnect();
    await browser.close();
  }
})();
