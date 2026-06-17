/*
  Warnings:

  - You are about to drop the column `dokumentUUID` on the `KrzObwieszczenieDokument` table. All the data in the column will be lost.
  - You are about to drop the column `idObwieszczenia` on the `KrzObwieszczenieDokument` table. All the data in the column will be lost.
  - You are about to drop the column `kod` on the `KrzObwieszczenieDokument` table. All the data in the column will be lost.
  - You are about to drop the column `kolejnosc` on the `KrzObwieszczenieDokument` table. All the data in the column will be lost.
  - You are about to drop the column `kolejnosc` on the `KrzObwieszczenieSekcja` table. All the data in the column will be lost.
  - You are about to drop the column `widocznoscTytul` on the `KrzObwieszczenieSekcja` table. All the data in the column will be lost.
  - You are about to drop the column `widocznoscUprawomocnienia` on the `KrzObwieszczenieSekcja` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "KrzObwieszczenieDokument" DROP COLUMN "dokumentUUID",
DROP COLUMN "idObwieszczenia",
DROP COLUMN "kod",
DROP COLUMN "kolejnosc";

-- AlterTable
ALTER TABLE "KrzObwieszczenieSekcja" DROP COLUMN "kolejnosc",
DROP COLUMN "widocznoscTytul",
DROP COLUMN "widocznoscUprawomocnienia";
