/*
  Warnings:

  - You are about to drop the `KrzObwieszczenieDokument` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `KrzObwieszczenieDokumentJsonEntry` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `KrzObwieszczenieSekcja` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "KrzObwieszczenieDokumentJsonEntry" DROP CONSTRAINT "KrzObwieszczenieDokumentJsonEntry_dokumentId_fkey";

-- DropForeignKey
ALTER TABLE "KrzObwieszczenieSekcja" DROP CONSTRAINT "KrzObwieszczenieSekcja_dokumentId_fkey";

-- DropTable
DROP TABLE "KrzObwieszczenieDokument";

-- DropTable
DROP TABLE "KrzObwieszczenieDokumentJsonEntry";

-- DropTable
DROP TABLE "KrzObwieszczenieSekcja";
