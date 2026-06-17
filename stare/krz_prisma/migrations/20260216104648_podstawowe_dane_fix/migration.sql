-- CreateTable
CREATE TABLE "KrzObwieszczenieDokument" (
    "idDokumentuObwieszczenia" INTEGER NOT NULL,
    "idObwieszczenia" INTEGER,
    "kod" TEXT,
    "kolejnosc" INTEGER,
    "tytul" TEXT,
    "dokumentUUID" TEXT,
    "sygnatura" TEXT,

    CONSTRAINT "KrzObwieszczenieDokument_pkey" PRIMARY KEY ("idDokumentuObwieszczenia")
);

-- CreateTable
CREATE TABLE "KrzObwieszczenieSekcja" (
    "idSekcji" INTEGER NOT NULL,
    "dokumentId" INTEGER NOT NULL,
    "kolejnosc" INTEGER,
    "tytul" TEXT,
    "widocznoscTytul" INTEGER,
    "widocznoscUprawomocnienia" INTEGER,
    "sygnatura" TEXT,

    CONSTRAINT "KrzObwieszczenieSekcja_pkey" PRIMARY KEY ("idSekcji")
);

-- AddForeignKey
ALTER TABLE "KrzObwieszczenieSekcja" ADD CONSTRAINT "KrzObwieszczenieSekcja_dokumentId_fkey" FOREIGN KEY ("dokumentId") REFERENCES "KrzObwieszczenieDokument"("idDokumentuObwieszczenia") ON DELETE CASCADE ON UPDATE CASCADE;
