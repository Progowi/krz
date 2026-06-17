/*
  Warnings:

  - The primary key for the `KrzDoradca` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `doradcaId` on the `KrzDoradca` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `KrzDoradca` table. All the data in the column will be lost.
  - The primary key for the `KrzDoradcaPostepowanie` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `doradcaId` on the `KrzDoradcaPostepowanie` table. All the data in the column will be lost.
  - Made the column `numerLicencji` on table `KrzDoradca` required. This step will fail if there are existing NULL values in that column.
  - Added the required column `numerLicencji` to the `KrzDoradcaPostepowanie` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "KrzDoradcaPostepowanie" DROP CONSTRAINT "KrzDoradcaPostepowanie_doradcaId_fkey";

-- DropIndex
DROP INDEX "KrzDoradca_doradcaId_key";

-- AlterTable
ALTER TABLE "KrzDoradca" DROP CONSTRAINT "KrzDoradca_pkey",
DROP COLUMN "doradcaId",
DROP COLUMN "id",
ALTER COLUMN "numerLicencji" SET NOT NULL,
ADD CONSTRAINT "KrzDoradca_pkey" PRIMARY KEY ("numerLicencji");

-- AlterTable
ALTER TABLE "KrzDoradcaPostepowanie" DROP CONSTRAINT "KrzDoradcaPostepowanie_pkey",
DROP COLUMN "doradcaId",
ADD COLUMN     "numerLicencji" INTEGER NOT NULL,
ADD CONSTRAINT "KrzDoradcaPostepowanie_pkey" PRIMARY KEY ("numerLicencji", "sygnatura");

-- AddForeignKey
ALTER TABLE "KrzDoradcaPostepowanie" ADD CONSTRAINT "KrzDoradcaPostepowanie_numerLicencji_fkey" FOREIGN KEY ("numerLicencji") REFERENCES "KrzDoradca"("numerLicencji") ON DELETE CASCADE ON UPDATE CASCADE;
