// src/krz/krz_postepowanie_by_skladniki_masy.js
import puppeteer from "puppeteer";
import { PrismaClient } from "../../krz_prisma/generated/index.js";
import fs from "fs";
import path from "path";
const OUTPUT_FILE = path.join(process.cwd(), "krz_postepowania_by_skladniki_masy.json");

const REJPUB_APP_URL =
  "https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.WyszukiwanieSkladnikowMasy?params=JTdCJTdE&itemId=item-4&seq=0";

const BASE = "https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl";

const TAKE = 10;
const CONCURRENCY = 1;

const prisma = new PrismaClient();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const parseJsonString = (value) => {
  try {
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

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

const endpointsForId = (id) => [
  // {
  //   name: "aktualna-metryka",
  //   url: `${BASE}/api/v1/postepowanie/aktualna-metryka?id=${encodeURIComponent(id)}`,
  // },
  // {
  //   name: "szczegoly",
  //   url: `${BASE}/api/v1/postepowanie/szczegoly?id=${encodeURIComponent(id)}`,
  // },
  {
    name: "obwieszczenie/lista-szczegoly",
    url: `${BASE}/api/v1/postepowanie/obwieszczenie/lista-szczegoly?id=${encodeURIComponent(id)}`,
  },
  // {
  //   name: "uczestnik-doradca/lista-szczegoly",
  //   url: `${BASE}/api/v1/postepowanie/uczestnik-doradca/lista-szczegoly?id=${encodeURIComponent(id)}`,
  // },
];

const ROLE_PODMIOTU_URL = `${BASE}/api/v1/slownik/role-podmiotu?identyfikator=S`;

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  page.setDefaultTimeout(120000);
  page.setDefaultNavigationTimeout(120000);

  // łapiemy bearer tak jak w działającym skrypcie: z dowolnego requestu
  let bearerToken = null;
  page.on("request", (req) => {
    const auth = req.headers()?.["authorization"];
    if (auth?.toLowerCase().startsWith("bearer ")) {
      bearerToken = auth.trim().replace(/\s+/g, " ");
    }
  });

  const waitForToken = async (timeoutMs = 60000) => {
    const start = Date.now();
    while (!bearerToken && Date.now() - start < timeoutMs) {
      await sleep(200);
    }
    if (!bearerToken) {
      throw new Error(
        "Nie złapano tokena (bearer). Kliknij w UI i zrób wyszukanie, żeby poleciały requesty."
      );
    }
    return bearerToken;
  };

  // GET w kontekście strony
  const getJson = async ({ url, token }) => {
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
          let json = null;
          try {
            json = text ? JSON.parse(text) : null;
          } catch {
            json = { __notJson: true, __raw: text };
          }

          return { ok: res.ok, status: res.status, url, result: json };
        } catch (error) {
          return {
            ok: false,
            status: null,
            url,
            error: error?.message || String(error),
            result: null,
          };
        }
      },
      { url, authHeader: token }
    );
  };

  try {
    console.log("➡ Pobieram z bazy unikalne idZewnetrznyPostepowania z SkladnikiMasy (TAKE=2)...");

    // jeśli u Ciebie delegate nazywa się inaczej (np. prisma.SkladnikiMasy), zmień tylko tę linijkę
    const rows = await prisma.skladnikiMasy.findMany({
      where: { idZewnetrznyPostepowania: { not: null } },
      select: { idZewnetrznyPostepowania: true, sygnatura: true },
      distinct: ["idZewnetrznyPostepowania", "sygnatura"],
      orderBy: { idZewnetrznyPostepowania: "asc" },
      // take: TAKE,
    });

    const ids = rows
      .filter((r) => r.idZewnetrznyPostepowania)
      .map((r) => ({
        idZewnetrznyPostepowania: r.idZewnetrznyPostepowania,
        sygnatura: r.sygnatura,
      }));

    console.log("➡ ID postępowań (z mas):", ids);

    console.log("➡ Otwieram KRZ RejPub GUI (żeby złapać bearer)...");
    await page.goto(REJPUB_APP_URL, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("body");

    console.log("➡ Czekam na token...");
    console.log("   Jeśli nie złapie sam: kliknij w UI i zrób wyszukanie.");
    const token = await waitForToken(60000);
    console.log("✅ Token złapany:", token.slice(0, 25) + "..." + token.slice(-15));

    // KLUCZ: przechodzimy na origin BASE (żeby endpointy /postepowanie nie wpadały w CORS)
    console.log("➡ Przechodzę na origin API (BASE), żeby uniknąć CORS...");
    await page.goto(`${BASE}/`, { waitUntil: "domcontentloaded" });
    await page.waitForSelector("body");

    console.log("➡ Pobieram slownik/role-podmiotu?identyfikator=S ...");
    const roles = await getJson({ url: ROLE_PODMIOTU_URL, token });
    console.log("✅ slownik/role-podmiotu:", roles.status, roles.ok ? "OK" : "FAIL");
    if (!roles.ok) console.log("   roles.error:", roles.error);

    console.log("➡ Pobieram dane postępowań dla TAKE=2...");

    await mapWithConcurrency(ids, CONCURRENCY, async (item, idx) => {
      const { idZewnetrznyPostepowania: id, sygnatura } = item;
      const eps = endpointsForId(id);
      let firstResponseLogged = false;
      const calls = await mapWithConcurrency(eps, 2, async (ep) => {
        const r = await getJson({ url: ep.url, token });
        if (!firstResponseLogged) {
          console.log('==== PEŁNY RESPONSE Z API (pierwszy dla id): ====');
          console.dir(r, { depth: 10 });
          firstResponseLogged = true;
        }
        if (!r.ok || !r.result) {
          console.log(`Brak odpowiedzi lub błąd dla ${ep.url}`);
          return;
        }
        // Logujemy klucze odpowiedzi
        const keys = Object.keys(r.result || {});
        console.log(`Klucze odpowiedzi API:`, keys);
        // Szukamy tablicy z dokumentami obwieszczeń
        let lista = null;
        let rawJsonField = null;
        for (const k of keys) {
          if (Array.isArray(r.result[k]) && k.toLowerCase().includes("obwieszczenie")) {
            lista = r.result[k];
            rawJsonField = k;
            console.log(`Znaleziono tablicę dokumentów: ${k} (liczba: ${lista.length})`);
            break;
          }
        }
        if (!lista) {
          // fallback: jeśli cała odpowiedź to tablica
          if (Array.isArray(r.result)) {
            lista = r.result;
            rawJsonField = null;
            console.log(`Odpowiedź to tablica (liczba: ${lista.length})`);
          } else {
            console.log(`Nie znaleziono tablicy dokumentów w odpowiedzi.`);
            return;
          }
        }
        for (const obw of lista) {
          // Zapisujemy sekcje
          for (const sek of obw.sekcjeWlasne || []) {
            const dokumentEntries = Array.isArray(sek.obwieszczenieDokumentJSONObject)
              ? sek.obwieszczenieDokumentJSONObject
              : [];
            // Najpierw dokument, potem sekcja
            await prisma.krzObwieszczenieDokument.upsert({
              where: { idDokumentuObwieszczenia: obw.idDokumentuObwieszczenia },
              update: {
                tytul: sek.tytul,
                sygnatura: sygnatura || obw.sygnatura || id,
              },
              create: {
                idDokumentuObwieszczenia: obw.idDokumentuObwieszczenia,
                tytul: sek.tytul,
                sygnatura: sygnatura || obw.sygnatura || id,
              }
            });
            for (const entry of dokumentEntries) {
              if (!entry?.id) continue;
              await prisma.krzObwieszczenieDokumentJsonEntry.upsert({
                where: {
                  dokumentId_entryId: {
                    dokumentId: obw.idDokumentuObwieszczenia,
                    entryId: entry.id,
                  },
                },
                update: {
                  idZewnetrzne: entry.idZewnetrzne || null,
                  rawJson: parseJsonString(entry.obwieszczenieDokumentJSON),
                },
                create: {
                  dokumentId: obw.idDokumentuObwieszczenia,
                  entryId: entry.id,
                  idZewnetrzne: entry.idZewnetrzne || null,
                  rawJson: parseJsonString(entry.obwieszczenieDokumentJSON),
                },
              });
            }
            await prisma.krzObwieszczenieSekcja.upsert({
              where: { idSekcji: sek.id },
              update: {
                tytul: sek.tytul,
                dokumentId: obw.idDokumentuObwieszczenia,
                sygnatura: sygnatura || obw.sygnatura || id,
              },
              create: {
                idSekcji: sek.id,
                tytul: sek.tytul,
                dokumentId: obw.idDokumentuObwieszczenia,
                sygnatura: sygnatura || obw.sygnatura || id,
              }
            });
            console.log(`Zapisano sekcję i dokument: tytul=${sek.tytul}, sygnatura=${sygnatura || obw.sygnatura || id}`);
          }
        }
      });
      return { index: idx, idZewnetrznyPostepowania: id, endpoints: calls };
    });

    console.log("✅ Zapisano obwieszczenia do bazy na bieżąco.");
  } catch (err) {
    console.error("❌ Błąd:", err?.message || err);
  } finally {
    await prisma.$disconnect();
    await browser.close();
  }
})();
