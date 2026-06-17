
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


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

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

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
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
