-- CreateTable
CREATE TABLE "SkladnikiMasy" (
    "idZewnetrzny" TEXT NOT NULL,
    "sygnatura" TEXT NOT NULL,
    "grupaSkladnika" TEXT,
    "nazwaSkladnika" TEXT,
    "typSladnika" TEXT,
    "ilosc" TEXT,
    "pozostalo" TEXT,
    "szacunkowaWycena" TEXT,
    "waluta" TEXT,
    "status" TEXT,
    "podmiot" TEXT,
    "pokazSygnature" BOOLEAN,
    "idBiznesowy" TEXT,
    "idZewnetrznyPostepowania" TEXT,
    "miejscowosc" TEXT,

    CONSTRAINT "SkladnikiMasy_pkey" PRIMARY KEY ("idZewnetrzny")
);

-- CreateIndex
CREATE INDEX "SkladnikiMasy_sygnatura_idx" ON "SkladnikiMasy"("sygnatura");

-- AddForeignKey
ALTER TABLE "SkladnikiMasy" ADD CONSTRAINT "SkladnikiMasy_sygnatura_fkey" FOREIGN KEY ("sygnatura") REFERENCES "KrzPostepowanie"("sygnatura") ON DELETE CASCADE ON UPDATE CASCADE;
