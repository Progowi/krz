-- DropIndex
DROP INDEX "SkladnikiMasy_sygnatura_idx";

-- CreateIndex
CREATE INDEX "SkladnikiMasy_sygnatura_idZewnetrzny_idx" ON "SkladnikiMasy"("sygnatura", "idZewnetrzny");
