-- CreateTable
CREATE TABLE "PodstawoweDane" (
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,
    "nazwaSkladnika" TEXT NOT NULL,
    "typSkladnika" TEXT,
    "szacunkowaWycena" DOUBLE PRECISION,
    "waluta" TEXT,
    "status" TEXT NOT NULL,
    "spisMasy" TEXT NOT NULL,
    "ilosc" TEXT,
    "pozostalo" DOUBLE PRECISION,
    "sumaKwotaUzyskaniaPln" DOUBLE PRECISION,
    "iloscZlikwidowana" DOUBLE PRECISION,
    "miejscowosc" TEXT,
    "stanPosredni" TEXT,

    CONSTRAINT "PodstawoweDane_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "InformacjePrawaMajatkowego" (
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,
    "wycenaJednostkowa" DOUBLE PRECISION,
    "ilosc" DOUBLE PRECISION NOT NULL,
    "jednostka" TEXT NOT NULL,
    "wartoscOszacowana" DOUBLE PRECISION,
    "waluta" TEXT,
    "dodatkowyOpis" TEXT,

    CONSTRAINT "InformacjePrawaMajatkowego_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "Podmiot" (
    "id" BIGSERIAL NOT NULL,
    "imie" TEXT,
    "nazwisko" TEXT,
    "miejsceZamieszkania" TEXT,
    "pesel" TEXT,
    "nazwa" TEXT,
    "siedziba" TEXT,
    "krs" TEXT,
    "nip" TEXT,
    "rodzajIdentyfikatora" TEXT,
    "innyIdentyfikator" TEXT,

    CONSTRAINT "Podmiot_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PodmiotPowiazanie" (
    "podmiotId" BIGINT NOT NULL,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "PodmiotPowiazanie_pkey" PRIMARY KEY ("podmiotId","sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "Usuniecie" (
    "id" BIGSERIAL NOT NULL,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,
    "dataUsuniecie" TIMESTAMP(3),
    "przyczynaUsuniecia" TEXT,
    "kwotaUzyskana" DOUBLE PRECISION,
    "jednostkaMiary" TEXT,
    "ilosc" DOUBLE PRECISION,
    "waluta" TEXT,
    "cenaJednostkowa" DOUBLE PRECISION,

    CONSTRAINT "Usuniecie_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PodsumowanieUsuniecia" (
    "sumaUzyskanaWPlan" DOUBLE PRECISION,
    "iloscZlikwidowana" DOUBLE PRECISION,
    "iloscUsunietaZinnychPrzyczyn" DOUBLE PRECISION,
    "iloscPozostala" DOUBLE PRECISION,
    "jednostka" TEXT,
    "kwotaZlikwidowana" DOUBLE PRECISION,
    "waluta" TEXT,
    "kwotaUsunietaZinnychPrzyczyn" DOUBLE PRECISION,
    "kwotaPozostala" DOUBLE PRECISION,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "PodsumowanieUsuniecia_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "InformacjeRuchomosc" (
    "wycenaJednostkowa" DOUBLE PRECISION,
    "ilosc" DOUBLE PRECISION,
    "jednostka" TEXT,
    "wartoscOszacowana" DOUBLE PRECISION,
    "waluta" TEXT,
    "dodatkowyOpis" TEXT,
    "oznaczenie" TEXT,
    "rokProdukcji" TEXT,
    "numerFabryczny" TEXT,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "InformacjeRuchomosc_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "InformacjeSrodkaPienieznego" (
    "opis" TEXT,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "InformacjeSrodkaPienieznego_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "InformacjeNieruchomosc" (
    "tytulPrawny" TEXT NOT NULL,
    "wartoscUdzialu" TEXT,
    "dodatkowyOpis" TEXT,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "InformacjeNieruchomosc_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "Polozenie" (
    "kraj" TEXT,
    "kodPocztowy" TEXT,
    "miejscowosc" TEXT,
    "ulica" TEXT,
    "wojewodztwo" TEXT,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "Polozenie_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "InformacjeNaleznosci" (
    "opis" TEXT,
    "wartoscOszacowana" DOUBLE PRECISION,
    "walutaOszacowana" TEXT,
    "wartoscNominalna" DOUBLE PRECISION,
    "rodzajOdsetek" TEXT,
    "terminZaplaty" TEXT,
    "stawkaOdsetek" TEXT,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "InformacjeNaleznosci_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateTable
CREATE TABLE "InformacjeNaleznosciDanePodstawowe" (
    "nazwa" TEXT,
    "krs" TEXT,
    "kodPocztowy" TEXT,
    "miejscowosc" TEXT,
    "imie" TEXT,
    "nazwisko" TEXT,
    "nip" TEXT,
    "sygnatura" TEXT NOT NULL,
    "idZewnetrzny" TEXT NOT NULL,

    CONSTRAINT "InformacjeNaleznosciDanePodstawowe_pkey" PRIMARY KEY ("sygnatura","idZewnetrzny")
);

-- CreateIndex
CREATE INDEX "PodstawoweDane_sygnatura_idx" ON "PodstawoweDane"("sygnatura");

-- CreateIndex
CREATE INDEX "Podmiot_pesel_idx" ON "Podmiot"("pesel");

-- CreateIndex
CREATE INDEX "Podmiot_krs_idx" ON "Podmiot"("krs");

-- CreateIndex
CREATE INDEX "Podmiot_nip_idx" ON "Podmiot"("nip");

-- CreateIndex
CREATE INDEX "PodmiotPowiazanie_sygnatura_idZewnetrzny_idx" ON "PodmiotPowiazanie"("sygnatura", "idZewnetrzny");

-- CreateIndex
CREATE INDEX "Usuniecie_sygnatura_idZewnetrzny_idx" ON "Usuniecie"("sygnatura", "idZewnetrzny");

-- AddForeignKey
ALTER TABLE "SkladnikiMasy" ADD CONSTRAINT "SkladnikiMasy_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PodstawoweDane" ADD CONSTRAINT "PodstawoweDane_sygnatura_fkey" FOREIGN KEY ("sygnatura") REFERENCES "KrzPostepowanie"("sygnatura") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InformacjePrawaMajatkowego" ADD CONSTRAINT "InformacjePrawaMajatkowego_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PodmiotPowiazanie" ADD CONSTRAINT "PodmiotPowiazanie_podmiotId_fkey" FOREIGN KEY ("podmiotId") REFERENCES "Podmiot"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PodmiotPowiazanie" ADD CONSTRAINT "PodmiotPowiazanie_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Usuniecie" ADD CONSTRAINT "Usuniecie_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PodsumowanieUsuniecia" ADD CONSTRAINT "PodsumowanieUsuniecia_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InformacjeRuchomosc" ADD CONSTRAINT "InformacjeRuchomosc_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InformacjeSrodkaPienieznego" ADD CONSTRAINT "InformacjeSrodkaPienieznego_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InformacjeNieruchomosc" ADD CONSTRAINT "InformacjeNieruchomosc_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Polozenie" ADD CONSTRAINT "Polozenie_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InformacjeNaleznosci" ADD CONSTRAINT "InformacjeNaleznosci_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InformacjeNaleznosciDanePodstawowe" ADD CONSTRAINT "InformacjeNaleznosciDanePodstawowe_sygnatura_idZewnetrzny_fkey" FOREIGN KEY ("sygnatura", "idZewnetrzny") REFERENCES "PodstawoweDane"("sygnatura", "idZewnetrzny") ON DELETE CASCADE ON UPDATE CASCADE;
