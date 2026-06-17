/*
  Warnings:

  - You are about to drop the column `rawJson` on the `KrzObwieszczenieDokument` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "KrzObwieszczenieDokument" DROP COLUMN "rawJson";

-- CreateTable
CREATE TABLE "KrzObwieszczenieDokumentJsonEntry" (
    "id" BIGSERIAL NOT NULL,
    "dokumentId" INTEGER NOT NULL,
    "entryId" INTEGER NOT NULL,
    "idZewnetrzne" TEXT,
    "rawJson" JSONB,

    CONSTRAINT "KrzObwieszczenieDokumentJsonEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "KrzObwieszczenieDokumentJsonEntry_dokumentId_idx" ON "KrzObwieszczenieDokumentJsonEntry"("dokumentId");

-- CreateIndex
CREATE INDEX "KrzObwieszczenieDokumentJsonEntry_idZewnetrzne_idx" ON "KrzObwieszczenieDokumentJsonEntry"("idZewnetrzne");

-- CreateIndex
CREATE UNIQUE INDEX "KrzObwieszczenieDokumentJsonEntry_dokumentId_entryId_key" ON "KrzObwieszczenieDokumentJsonEntry"("dokumentId", "entryId");

-- AddForeignKey
ALTER TABLE "KrzObwieszczenieDokumentJsonEntry" ADD CONSTRAINT "KrzObwieszczenieDokumentJsonEntry_dokumentId_fkey" FOREIGN KEY ("dokumentId") REFERENCES "KrzObwieszczenieDokument"("idDokumentuObwieszczenia") ON DELETE CASCADE ON UPDATE CASCADE;
