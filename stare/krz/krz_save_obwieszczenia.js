// Skrypt do zapisu obwieszczeń i sekcji własnych KRZ do bazy
import { PrismaClient } from "../../krz_prisma/generated/index.js";
import fs from "fs";

const prisma = new PrismaClient();
const INPUT_FILE = "krz_postepowania_by_skladniki_masy.json";

async function main() {
  const data = JSON.parse(fs.readFileSync(INPUT_FILE, "utf-8"));
  for (const post of data.results || []) {
    const idZewnetrznyPostepowania = post.idZewnetrznyPostepowania;
    for (const ep of post.endpoints || []) {
      if (!ep.ok || !ep.result) continue;
      // Sprawdź czy jest lista obwieszczeń
      const lista = ep.result?.listaObwieszczen || [];
      for (const obw of lista) {
        // Zapis dokumentu obwieszczenia
        await prisma.krzObwieszczenieDokument.upsert({
          where: { idDokumentuObwieszczenia: obw.idDokumentuObwieszczenia },
          update: {
            tytul: obw.tytul,
            kod: obw.kod,
            kolejnosc: obw.kolejnosc,
            dokumentUUID: obw.dokumentUUID,
            idObwieszczenia: obw.idObwieszczenia,
            sygnatura: obw.sygnatura || idZewnetrznyPostepowania,
          },
          create: {
            idDokumentuObwieszczenia: obw.idDokumentuObwieszczenia,
            tytul: obw.tytul,
            kod: obw.kod,
            kolejnosc: obw.kolejnosc,
            dokumentUUID: obw.dokumentUUID,
            idObwieszczenia: obw.idObwieszczenia,
            sygnatura: obw.sygnatura || idZewnetrznyPostepowania,
          },
        });
        // Zapis sekcji własnych
        for (const sek of obw.sekcjeWlasne || []) {
          await prisma.krzObwieszczenieSekcja.upsert({
            where: { idSekcji: sek.id },
            update: {
              tytul: sek.tytul,
              kolejnosc: sek.kolejnosc,
              widocznoscTytul: sek.widocznoscTytul,
              widocznoscUprawomocnienia: sek.widocznoscUprawomocnienia,
              dokumentId: obw.idDokumentuObwieszczenia,
              sygnatura: obw.sygnatura || idZewnetrznyPostepowania,
            },
            create: {
              idSekcji: sek.id,
              tytul: sek.tytul,
              kolejnosc: sek.kolejnosc,
              widocznoscTytul: sek.widocznoscTytul,
              widocznoscUprawomocnienia: sek.widocznoscUprawomocnienia,
              dokumentId: obw.idDokumentuObwieszczenia,
              sygnatura: obw.sygnatura || idZewnetrznyPostepowania,
            },
          });
        }
      }
    }
  }
  await prisma.$disconnect();
}

main().catch(e => {
  console.error("Błąd zapisu obwieszczeń:", e);
  prisma.$disconnect();
});
