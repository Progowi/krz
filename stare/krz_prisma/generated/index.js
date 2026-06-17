
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/library.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 6.1.0
 * Query Engine version: 11f085a2012c0f4778414c8db2651556ee0ef959
 */
Prisma.prismaVersion = {
  client: "6.1.0",
  engine: "11f085a2012c0f4778414c8db2651556ee0ef959"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}




  const path = require('path')

/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.ObwieszczeniaScalarFieldEnum = {
  dokumentUuidSpr: 'dokumentUuidSpr',
  idZewnetrzny: 'idZewnetrzny',
  kategoria: 'kategoria',
  podkategoria: 'podkategoria',
  dataObwieszczenia: 'dataObwieszczenia',
  dataWydaniaPostanowienia: 'dataWydaniaPostanowienia',
  numerObwieszczenia: 'numerObwieszczenia',
  sygnaturaPostepowania: 'sygnaturaPostepowania',
  sadWydajacyPostanowienie: 'sadWydajacyPostanowienie',
  nazwaWydzialu: 'nazwaWydzialu',
  nazwaPodmiotu: 'nazwaPodmiotu',
  podkategoriaObwieszczenia: 'podkategoriaObwieszczenia',
  rodzajSprawy: 'rodzajSprawy',
  imie: 'imie',
  nazwisko: 'nazwisko',
  dataUprawomocnienia: 'dataUprawomocnienia',
  dataKoncaZakazuDzialalnosci: 'dataKoncaZakazuDzialalnosci',
  okresZakazuProwadzeniaDzialalnosci: 'okresZakazuProwadzeniaDzialalnosci',
  url: 'url',
  trescXml: 'trescXml'
};

exports.Prisma.KrzDoradcaScalarFieldEnum = {
  numerLicencji: 'numerLicencji',
  imie: 'imie',
  nazwisko: 'nazwisko',
  adresUlica: 'adresUlica',
  adresNrBudynku: 'adresNrBudynku',
  adresNrLokalu: 'adresNrLokalu',
  adresKodPocztowy: 'adresKodPocztowy',
  adresMiejscowosc: 'adresMiejscowosc',
  adresPanstwo: 'adresPanstwo',
  adresOpis: 'adresOpis',
  adresDoreczElektr: 'adresDoreczElektr',
  adresEmail: 'adresEmail',
  numeryTelefonow: 'numeryTelefonow',
  dataUzyskaniaLicencji: 'dataUzyskaniaLicencji',
  numerDecyzji: 'numerDecyzji',
  dataDecyzji: 'dataDecyzji',
  kwalifikowany: 'kwalifikowany',
  dataUzyskaniaKwalifikacji: 'dataUzyskaniaKwalifikacji',
  zawieszony: 'zawieszony',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.KrzPostepowanieScalarFieldEnum = {
  sygnatura: 'sygnatura',
  wToku: 'wToku',
  sad: 'sad'
};

exports.Prisma.SkladnikiMasyScalarFieldEnum = {
  idZewnetrzny: 'idZewnetrzny',
  sygnatura: 'sygnatura',
  grupaSkladnika: 'grupaSkladnika',
  nazwaSkladnika: 'nazwaSkladnika',
  typSladnika: 'typSladnika',
  ilosc: 'ilosc',
  pozostalo: 'pozostalo',
  szacunkowaWycena: 'szacunkowaWycena',
  waluta: 'waluta',
  status: 'status',
  podmiot: 'podmiot',
  pokazSygnature: 'pokazSygnature',
  idBiznesowy: 'idBiznesowy',
  idZewnetrznyPostepowania: 'idZewnetrznyPostepowania',
  miejscowosc: 'miejscowosc'
};

exports.Prisma.KrzDoradcaPostepowanieScalarFieldEnum = {
  numerLicencji: 'numerLicencji',
  sygnatura: 'sygnatura'
};

exports.Prisma.PodstawoweDaneScalarFieldEnum = {
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny',
  nazwaSkladnika: 'nazwaSkladnika',
  typSkladnika: 'typSkladnika',
  szacunkowaWycena: 'szacunkowaWycena',
  waluta: 'waluta',
  status: 'status',
  spisMasy: 'spisMasy',
  ilosc: 'ilosc',
  pozostalo: 'pozostalo',
  sumaKwotaUzyskaniaPln: 'sumaKwotaUzyskaniaPln',
  iloscZlikwidowana: 'iloscZlikwidowana',
  miejscowosc: 'miejscowosc',
  stanPosredni: 'stanPosredni'
};

exports.Prisma.InformacjePrawaMajatkowegoScalarFieldEnum = {
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny',
  wycenaJednostkowa: 'wycenaJednostkowa',
  ilosc: 'ilosc',
  jednostka: 'jednostka',
  wartoscOszacowana: 'wartoscOszacowana',
  waluta: 'waluta',
  dodatkowyOpis: 'dodatkowyOpis'
};

exports.Prisma.PodmiotScalarFieldEnum = {
  id: 'id',
  imie: 'imie',
  nazwisko: 'nazwisko',
  miejsceZamieszkania: 'miejsceZamieszkania',
  pesel: 'pesel',
  nazwa: 'nazwa',
  siedziba: 'siedziba',
  krs: 'krs',
  nip: 'nip',
  rodzajIdentyfikatora: 'rodzajIdentyfikatora',
  innyIdentyfikator: 'innyIdentyfikator'
};

exports.Prisma.PodmiotPowiazanieScalarFieldEnum = {
  podmiotId: 'podmiotId',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.UsuniecieScalarFieldEnum = {
  id: 'id',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny',
  dataUsuniecie: 'dataUsuniecie',
  przyczynaUsuniecia: 'przyczynaUsuniecia',
  kwotaUzyskana: 'kwotaUzyskana',
  jednostkaMiary: 'jednostkaMiary',
  ilosc: 'ilosc',
  waluta: 'waluta',
  cenaJednostkowa: 'cenaJednostkowa'
};

exports.Prisma.PodsumowanieUsunieciaScalarFieldEnum = {
  sumaUzyskanaWPlan: 'sumaUzyskanaWPlan',
  iloscZlikwidowana: 'iloscZlikwidowana',
  iloscUsunietaZinnychPrzyczyn: 'iloscUsunietaZinnychPrzyczyn',
  iloscPozostala: 'iloscPozostala',
  jednostka: 'jednostka',
  kwotaZlikwidowana: 'kwotaZlikwidowana',
  waluta: 'waluta',
  kwotaUsunietaZinnychPrzyczyn: 'kwotaUsunietaZinnychPrzyczyn',
  kwotaPozostala: 'kwotaPozostala',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.InformacjeRuchomoscScalarFieldEnum = {
  wycenaJednostkowa: 'wycenaJednostkowa',
  ilosc: 'ilosc',
  jednostka: 'jednostka',
  wartoscOszacowana: 'wartoscOszacowana',
  waluta: 'waluta',
  dodatkowyOpis: 'dodatkowyOpis',
  oznaczenie: 'oznaczenie',
  rokProdukcji: 'rokProdukcji',
  numerFabryczny: 'numerFabryczny',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.InformacjeSrodkaPienieznegoScalarFieldEnum = {
  opis: 'opis',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.InformacjeNieruchomoscScalarFieldEnum = {
  tytulPrawny: 'tytulPrawny',
  wartoscUdzialu: 'wartoscUdzialu',
  dodatkowyOpis: 'dodatkowyOpis',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.PolozenieScalarFieldEnum = {
  kraj: 'kraj',
  kodPocztowy: 'kodPocztowy',
  miejscowosc: 'miejscowosc',
  ulica: 'ulica',
  wojewodztwo: 'wojewodztwo',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.InformacjeNaleznosciScalarFieldEnum = {
  opis: 'opis',
  wartoscOszacowana: 'wartoscOszacowana',
  walutaOszacowana: 'walutaOszacowana',
  wartoscNominalna: 'wartoscNominalna',
  rodzajOdsetek: 'rodzajOdsetek',
  terminZaplaty: 'terminZaplaty',
  stawkaOdsetek: 'stawkaOdsetek',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.InformacjeNaleznosciDanePodstawoweScalarFieldEnum = {
  nazwa: 'nazwa',
  krs: 'krs',
  kodPocztowy: 'kodPocztowy',
  miejscowosc: 'miejscowosc',
  imie: 'imie',
  nazwisko: 'nazwisko',
  nip: 'nip',
  sygnatura: 'sygnatura',
  idZewnetrzny: 'idZewnetrzny'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.kodKategoria = exports.$Enums.kodKategoria = {
  PU: 'PU',
  ZD: 'ZD',
  PR: 'PR'
};

exports.kodPodkategoria = exports.$Enums.kodPodkategoria = {
  U01: 'U01',
  U02: 'U02',
  U03: 'U03',
  U04: 'U04',
  U05: 'U05',
  U06: 'U06',
  U07: 'U07',
  U08: 'U08',
  U09: 'U09',
  U10: 'U10',
  U11: 'U11',
  U12: 'U12',
  U13: 'U13',
  U14: 'U14',
  U15: 'U15',
  U16: 'U16',
  U17: 'U17',
  U18: 'U18',
  U19: 'U19',
  U20: 'U20',
  Z01: 'Z01',
  Z02: 'Z02',
  Z03: 'Z03',
  Z19: 'Z19',
  R01: 'R01',
  R02: 'R02',
  R03: 'R03',
  R04: 'R04',
  R05: 'R05',
  R06: 'R06',
  R07: 'R07',
  R08: 'R08',
  R09: 'R09',
  R10: 'R10',
  R11: 'R11',
  R12: 'R12',
  R13: 'R13',
  R19: 'R19',
  R20: 'R20'
};

exports.Prisma.ModelName = {
  Obwieszczenia: 'Obwieszczenia',
  KrzDoradca: 'KrzDoradca',
  KrzPostepowanie: 'KrzPostepowanie',
  SkladnikiMasy: 'SkladnikiMasy',
  KrzDoradcaPostepowanie: 'KrzDoradcaPostepowanie',
  PodstawoweDane: 'PodstawoweDane',
  InformacjePrawaMajatkowego: 'InformacjePrawaMajatkowego',
  Podmiot: 'Podmiot',
  PodmiotPowiazanie: 'PodmiotPowiazanie',
  Usuniecie: 'Usuniecie',
  PodsumowanieUsuniecia: 'PodsumowanieUsuniecia',
  InformacjeRuchomosc: 'InformacjeRuchomosc',
  InformacjeSrodkaPienieznego: 'InformacjeSrodkaPienieznego',
  InformacjeNieruchomosc: 'InformacjeNieruchomosc',
  Polozenie: 'Polozenie',
  InformacjeNaleznosci: 'InformacjeNaleznosci',
  InformacjeNaleznosciDanePodstawowe: 'InformacjeNaleznosciDanePodstawowe'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "/Users/pawelrogowicz/Projects/ekw/web-scraping-app/krz_prisma/generated",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "darwin-arm64",
        "native": true
      }
    ],
    "previewFeatures": [],
    "sourceFilePath": "/Users/pawelrogowicz/Projects/ekw/web-scraping-app/krz_prisma/schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null
  },
  "relativePath": "..",
  "clientVersion": "6.1.0",
  "engineVersion": "11f085a2012c0f4778414c8db2651556ee0ef959",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "postgresql",
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL_KRZ",
        "value": null
      }
    }
  },
  "inlineSchema": "datasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL_KRZ\")\n}\n\ngenerator client {\n  provider = \"prisma-client-js\"\n  output   = \"../krz_prisma/generated\"\n}\n\nenum kodKategoria {\n  PU // Postępowanie upadłościowe\n  ZD // Zakaz prowadzenia działalności gospodarczej\n  PR // Postępowanie restrukturyzacyjne\n}\n\nenum kodPodkategoria {\n  // --- Podkategorie dla PU (Postępowanie upadłościowe) ---\n  U01 // Wniosek o ogłoszenie upadłości złożony przez dłużnika\n  U02 // Zabezpieczenie majątku\n  U03 // Ogłoszenie upadłości/oddalenie wniosku (art. 13 p.u.)\n  U04 // Wtórne postępowanie upadłościowe\n  U05 // Uznanie orzeczenia o wszczęciu zagranicznego postępowania upadłościowego\n  U06 // Przygotowana likwidacja\n  U07 // Syndyk/Zastępca syndyka/Syndyk tymczasowy\n  U08 // Zgromadzenie wierzycieli\n  U09 // Masa upadłości\n  U10 // Lista wierzytelności\n  U11 // Plan podziału\n  U12 // Zakończenie /umorzenie/uchylenie postępowania upadłościowego\n  U13 // Plan spłaty/umorzenie zobowiązań/warunkowe umorzenie zobowiązań\n  U14 // Układ konsumencki/Układ w upadłości/Układ we wtórnym postępowaniu upadłościowym\n  U15 // Inne\n  U16 // Nadzorca sądowy w układzie konsumenckim\n  U17 // Uchylone postanowienia/zarządzenia\n  U18 // Zarządca zagraniczny\n  U19 // Sprostowane postanowienia/zarządzenia\n  U20 // Łączenie/rozłączenie postępowań upadłościowych\n\n  // --- Podkategorie dla ZD (Zakaz prowadzenia działalności gospodarczej) ---\n  Z01 // Orzeczenie zakazu prowadzenia działalności gospodarczej\n  Z02 // Inne\n  Z03 // Uchylone postanowienia/zarządzenia\n  Z19 // Sprostowane postanowienia/zarządzenia\n\n  // --- Podkategorie dla PR (Postępowanie restrukturyzacyjne) ---\n  R01 // Wniosek restrukturyzacyjny złożony przez dłużnika\n  R02 // Zabezpieczenie majątku\n  R03 // Otwarcie postępowania restrukturyzacyjnego\n  R04 // Nadzorca sądowy/Zarządca/Nadzorca wykonania układu\n  R05 // Spis wierzytelności/Spis wierzytelności spornych\n  R06 // Zgromadzenie wierzycieli\n  R07 // Sprawozdania\n  R08 // Układ\n  R09 // Zakończenie/umorzenie postępowania restrukturyzacyjnego\n  R10 // Inne\n  R11 // Dzień układowy\n  R12 // Uchylone postanowienia/zarządzenia\n  R13 // Odrębny plan podziału\n  R19 // Sprostowane postanowienia/zarządzenia\n  R20 // Łączenie/rozłączenie postępowań restrukturyzacyjnych\n}\n\nmodel Obwieszczenia {\n  dokumentUuidSpr                    String          @id\n  idZewnetrzny                       String\n  kategoria                          kodKategoria\n  podkategoria                       kodPodkategoria\n  dataObwieszczenia                  String?\n  dataWydaniaPostanowienia           String?\n  numerObwieszczenia                 String?\n  sygnaturaPostepowania              String?\n  sadWydajacyPostanowienie           String?\n  nazwaWydzialu                      String?\n  nazwaPodmiotu                      String?\n  podkategoriaObwieszczenia          String?\n  rodzajSprawy                       String?\n  imie                               String?\n  nazwisko                           String?\n  dataUprawomocnienia                String?\n  dataKoncaZakazuDzialalnosci        String?\n  okresZakazuProwadzeniaDzialalnosci String?\n  url                                String?\n  trescXml                           String?         @db.Text\n}\n\nmodel KrzDoradca {\n  numerLicencji             Int       @id\n  imie                      String?\n  nazwisko                  String?\n  adresUlica                String?\n  adresNrBudynku            String?\n  adresNrLokalu             String?\n  adresKodPocztowy          String?\n  adresMiejscowosc          String?\n  adresPanstwo              String?\n  adresOpis                 String?\n  adresDoreczElektr         String?\n  adresEmail                String?\n  numeryTelefonow           String[]\n  dataUzyskaniaLicencji     DateTime?\n  numerDecyzji              String?\n  dataDecyzji               DateTime?\n  kwalifikowany             Boolean?\n  dataUzyskaniaKwalifikacji DateTime?\n  zawieszony                Boolean?\n\n  postepowania KrzDoradcaPostepowanie[]\n\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}\n\nmodel KrzPostepowanie {\n  sygnatura String   @id\n  wToku     Boolean?\n  sad       String?\n\n  doradcy    KrzDoradcaPostepowanie[]\n  skladniki  SkladnikiMasy[]\n  podstawowe PodstawoweDane[]\n}\n\nmodel SkladnikiMasy {\n  idZewnetrzny String @id\n  sygnatura    String\n\n  postepowanie KrzPostepowanie @relation(fields: [sygnatura], references: [sygnatura], onDelete: Cascade)\n\n  grupaSkladnika           String?\n  nazwaSkladnika           String?\n  typSladnika              String?\n  ilosc                    String?\n  pozostalo                String?\n  szacunkowaWycena         String?\n  waluta                   String?\n  status                   String?\n  podmiot                  String?\n  pokazSygnature           Boolean?\n  idBiznesowy              String?\n  idZewnetrznyPostepowania String?\n  miejscowosc              String?\n\n  @@index([sygnatura, idZewnetrzny])\n}\n\nmodel KrzDoradcaPostepowanie {\n  numerLicencji Int\n  sygnatura     String\n\n  doradca      KrzDoradca      @relation(fields: [numerLicencji], references: [numerLicencji], onDelete: Cascade)\n  postepowanie KrzPostepowanie @relation(fields: [sygnatura], references: [sygnatura], onDelete: Cascade)\n\n  @@id([numerLicencji, sygnatura])\n  @@index([sygnatura])\n}\n\n//\n// CENTRALNA TABELA SPIĘCIA: (sygnatura, idZewnetrzny)\n//\nmodel PodstawoweDane {\n  sygnatura    String\n  idZewnetrzny String\n\n  postepowanie KrzPostepowanie @relation(fields: [sygnatura], references: [sygnatura], onDelete: Cascade)\n\n  nazwaSkladnika        String\n  typSkladnika          String?\n  szacunkowaWycena      Float?\n  waluta                String?\n  status                String\n  spisMasy              String\n  ilosc                 String?\n  pozostalo             Float?\n  sumaKwotaUzyskaniaPln Float?\n  iloscZlikwidowana     Float?\n  miejscowosc           String?\n  stanPosredni          String?\n\n  // relacje\n  informacjePrawaMajatkowego         InformacjePrawaMajatkowego?\n  podsumowanieUsuniecia              PodsumowanieUsuniecia?\n  informacjeRuchomosc                InformacjeRuchomosc?\n  informacjeSrodkaPienieznego        InformacjeSrodkaPienieznego?\n  informacjeNieruchomosc             InformacjeNieruchomosc?\n  polozenie                          Polozenie?\n  informacjeNaleznosci               InformacjeNaleznosci?\n  informacjeNaleznosciDanePodstawowe InformacjeNaleznosciDanePodstawowe?\n\n  // 1-N: wiele usunięć\n  usuniecie Usuniecie[]\n\n  // N-N: podmiot może mieć wiele (sygnatura,idZewnetrzny)\n  podmioty PodmiotPowiazanie[]\n\n  @@id([sygnatura, idZewnetrzny])\n  @@index([sygnatura])\n}\n\nmodel InformacjePrawaMajatkowego {\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  wycenaJednostkowa Float?\n  ilosc             Float\n  jednostka         String\n  wartoscOszacowana Float?\n  waluta            String?\n  dodatkowyOpis     String?\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel Podmiot {\n  id BigInt @id @default(autoincrement())\n\n  imie                 String?\n  nazwisko             String?\n  miejsceZamieszkania  String?\n  pesel                String?\n  nazwa                String?\n  siedziba             String?\n  krs                  String?\n  nip                  String?\n  rodzajIdentyfikatora String?\n  innyIdentyfikator    String?\n\n  powiazania PodmiotPowiazanie[]\n\n  @@index([pesel])\n  @@index([krs])\n  @@index([nip])\n}\n\nmodel PodmiotPowiazanie {\n  podmiotId    BigInt\n  sygnatura    String\n  idZewnetrzny String\n\n  podmiot    Podmiot        @relation(fields: [podmiotId], references: [id], onDelete: Cascade)\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([podmiotId, sygnatura, idZewnetrzny])\n  @@index([sygnatura, idZewnetrzny])\n}\n\n//\n// USUNIĘCIE: wiele rekordów dla (sygnatura, idZewnetrzny)\n//\nmodel Usuniecie {\n  id BigInt @id @default(autoincrement())\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  dataUsuniecie      DateTime?\n  przyczynaUsuniecia String?\n  kwotaUzyskana      Float?\n  jednostkaMiary     String?\n  ilosc              Float?\n  waluta             String?\n  cenaJednostkowa    Float?\n\n  @@index([sygnatura, idZewnetrzny])\n}\n\nmodel PodsumowanieUsuniecia {\n  sumaUzyskanaWPlan            Float?\n  iloscZlikwidowana            Float?\n  iloscUsunietaZinnychPrzyczyn Float?\n  iloscPozostala               Float?\n  jednostka                    String?\n  kwotaZlikwidowana            Float?\n  waluta                       String?\n  kwotaUsunietaZinnychPrzyczyn Float?\n  kwotaPozostala               Float?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel InformacjeRuchomosc {\n  wycenaJednostkowa Float?\n  ilosc             Float?\n  jednostka         String?\n  wartoscOszacowana Float?\n  waluta            String?\n  dodatkowyOpis     String?\n  oznaczenie        String?\n  rokProdukcji      String?\n  numerFabryczny    String?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel InformacjeSrodkaPienieznego {\n  opis String?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel InformacjeNieruchomosc {\n  tytulPrawny    String\n  wartoscUdzialu String?\n  dodatkowyOpis  String?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel Polozenie {\n  kraj        String?\n  kodPocztowy String?\n  miejscowosc String?\n  ulica       String?\n  wojewodztwo String?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel InformacjeNaleznosci {\n  opis              String?\n  wartoscOszacowana Float?\n  walutaOszacowana  String?\n  wartoscNominalna  Float?\n  rodzajOdsetek     String?\n  terminZaplaty     String?\n  stawkaOdsetek     String?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n\nmodel InformacjeNaleznosciDanePodstawowe {\n  nazwa       String?\n  krs         String?\n  kodPocztowy String?\n  miejscowosc String?\n  imie        String?\n  nazwisko    String?\n  nip         String?\n\n  sygnatura    String\n  idZewnetrzny String\n\n  podstawowe PodstawoweDane @relation(fields: [sygnatura, idZewnetrzny], references: [sygnatura, idZewnetrzny], onDelete: Cascade)\n\n  @@id([sygnatura, idZewnetrzny])\n}\n",
  "inlineSchemaHash": "49d6c86aec69fe096c4ef892280683d96498919df9de5fb117ec96b033d88a84",
  "copyEngine": true
}

const fs = require('fs')

config.dirname = __dirname
if (!fs.existsSync(path.join(__dirname, 'schema.prisma'))) {
  const alternativePaths = [
    "../../krz_prisma/generated",
    "../krz_prisma/generated",
  ]
  
  const alternativePath = alternativePaths.find((altPath) => {
    return fs.existsSync(path.join(process.cwd(), altPath, 'schema.prisma'))
  }) ?? alternativePaths[0]

  config.dirname = path.join(process.cwd(), alternativePath)
  config.isBundled = true
}

config.runtimeDataModel = JSON.parse("{\"models\":{\"Obwieszczenia\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"dokumentUuidSpr\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kategoria\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"kodKategoria\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podkategoria\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"kodPodkategoria\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataObwieszczenia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataWydaniaPostanowienia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numerObwieszczenia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnaturaPostepowania\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sadWydajacyPostanowienie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwaWydzialu\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwaPodmiotu\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podkategoriaObwieszczenia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"rodzajSprawy\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"imie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwisko\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataUprawomocnienia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataKoncaZakazuDzialalnosci\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"okresZakazuProwadzeniaDzialalnosci\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"url\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"trescXml\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":[\"Text\",[]],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"KrzDoradca\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"numerLicencji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Int\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"imie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwisko\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresUlica\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresNrBudynku\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresNrLokalu\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresKodPocztowy\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresMiejscowosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresPanstwo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresOpis\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresDoreczElektr\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"adresEmail\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numeryTelefonow\",\"kind\":\"scalar\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataUzyskaniaLicencji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numerDecyzji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataDecyzji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kwalifikowany\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Boolean\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataUzyskaniaKwalifikacji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"zawieszony\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Boolean\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"postepowania\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"KrzDoradcaPostepowanie\",\"nativeType\":null,\"relationName\":\"KrzDoradcaToKrzDoradcaPostepowanie\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"nativeType\":null,\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":true}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"KrzPostepowanie\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wToku\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Boolean\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sad\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"doradcy\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"KrzDoradcaPostepowanie\",\"nativeType\":null,\"relationName\":\"KrzDoradcaPostepowanieToKrzPostepowanie\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"skladniki\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"SkladnikiMasy\",\"nativeType\":null,\"relationName\":\"KrzPostepowanieToSkladnikiMasy\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"KrzPostepowanieToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"SkladnikiMasy\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"postepowanie\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"KrzPostepowanie\",\"nativeType\":null,\"relationName\":\"KrzPostepowanieToSkladnikiMasy\",\"relationFromFields\":[\"sygnatura\"],\"relationToFields\":[\"sygnatura\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"grupaSkladnika\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwaSkladnika\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"typSladnika\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ilosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pozostalo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"szacunkowaWycena\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"waluta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podmiot\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pokazSygnature\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Boolean\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idBiznesowy\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrznyPostepowania\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"miejscowosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"KrzDoradcaPostepowanie\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"numerLicencji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"Int\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"doradca\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"KrzDoradca\",\"nativeType\":null,\"relationName\":\"KrzDoradcaToKrzDoradcaPostepowanie\",\"relationFromFields\":[\"numerLicencji\"],\"relationToFields\":[\"numerLicencji\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"postepowanie\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"KrzPostepowanie\",\"nativeType\":null,\"relationName\":\"KrzDoradcaPostepowanieToKrzPostepowanie\",\"relationFromFields\":[\"sygnatura\"],\"relationToFields\":[\"sygnatura\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"numerLicencji\",\"sygnatura\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"PodstawoweDane\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"postepowanie\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"KrzPostepowanie\",\"nativeType\":null,\"relationName\":\"KrzPostepowanieToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\"],\"relationToFields\":[\"sygnatura\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwaSkladnika\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"typSkladnika\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"szacunkowaWycena\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"waluta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"spisMasy\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ilosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pozostalo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sumaKwotaUzyskaniaPln\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"iloscZlikwidowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"miejscowosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"stanPosredni\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"informacjePrawaMajatkowego\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"InformacjePrawaMajatkowego\",\"nativeType\":null,\"relationName\":\"InformacjePrawaMajatkowegoToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podsumowanieUsuniecia\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodsumowanieUsuniecia\",\"nativeType\":null,\"relationName\":\"PodstawoweDaneToPodsumowanieUsuniecia\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"informacjeRuchomosc\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"InformacjeRuchomosc\",\"nativeType\":null,\"relationName\":\"InformacjeRuchomoscToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"informacjeSrodkaPienieznego\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"InformacjeSrodkaPienieznego\",\"nativeType\":null,\"relationName\":\"InformacjeSrodkaPienieznegoToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"informacjeNieruchomosc\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"InformacjeNieruchomosc\",\"nativeType\":null,\"relationName\":\"InformacjeNieruchomoscToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"polozenie\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Polozenie\",\"nativeType\":null,\"relationName\":\"PodstawoweDaneToPolozenie\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"informacjeNaleznosci\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"InformacjeNaleznosci\",\"nativeType\":null,\"relationName\":\"InformacjeNaleznosciToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"informacjeNaleznosciDanePodstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"InformacjeNaleznosciDanePodstawowe\",\"nativeType\":null,\"relationName\":\"InformacjeNaleznosciDanePodstawoweToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"usuniecie\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Usuniecie\",\"nativeType\":null,\"relationName\":\"PodstawoweDaneToUsuniecie\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podmioty\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodmiotPowiazanie\",\"nativeType\":null,\"relationName\":\"PodmiotPowiazanieToPodstawoweDane\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"InformacjePrawaMajatkowego\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"InformacjePrawaMajatkowegoToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wycenaJednostkowa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ilosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"jednostka\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wartoscOszacowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"waluta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dodatkowyOpis\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Podmiot\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"BigInt\",\"nativeType\":null,\"default\":{\"name\":\"autoincrement\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"imie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwisko\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"miejsceZamieszkania\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pesel\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"siedziba\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"krs\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"rodzajIdentyfikatora\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"innyIdentyfikator\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"powiazania\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodmiotPowiazanie\",\"nativeType\":null,\"relationName\":\"PodmiotToPodmiotPowiazanie\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"PodmiotPowiazanie\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"podmiotId\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"BigInt\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podmiot\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Podmiot\",\"nativeType\":null,\"relationName\":\"PodmiotToPodmiotPowiazanie\",\"relationFromFields\":[\"podmiotId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"PodmiotPowiazanieToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"podmiotId\",\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Usuniecie\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"BigInt\",\"nativeType\":null,\"default\":{\"name\":\"autoincrement\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"PodstawoweDaneToUsuniecie\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dataUsuniecie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"przyczynaUsuniecia\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kwotaUzyskana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"jednostkaMiary\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ilosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"waluta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"cenaJednostkowa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"PodsumowanieUsuniecia\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"sumaUzyskanaWPlan\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"iloscZlikwidowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"iloscUsunietaZinnychPrzyczyn\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"iloscPozostala\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"jednostka\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kwotaZlikwidowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"waluta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kwotaUsunietaZinnychPrzyczyn\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kwotaPozostala\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"PodstawoweDaneToPodsumowanieUsuniecia\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"InformacjeRuchomosc\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"wycenaJednostkowa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ilosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"jednostka\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wartoscOszacowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"waluta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dodatkowyOpis\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"oznaczenie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"rokProdukcji\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"numerFabryczny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"InformacjeRuchomoscToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"InformacjeSrodkaPienieznego\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"opis\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"InformacjeSrodkaPienieznegoToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"InformacjeNieruchomosc\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"tytulPrawny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wartoscUdzialu\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"dodatkowyOpis\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"InformacjeNieruchomoscToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Polozenie\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"kraj\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kodPocztowy\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"miejscowosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"ulica\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wojewodztwo\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"PodstawoweDaneToPolozenie\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"InformacjeNaleznosci\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"opis\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wartoscOszacowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"walutaOszacowana\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"wartoscNominalna\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Float\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"rodzajOdsetek\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"terminZaplaty\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"stawkaOdsetek\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"InformacjeNaleznosciToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"InformacjeNaleznosciDanePodstawowe\":{\"dbName\":null,\"schema\":null,\"fields\":[{\"name\":\"nazwa\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"krs\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"kodPocztowy\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"miejscowosc\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"imie\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nazwisko\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"nip\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sygnatura\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"idZewnetrzny\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"nativeType\":null,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"podstawowe\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"PodstawoweDane\",\"nativeType\":null,\"relationName\":\"InformacjeNaleznosciDanePodstawoweToPodstawoweDane\",\"relationFromFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationToFields\":[\"sygnatura\",\"idZewnetrzny\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":{\"name\":null,\"fields\":[\"sygnatura\",\"idZewnetrzny\"]},\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false}},\"enums\":{\"kodKategoria\":{\"values\":[{\"name\":\"PU\",\"dbName\":null},{\"name\":\"ZD\",\"dbName\":null},{\"name\":\"PR\",\"dbName\":null}],\"dbName\":null},\"kodPodkategoria\":{\"values\":[{\"name\":\"U01\",\"dbName\":null},{\"name\":\"U02\",\"dbName\":null},{\"name\":\"U03\",\"dbName\":null},{\"name\":\"U04\",\"dbName\":null},{\"name\":\"U05\",\"dbName\":null},{\"name\":\"U06\",\"dbName\":null},{\"name\":\"U07\",\"dbName\":null},{\"name\":\"U08\",\"dbName\":null},{\"name\":\"U09\",\"dbName\":null},{\"name\":\"U10\",\"dbName\":null},{\"name\":\"U11\",\"dbName\":null},{\"name\":\"U12\",\"dbName\":null},{\"name\":\"U13\",\"dbName\":null},{\"name\":\"U14\",\"dbName\":null},{\"name\":\"U15\",\"dbName\":null},{\"name\":\"U16\",\"dbName\":null},{\"name\":\"U17\",\"dbName\":null},{\"name\":\"U18\",\"dbName\":null},{\"name\":\"U19\",\"dbName\":null},{\"name\":\"U20\",\"dbName\":null},{\"name\":\"Z01\",\"dbName\":null},{\"name\":\"Z02\",\"dbName\":null},{\"name\":\"Z03\",\"dbName\":null},{\"name\":\"Z19\",\"dbName\":null},{\"name\":\"R01\",\"dbName\":null},{\"name\":\"R02\",\"dbName\":null},{\"name\":\"R03\",\"dbName\":null},{\"name\":\"R04\",\"dbName\":null},{\"name\":\"R05\",\"dbName\":null},{\"name\":\"R06\",\"dbName\":null},{\"name\":\"R07\",\"dbName\":null},{\"name\":\"R08\",\"dbName\":null},{\"name\":\"R09\",\"dbName\":null},{\"name\":\"R10\",\"dbName\":null},{\"name\":\"R11\",\"dbName\":null},{\"name\":\"R12\",\"dbName\":null},{\"name\":\"R13\",\"dbName\":null},{\"name\":\"R19\",\"dbName\":null},{\"name\":\"R20\",\"dbName\":null}],\"dbName\":null}},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = undefined


const { warnEnvConflicts } = require('./runtime/library.js')

warnEnvConflicts({
    rootEnvPath: config.relativeEnvPaths.rootEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.rootEnvPath),
    schemaEnvPath: config.relativeEnvPaths.schemaEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.schemaEnvPath)
})

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

// file annotations for bundling tools to include these files
path.join(__dirname, "libquery_engine-darwin-arm64.dylib.node");
path.join(process.cwd(), "../../krz_prisma/generated/libquery_engine-darwin-arm64.dylib.node")
// file annotations for bundling tools to include these files
path.join(__dirname, "schema.prisma");
path.join(process.cwd(), "../../krz_prisma/generated/schema.prisma")
