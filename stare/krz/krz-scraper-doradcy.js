import puppeteer from "puppeteer";
import fs from "fs";
import { PrismaClient } from "../../krz_prisma/generated/index.js";

const liczbaDoradcowNaStronie = 2000; // można zwiększyć, ale może być timeout
const KRZ_URL =
  "https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRdrGui.WyszukiwanieDoradcow?params=JTdCJTdE&itemId=item-5&seq=0";

// lista (zwraca obiekt z content)
const LIST_URL =
  `https://krz-rdr-gui-krz-rdr-prod.apps.ocp.prod.ms.gov.pl/rdr-api/wyszukiwarka/doradcy?iloscPostepowanMin=1&pageNumber=0&pageSize=${liczbaDoradcowNaStronie}`;

// detal
const DETAILS_URL = (id) =>
  `https://krz-rdr-gui-krz-rdr-prod.apps.ocp.prod.ms.gov.pl/rdr-api/wyszukiwarka/doradcy/${id}`;

const OUTPUT_FILE = "doradcy.json";
const CONCURRENCY = 10;
const prisma = new PrismaClient();

const browser = await puppeteer.launch({ headless: false });
const page = await browser.newPage();

let bearerToken = null;

page.on("request", (req) => {
  if (!req.url().includes("/rdr-api/")) return;
  const auth = req.headers()["authorization"];
  if (auth?.toLowerCase().startsWith("bearer ")) {
    bearerToken = auth;
  }
});

const waitForToken = async (timeout = 30000) => {
  const start = Date.now();
  while (!bearerToken && Date.now() - start < timeout) {
    await new Promise((r) => setTimeout(r, 200));
  }
  if (!bearerToken) throw new Error("Nie złapano tokena.");
  return bearerToken;
};

const mapWithConcurrency = async (items, limit, mapper) => {
  const results = new Array(items.length);
  let index = 0;

  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const current = index++;
      if (current >= items.length) break;
      results[current] = await mapper(items[current], current);
    }
  });

  await Promise.all(workers);
  return results;
};

const parseDate = (value) => {
  if (!value) return null;
  if (value instanceof Date) return value;
  const normalized = String(value).trim();
  if (!normalized || normalized.toLowerCase() === "null") return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(normalized)) {
    return new Date(`${normalized}T00:00:00.000Z`);
  }
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(normalized)) {
    const [dd, mm, yyyy] = normalized.split(".");
    return new Date(`${yyyy}-${mm}-${dd}T00:00:00.000Z`);
  }
  return null;
};

const toBool = (value) => {
  if (typeof value === "boolean") return value;
  if (value == null) return null;
  const normalized = String(value).trim().toLowerCase();
  if (["tak", "true", "1"].includes(normalized)) return true;
  if (["nie", "false", "0"].includes(normalized)) return false;
  return null;
};

const toArray = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean).map(String);
  if (!value) return [];
  return [String(value)];
};

try {
  console.log("➡ Otwieram stronę...");
  await page.goto(KRZ_URL, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("body");

  console.log("➡ Czekam na token...");
  const token = await waitForToken();

  console.log("➡ Pobieram listę...");
  const listJson = await page.evaluate(async ({ listUrl, authHeader }) => {
    const res = await fetch(listUrl, {
      headers: { Accept: "application/json", Authorization: authHeader },
      credentials: "include",
    });
    return res.json();
  }, { listUrl: LIST_URL, authHeader: token });

  const content = listJson.content || [];

  const ids = content
    .map((x) => x?.id ?? x?.numerLicencji ?? x?.ID)
    .filter(Boolean);

  console.log(`➡ Znaleziono ${ids.length} ID`);

  console.log("➡ Pobieram szczegóły...");

  const details = await mapWithConcurrency(ids, CONCURRENCY, async (id, i) => {
    const detail = await page.evaluate(async ({ url, authHeader }) => {
      const res = await fetch(url, {
        headers: { Accept: "application/json", Authorization: authHeader },
        credentials: "include",
      });
      if (!res.ok) return null;
      return res.json();
    }, { url: DETAILS_URL(id), authHeader: token });

    if ((i + 1) % 50 === 0) {
      console.log(`Pobrano ${i + 1}/${ids.length}`);
    }

    return detail;
  });

  const cleanDetails = details.filter(Boolean);

  const allowedDoradcaKeys = new Set([
    "id",
    "imie",
    "nazwisko",
    "adresUlica",
    "adresNrBudynku",
    "adresNrLokalu",
    "adresKodPocztowy",
    "adresMiejscowosc",
    "adresPanstwo",
    "adresOpis",
    "numeryTelefonow",
    "adresDoreczElektr",
    "adresEmail",
    "numerLicencji",
    "dataUzyskaniaLicencji",
    "numerDecyzji",
    "dataDecyzji",
    "kwalifikowany",
    "dataUzyskaniaKwalifikacji",
    "zawieszony",
    "listaPostepowan"
  ]);
  const allowedPostepowanieKeys = new Set(["sygnatura", "wToku", "sad"]);

  const assertNoUnknownKeys = (item) => {
    const unknownDoradca = Object.keys(item || {}).filter((k) => !allowedDoradcaKeys.has(k));
    if (unknownDoradca.length) {
      console.error("❌ Nieobsługiwane pola doradcy:", unknownDoradca);
      throw new Error("Nieobsługiwane pola doradcy");
    }
    if (Array.isArray(item?.listaPostepowan)) {
      for (const p of item.listaPostepowan) {
        const unknownPost = Object.keys(p || {}).filter((k) => !allowedPostepowanieKeys.has(k));
        if (unknownPost.length) {
          console.error("❌ Nieobsługiwane pola postępowania:", unknownPost);
          throw new Error("Nieobsługiwane pola postępowania");
        }
      }
    }
  };

  console.log("➡ Zapisuję do bazy krz...");
  let upserted = 0;

  for (const item of cleanDetails) {
    assertNoUnknownKeys(item);
    const data = {
      imie: item.imie ?? null,
      nazwisko: item.nazwisko ?? null,
      adresUlica: item.adresUlica ?? null,
      adresNrBudynku: item.adresNrBudynku ?? null,
      adresNrLokalu: item.adresNrLokalu ?? null,
      adresKodPocztowy: item.adresKodPocztowy ?? null,
      adresMiejscowosc: item.adresMiejscowosc ?? null,
      adresPanstwo: item.adresPanstwo ?? null,
      adresOpis: item.adresOpis ?? null,
      adresDoreczElektr: item.adresDoreczElektr ?? null,
      adresEmail: item.adresEmail ?? null,
      numeryTelefonow: toArray(item.numeryTelefonow),
      numerLicencji: item.numerLicencji ?? null,
      dataUzyskaniaLicencji: parseDate(item.dataUzyskaniaLicencji),
      numerDecyzji: item.numerDecyzji ?? null,
      dataDecyzji: parseDate(item.dataDecyzji),
      kwalifikowany: toBool(item.kwalifikowany),
      dataUzyskaniaKwalifikacji: parseDate(item.dataUzyskaniaKwalifikacji),
      zawieszony: toBool(item.zawieszony)
    };

    const postepowania = Array.isArray(item.listaPostepowan)
      ? item.listaPostepowan
          .map((p) => ({
            sygnatura: p.sygnatura ?? null,
            wToku: toBool(p.wToku),
            sad: p.sad ?? null
          }))
          .filter((p) => p.sygnatura)
      : [];

    let doradca;
    if (data.numerLicencji != null) {
      doradca = await prisma.krzDoradca.upsert({
        where: { numerLicencji: data.numerLicencji },
        create: { ...data },
        update: { ...data }
      });
    } else {
      doradca = await prisma.krzDoradca.create({ data });
    }

    await prisma.krzDoradcaPostepowanie.deleteMany({
      where: { numerLicencji: doradca.numerLicencji }
    });

    for (const p of postepowania) {
      await prisma.krzPostepowanie.upsert({
        where: { sygnatura: p.sygnatura },
        create: {
          sygnatura: p.sygnatura,
          wToku: p.wToku,
          sad: p.sad
        },
        update: {
          wToku: p.wToku,
          sad: p.sad
        }
      });
    }

    if (postepowania.length) {
      await prisma.krzDoradcaPostepowanie.createMany({
        data: postepowania.map((p) => ({
          numerLicencji: doradca.numerLicencji,
          sygnatura: p.sygnatura
        })),
        skipDuplicates: true
      });
    }

    upserted += 1;
  }

  console.log(`✅ Zapisano/odświeżono ${upserted} doradców w bazie.`);

  console.log("➡ Zapisuję do pliku JSON...");

  fs.writeFileSync(
    OUTPUT_FILE,
    JSON.stringify(cleanDetails, null, 2),
    "utf-8"
  );

  console.log(`✅ Gotowe. Zapisano ${cleanDetails.length} rekordów do ${OUTPUT_FILE}`);
} catch (err) {
  console.error("❌ Błąd:", err);
} finally {
  await prisma.$disconnect();
  await browser.close();
}
