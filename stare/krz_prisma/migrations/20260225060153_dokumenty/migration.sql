-- CreateEnum
CREATE TYPE "kodKategoria" AS ENUM ('PU', 'ZD', 'PR');

-- CreateEnum
CREATE TYPE "kodPodkategoria" AS ENUM ('U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'U08', 'U09', 'U10', 'U11', 'U12', 'U13', 'U14', 'U15', 'U16', 'U17', 'U18', 'U19', 'U20', 'Z01', 'Z02', 'Z03', 'Z19', 'R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08', 'R09', 'R10', 'R11', 'R12', 'R13', 'R19', 'R20');

-- CreateTable
CREATE TABLE "Obwieszczenia" (
    "dokumentUuidSpr" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,
    "kategoria" "kodKategoria" NOT NULL,
    "podkategoria" "kodPodkategoria" NOT NULL,
    "dataObwieszczenia" TEXT,
    "dataWydaniaPostanowienia" TEXT,
    "numerObwieszczenia" TEXT,
    "sygnaturaPostepowania" TEXT,
    "sadWydajacyPostanowienie" TEXT,
    "nazwaWydzialu" TEXT,
    "nazwaPodmiotu" TEXT,
    "podkategoriaObwieszczenia" TEXT,
    "rodzajSprawy" TEXT,
    "imie" TEXT,
    "nazwisko" TEXT,
    "dataUprawomocnienia" TEXT,
    "dataKoncaZakazuDzialalnosci" TEXT,
    "okresZakazuProwadzeniaDzialalnosci" TEXT,
    "url" TEXT,
    "trescXml" TEXT,

    CONSTRAINT "Obwieszczenia_pkey" PRIMARY KEY ("dokumentUuidSpr")
);
