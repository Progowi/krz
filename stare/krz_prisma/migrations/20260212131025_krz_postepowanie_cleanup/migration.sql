-- CreateTable
CREATE TABLE "KrzDoradca" (
    "id" SERIAL NOT NULL,
    "doradcaId" INTEGER,
    "imie" TEXT,
    "nazwisko" TEXT,
    "adresUlica" TEXT,
    "adresNrBudynku" TEXT,
    "adresNrLokalu" TEXT,
    "adresKodPocztowy" TEXT,
    "adresMiejscowosc" TEXT,
    "adresPanstwo" TEXT,
    "adresOpis" TEXT,
    "adresDoreczElektr" TEXT,
    "adresEmail" TEXT,
    "numeryTelefonow" TEXT[],
    "numerLicencji" INTEGER,
    "dataUzyskaniaLicencji" TIMESTAMP(3),
    "numerDecyzji" TEXT,
    "dataDecyzji" TIMESTAMP(3),
    "kwalifikowany" BOOLEAN,
    "dataUzyskaniaKwalifikacji" TIMESTAMP(3),
    "zawieszony" BOOLEAN,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "KrzDoradca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KrzPostepowanie" (
    "sygnatura" TEXT NOT NULL,
    "wToku" BOOLEAN,
    "sad" TEXT,

    CONSTRAINT "KrzPostepowanie_pkey" PRIMARY KEY ("sygnatura")
);

-- CreateTable
CREATE TABLE "KrzDoradcaPostepowanie" (
    "doradcaId" INTEGER NOT NULL,
    "sygnatura" TEXT NOT NULL,

    CONSTRAINT "KrzDoradcaPostepowanie_pkey" PRIMARY KEY ("doradcaId","sygnatura")
);

-- CreateIndex
CREATE UNIQUE INDEX "KrzDoradca_doradcaId_key" ON "KrzDoradca"("doradcaId");

-- CreateIndex
CREATE INDEX "KrzDoradcaPostepowanie_sygnatura_idx" ON "KrzDoradcaPostepowanie"("sygnatura");

-- AddForeignKey
ALTER TABLE "KrzDoradcaPostepowanie" ADD CONSTRAINT "KrzDoradcaPostepowanie_doradcaId_fkey" FOREIGN KEY ("doradcaId") REFERENCES "KrzDoradca"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KrzDoradcaPostepowanie" ADD CONSTRAINT "KrzDoradcaPostepowanie_sygnatura_fkey" FOREIGN KEY ("sygnatura") REFERENCES "KrzPostepowanie"("sygnatura") ON DELETE CASCADE ON UPDATE CASCADE;
