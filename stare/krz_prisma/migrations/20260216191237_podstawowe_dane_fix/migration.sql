/*
  Warnings:

  - The `rawJson` column on the `KrzObwieszczenieDokument` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "KrzObwieszczenieDokument" DROP COLUMN "rawJson",
ADD COLUMN     "rawJson" JSONB;
