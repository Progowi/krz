import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

const DEFAULT_DB_PATH = path.join(process.cwd(), 'data', 'krz-local.sqlite');

let dbInstance;
let dbPathInstance;

function ensureDatabaseDirectory(databasePath) {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
}

function nowIso() {
  return new Date().toISOString();
}

function safeJson(value) {
  return JSON.stringify(value ?? null);
}

function normalizeSqlValue(value) {
  if (value === undefined) {
    return null;
  }

  if (typeof value === 'boolean') {
    return Number(value);
  }

  if (value && typeof value === 'object') {
    return safeJson(value);
  }

  return value;
}

function buildUpsertStatement(db, tableName, columns, conflictColumns, immutableColumns = ['createdAt']) {
  const updateColumns = columns.filter((column) => !conflictColumns.includes(column) && !immutableColumns.includes(column));

  return db.prepare(`
    INSERT INTO ${tableName} (${columns.join(', ')})
    VALUES (${columns.map((column) => `@${column}`).join(', ')})
    ON CONFLICT (${conflictColumns.join(', ')}) DO UPDATE SET
      ${updateColumns.map((column) => `${column} = excluded.${column}`).join(',\n      ')}
  `);
}

function upsertRows(db, tableName, conflictColumns, rows, immutableColumns) {
  if (!rows.length) {
    return 0;
  }

  const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
  const normalizedRows = rows.map((row) => {
    const normalized = {};
    for (const column of columns) {
      normalized[column] = column in row ? normalizeSqlValue(row[column]) : null;
    }
    return normalized;
  });

  const statement = buildUpsertStatement(db, tableName, columns, conflictColumns, immutableColumns);
  const transaction = db.transaction((items) => {
    for (const item of items) {
      statement.run(item);
    }
  });

  transaction(normalizedRows);
  return normalizedRows.length;
}

function ensurePostepowanieStubs(db, postepowanieIds = []) {
  const ids = [...new Set(postepowanieIds.filter(Boolean))];
  if (!ids.length) {
    return 0;
  }

  const now = nowIso();
  const rows = ids.map((postepowanieId) => ({
    postepowanieId,
    idZewnetrznyPostepowania: postepowanieId,
    sygnaturaAkt: null,
    czySkladMasy: null,
    dataRozpoczecia: null,
    dataZakonczenia: null,
    stan: null,
    ujawnionySad: null,
    sad: null,
    rodzajPostepowania: null,
    stanPostepowaniaRejestr: null,
    teczka_json: safeJson(null),
    adresAktualny_json: safeJson(null),
    raw_json: safeJson({ postepowanieId, stub: true }),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  }));

  return upsertRows(db, 'postepowanie', ['postepowanieId'], rows);
}

function replaceRowsByParent(db, tableName, parentColumn, parentValue, conflictColumns, rows, immutableColumns) {
  const transaction = db.transaction((items) => {
    db.prepare(`DELETE FROM ${tableName} WHERE ${parentColumn} = ?`).run(parentValue);
    upsertRows(db, tableName, conflictColumns, items, immutableColumns);
  });

  transaction(rows);
  return rows.length;
}

export function resetDb(databasePath = process.env.KRZ_DB_PATH || DEFAULT_DB_PATH) {
  const resolved = path.resolve(databasePath);

  if (dbInstance && dbPathInstance === resolved) {
    dbInstance.close();
    dbInstance = undefined;
    dbPathInstance = undefined;
  }

  for (const suffix of ['', '-wal', '-shm']) {
    const candidate = `${resolved}${suffix}`;
    if (fs.existsSync(candidate)) {
      fs.unlinkSync(candidate);
    }
  }
}

export function initDb(databasePath = process.env.KRZ_DB_PATH || DEFAULT_DB_PATH) {
  const resolved = path.resolve(databasePath);

  if (dbInstance && dbPathInstance === resolved) {
    return dbInstance;
  }

  ensureDatabaseDirectory(resolved);

  const db = new Database(resolved);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS postepowanie (
      postepowanieId TEXT PRIMARY KEY,
      idZewnetrznyPostepowania TEXT,
      sygnaturaAkt TEXT,
      czySkladMasy INTEGER,
      dataRozpoczecia TEXT,
      dataZakonczenia TEXT,
      stan TEXT,
      ujawnionySad TEXT,
      sad TEXT,
      rodzajPostepowania TEXT,
      stanPostepowaniaRejestr TEXT,
      teczka_json TEXT,
      adresAktualny_json TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_postepowanie_sygnaturaAkt ON postepowanie(sygnaturaAkt);
    CREATE UNIQUE INDEX IF NOT EXISTS idx_postepowanie_idZewnetrznyPostepowania ON postepowanie(idZewnetrznyPostepowania);
    CREATE INDEX IF NOT EXISTS idx_postepowanie_rodzajPostepowania ON postepowanie(rodzajPostepowania);

    CREATE TABLE IF NOT EXISTS metrykaOF (
      postepowanieId TEXT PRIMARY KEY,
      id INTEGER,
      dataPoczatku TEXT,
      rola TEXT,
      imie TEXT,
      nazwisko TEXT,
      miejscowoscZamieszkania TEXT,
      nip TEXT,
      pesel TEXT,
      rodzajIdentyfikatora TEXT,
      krajZamieszkania TEXT,
      idMiejscowoscZamieszkania TEXT,
      prowadziDzialalnosc INTEGER,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_metrykaOF_pesel ON metrykaOF(pesel);
    CREATE INDEX IF NOT EXISTS idx_metrykaOF_nip ON metrykaOF(nip);
    CREATE INDEX IF NOT EXISTS idx_metrykaOF_nazwisko ON metrykaOF(nazwisko);

    CREATE TABLE IF NOT EXISTS uczestnikPodmiot (
      id TEXT PRIMARY KEY,
      postepowanieId TEXT,
      dataPoczatku TEXT,
      formaPrawna TEXT,
      krs TEXT,
      miejscowoscSiedziby TEXT,
      nazwa TEXT,
      nip TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_uczestnikPodmiot_nazwa ON uczestnikPodmiot(nazwa);
    CREATE INDEX IF NOT EXISTS idx_uczestnikPodmiot_nip ON uczestnikPodmiot(nip);
    CREATE INDEX IF NOT EXISTS idx_uczestnikPodmiot_krs ON uczestnikPodmiot(krs);

    CREATE TABLE IF NOT EXISTS uczestnikOsobaFizyczna (
      uczestnikId TEXT PRIMARY KEY,
      postepowanieId TEXT,
      imie TEXT,
      nazwisko TEXT,
      pesel TEXT,
      nip TEXT,
      nazwa TEXT,
      rola TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_uczestnikOsobaFizyczna_postepowanieId ON uczestnikOsobaFizyczna(postepowanieId);
    CREATE INDEX IF NOT EXISTS idx_uczestnikOsobaFizyczna_pesel ON uczestnikOsobaFizyczna(pesel);

    CREATE TABLE IF NOT EXISTS uczestnikOsobaFizycznaJDG (
      uczestnikId TEXT PRIMARY KEY,
      postepowanieId TEXT,
      imie TEXT,
      nazwisko TEXT,
      pesel TEXT,
      nip TEXT,
      nazwa TEXT,
      rola TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_uczestnikOsobaFizycznaJDG_postepowanieId ON uczestnikOsobaFizycznaJDG(postepowanieId);
    CREATE INDEX IF NOT EXISTS idx_uczestnikOsobaFizycznaJDG_pesel ON uczestnikOsobaFizycznaJDG(pesel);

    CREATE TABLE IF NOT EXISTS wspolnik (
      id TEXT PRIMARY KEY,
      postepowanieId TEXT,
      nazwa TEXT,
      krs TEXT,
      identyfikator TEXT,
      imie TEXT,
      nazwisko TEXT,
      nip TEXT,
      pesel TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_wspolnik_nazwa ON wspolnik(nazwa);
    CREATE INDEX IF NOT EXISTS idx_wspolnik_pesel ON wspolnik(pesel);
    CREATE INDEX IF NOT EXISTS idx_wspolnik_nip ON wspolnik(nip);

    CREATE TABLE IF NOT EXISTS obwieszczenie (
      dokumentUuidSpr TEXT PRIMARY KEY,
      idZewnetrzny TEXT,
      sygnaturaPostepowania TEXT,
      postepowanieId TEXT,
      dataObwieszczenia TEXT,
      dataWydaniaPostanowienia TEXT,
      numerObwieszczenia TEXT,
      sadWydajacyPostanowienie TEXT,
      nazwaWydzialu TEXT,
      nazwaPodmiotu TEXT,
      imie TEXT,
      nazwisko TEXT,
      podkategoriaObwieszczenia TEXT,
      rodzajSprawy TEXT,
      grupaKategorii TEXT,
      kategoria TEXT,
      trescXml TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_obwieszczenie_sygnatura ON obwieszczenie(sygnaturaPostepowania);
    CREATE INDEX IF NOT EXISTS idx_obwieszczenie_numer ON obwieszczenie(numerObwieszczenia);
    CREATE INDEX IF NOT EXISTS idx_obwieszczenie_data ON obwieszczenie(dataObwieszczenia);
    CREATE INDEX IF NOT EXISTS idx_obwieszczenie_nazwaPodmiotu ON obwieszczenie(nazwaPodmiotu);

    CREATE TABLE IF NOT EXISTS postepowanieObwieszczenie (
      id TEXT PRIMARY KEY,
      postepowanieId TEXT NOT NULL,
      idObwieszczenia INTEGER,
      kod TEXT,
      kolejnosc INTEGER,
      tytul TEXT,
      idDokumentuObwieszczenia INTEGER,
      sekcjeWlasne_json TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_postepowanieObwieszczenie_postepowanieId ON postepowanieObwieszczenie(postepowanieId);

    CREATE TABLE IF NOT EXISTS skladnikMasy (
      idZewnetrzny TEXT PRIMARY KEY,
      idZewnetrznyPostepowania TEXT,
      postepowanieId TEXT,
      grupaSkladnika TEXT,
      nazwaSkladnika TEXT,
      typSladnika TEXT,
      ilosc TEXT,
      pozostalo TEXT,
      szacunkowaWycena TEXT,
      waluta TEXT,
      status TEXT,
      podmiot TEXT,
      sygnatura TEXT,
      pokazSygnature INTEGER,
      idBiznesowy TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_skladnikMasy_postepowanieId ON skladnikMasy(postepowanieId);
    CREATE INDEX IF NOT EXISTS idx_skladnikMasy_sygnatura ON skladnikMasy(sygnatura);
    CREATE INDEX IF NOT EXISTS idx_skladnikMasy_nazwa ON skladnikMasy(nazwaSkladnika);
    CREATE INDEX IF NOT EXISTS idx_skladnikMasy_status ON skladnikMasy(status);

    CREATE TABLE IF NOT EXISTS podstawoweDane (
      idZewnetrzny TEXT PRIMARY KEY,
      idZewnetrznyPostepowania TEXT,
      postepowanieId TEXT,
      sygnatura TEXT,
      lp TEXT,
      nazwaSkladnika TEXT,
      typSkladnika TEXT,
      szacunkowaWycena REAL,
      waluta TEXT,
      status TEXT,
      spisMasy TEXT,
      ilosc TEXT,
      pozostalo REAL,
      sumaKwotaUzyskaniaPln REAL,
      iloscZlikwidowana REAL,
      raw_json TEXT NOT NULL,
      aktualnyObiekt_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_podstawoweDane_postepowanieId ON podstawoweDane(postepowanieId);
    CREATE INDEX IF NOT EXISTS idx_podstawoweDane_nazwaSkladnika ON podstawoweDane(nazwaSkladnika);

    CREATE TABLE IF NOT EXISTS podmiot (
      idZewnetrzny TEXT PRIMARY KEY,
      idZewnetrznyPostepowania TEXT,
      postepowanieId TEXT,
      sygnatura TEXT,
      imie TEXT,
      nazwisko TEXT,
      miejsceZamieszkania TEXT,
      pesel TEXT,
      nazwa TEXT,
      siedziba TEXT,
      krs TEXT,
      nip TEXT,
      rodzajIdentyfikatora TEXT,
      innyIdentyfikator TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_podmiot_pesel ON podmiot(pesel);
    CREATE INDEX IF NOT EXISTS idx_podmiot_nip ON podmiot(nip);
    CREATE INDEX IF NOT EXISTS idx_podmiot_krs ON podmiot(krs);
    CREATE INDEX IF NOT EXISTS idx_podmiot_nazwa ON podmiot(nazwa);

    CREATE TABLE IF NOT EXISTS uczestnikDoradca (
      uczestnikDoradcaId TEXT PRIMARY KEY,
      postepowanieId TEXT NOT NULL,
      dataPoczatku TEXT,
      status TEXT,
      idKontaToz TEXT,
      nrDecyzji TEXT,
      nazwa TEXT,
      nrLicencji TEXT,
      rola TEXT,
      rolaKod TEXT,
      funkcjaDoradcy TEXT,
      obwieszczenia_json TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(postepowanieId) REFERENCES postepowanie(postepowanieId) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_uczestnikDoradca_postepowanieId ON uczestnikDoradca(postepowanieId);
    CREATE INDEX IF NOT EXISTS idx_uczestnikDoradca_nrLicencji ON uczestnikDoradca(nrLicencji);

    CREATE TABLE IF NOT EXISTS doradca (
      id INTEGER PRIMARY KEY,
      imie TEXT,
      nazwisko TEXT,
      miejscowosc TEXT,
      numerLicencji INTEGER,
      numerDecyzji TEXT,
      kwalifikowany INTEGER,
      zawieszony INTEGER,
      adresUlica TEXT,
      adresNrBudynku TEXT,
      adresNrLokalu TEXT,
      adresKodPocztowy TEXT,
      adresMiejscowosc TEXT,
      adresPanstwo TEXT,
      adresOpis TEXT,
      numeryTelefonow_json TEXT,
      adresDoreczElektr TEXT,
      adresEmail TEXT,
      dataUzyskaniaLicencji TEXT,
      dataDecyzji TEXT,
      dataUzyskaniaKwalifikacji TEXT,
      listaPostepowan_json TEXT,
      raw_json TEXT NOT NULL,
      lastSeenAt TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_doradca_numerLicencji ON doradca(numerLicencji);
    CREATE INDEX IF NOT EXISTS idx_doradca_nazwisko ON doradca(nazwisko);

    CREATE TABLE IF NOT EXISTS syncState (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
  `);

  dbInstance = db;
  dbPathInstance = resolved;
  return dbInstance;
}

export function saveObwieszczenia(db, items) {
  ensurePostepowanieStubs(db, items.map((item) => item.postepowanieId ?? item.idZewnetrznyPostepowania));

  const now = nowIso();
  const rows = items.map((item) => ({
    dokumentUuidSpr: item.dokumentUuidSpr ?? item.idZewnetrzny,
    idZewnetrzny: item.idZewnetrzny ?? null,
    sygnaturaPostepowania: item.sygnaturaPostepowania ?? null,
    postepowanieId: item.postepowanieId ?? item.idZewnetrznyPostepowania ?? null,
    dataObwieszczenia: item.dataObwieszczenia ?? null,
    dataWydaniaPostanowienia: item.dataWydaniaPostanowienia ?? null,
    numerObwieszczenia: item.numerObwieszczenia ?? null,
    sadWydajacyPostanowienie: item.sadWydajacyPostanowienie ?? null,
    nazwaWydzialu: item.nazwaWydzialu ?? null,
    nazwaPodmiotu: item.nazwaPodmiotu ?? null,
    imie: item.imie ?? null,
    nazwisko: item.nazwisko ?? null,
    podkategoriaObwieszczenia: item.podkategoriaObwieszczenia ?? null,
    rodzajSprawy: item.rodzajSprawy ?? null,
    grupaKategorii: item.grupaKategorii ?? item.__groupTitle ?? null,
    kategoria: item.kategoria ?? item.__categoryTitle ?? null,
    trescXml: item.trescXml ?? item.__xmlContent ?? null,
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  })).filter((row) => row.dokumentUuidSpr);

  return upsertRows(db, 'obwieszczenie', ['dokumentUuidSpr'], rows);
}

export function saveUczestnikPodmiot(db, items) {
  ensurePostepowanieStubs(db, items.map((item) => item.postepowanieId ?? item.idZewnetrznyPostepowania));

  const now = nowIso();
  const rows = items.map((item, index) => ({
    id: String(item.id ?? `${item.postepowanieId ?? item.idZewnetrznyPostepowania ?? 'uczestnikPodmiot'}:${index}`),
    postepowanieId: item.postepowanieId ?? item.idZewnetrznyPostepowania ?? null,
    dataPoczatku: item.dataPoczatku ?? null,
    formaPrawna: item.formaPrawna ?? null,
    krs: item.krs ?? null,
    miejscowoscSiedziby: item.miejscowoscSiedziby ?? null,
    nazwa: item.nazwa ?? null,
    nip: item.nip ?? item.NIP ?? null,
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  }));

  return upsertRows(db, 'uczestnikPodmiot', ['id'], rows);
}

export function saveWspolnik(db, items) {
  ensurePostepowanieStubs(db, items.map((item) => item.postepowanieId));

  const now = nowIso();
  const rows = items.map((item, index) => ({
    id: String(item.id ?? item.wspolnikId ?? item.postepowanieId ?? `wspolnik:${index}:${item.krs ?? item.pesel ?? item.nip ?? item.nazwa ?? 'row'}`),
    postepowanieId: item.postepowanieId ?? null,
    nazwa: item.nazwa ?? null,
    krs: item.krs ?? null,
    identyfikator: item.identyfikator ?? null,
    imie: item.imie ?? null,
    nazwisko: item.nazwisko ?? null,
    nip: item.nip ?? item.NIP ?? null,
    pesel: item.pesel ?? item.PESEL ?? null,
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  }));

  return upsertRows(db, 'wspolnik', ['id'], rows);
}

export function saveSkladnikMasy(db, items) {
  ensurePostepowanieStubs(db, items.map((item) => item.postepowanieId ?? item.idZewnetrznyPostepowania));

  const now = nowIso();
  const rows = items.map((item) => ({
    idZewnetrzny: item.idZewnetrzny,
    idZewnetrznyPostepowania: item.idZewnetrznyPostepowania ?? null,
    postepowanieId: item.postepowanieId ?? item.idZewnetrznyPostepowania ?? null,
    grupaSkladnika: item.grupaSkladnika ?? null,
    nazwaSkladnika: item.nazwaSkladnika ?? null,
    typSladnika: item.typSladnika ?? null,
    ilosc: item.ilosc ?? null,
    pozostalo: item.pozostalo ?? null,
    szacunkowaWycena: item.szacunkowaWycena ?? null,
    waluta: item.waluta ?? null,
    status: item.status ?? null,
    podmiot: item.podmiot ?? null,
    sygnatura: item.sygnatura ?? null,
    pokazSygnature: item.pokazSygnature === undefined ? null : Number(Boolean(item.pokazSygnature)),
    idBiznesowy: item.idBiznesowy ?? null,
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  })).filter((row) => row.idZewnetrzny);

  return upsertRows(db, 'skladnikMasy', ['idZewnetrzny'], rows);
}

export function saveSkladnikMasySzczegoly(db, detail) {
  const now = nowIso();
  const postepowanieId = detail.idZewnetrznyPostepowania ?? null;
  ensurePostepowanieStubs(db, [postepowanieId]);
  const idZewnetrzny = detail.idZewnetrzny ?? detail.uuid ?? detail.aktualnyObiekt?.idZewnetrzny ?? null;
  const aktualnyObiekt = detail.aktualnyObiekt ?? {};
  const podstawowe = aktualnyObiekt.podstawoweDane ?? {};
  const podmiot = aktualnyObiekt.podmiot ?? {};

  let count = 0;

  if (idZewnetrzny) {
    count += upsertRows(db, 'podstawoweDane', ['idZewnetrzny'], [{
      idZewnetrzny,
      idZewnetrznyPostepowania: detail.idZewnetrznyPostepowania ?? null,
      postepowanieId,
      sygnatura: detail.sygnatura ?? null,
      lp: podstawowe.lp ?? null,
      nazwaSkladnika: podstawowe.nazwaSkladnika ?? null,
      typSkladnika: podstawowe.typSkladnika ?? null,
      szacunkowaWycena: podstawowe.szacunkowaWycena ?? null,
      waluta: podstawowe.waluta ?? null,
      status: podstawowe.status ?? null,
      spisMasy: podstawowe.spisMasy ?? null,
      ilosc: podstawowe.ilosc ?? null,
      pozostalo: podstawowe.pozostalo ?? null,
      sumaKwotaUzyskaniaPln: podstawowe.sumaKwotaUzyskaniaPln ?? null,
      iloscZlikwidowana: podstawowe.iloscZlikwidowana ?? null,
      raw_json: safeJson(podstawowe),
      aktualnyObiekt_json: safeJson(aktualnyObiekt),
      lastSeenAt: now,
      createdAt: now,
      updatedAt: now
    }]);

    count += upsertRows(db, 'podmiot', ['idZewnetrzny'], [{
      idZewnetrzny,
      idZewnetrznyPostepowania: detail.idZewnetrznyPostepowania ?? null,
      postepowanieId,
      sygnatura: detail.sygnatura ?? null,
      imie: podmiot.imie ?? null,
      nazwisko: podmiot.nazwisko ?? null,
      miejsceZamieszkania: podmiot.miejsceZamieszkania ?? null,
      pesel: podmiot.pesel ?? podmiot.PESEL ?? null,
      nazwa: podmiot.nazwa ?? null,
      siedziba: podmiot.siedziba ?? null,
      krs: podmiot.krs ?? null,
      nip: podmiot.nip ?? podmiot.NIP ?? null,
      rodzajIdentyfikatora: podmiot.rodzajIdentyfikatora ?? null,
      innyIdentyfikator: podmiot.innyIdentyfikator ?? null,
      raw_json: safeJson(podmiot),
      lastSeenAt: now,
      createdAt: now,
      updatedAt: now
    }]);
  }

  return count;
}

export function savePostepowanieSzczegoly(db, postepowanieId, detail) {
  const now = nowIso();
  const postepowanieRow = {
    postepowanieId,
    idZewnetrznyPostepowania: detail.idZewnetrznyPostepowania ?? postepowanieId,
    sygnaturaAkt: detail.sygnaturaAkt ?? null,
    czySkladMasy: detail.czySkladMasy === undefined ? null : Number(Boolean(detail.czySkladMasy)),
    dataRozpoczecia: detail.dataRozpoczecia ?? null,
    dataZakonczenia: detail.dataZakonczenia ?? null,
    stan: typeof detail.stan === 'string' ? detail.stan : safeJson(detail.stan),
    ujawnionySad: detail.ujawnionySad ?? null,
    sad: detail.sad ?? null,
    rodzajPostepowania: detail.rodzajPostepowania ?? null,
    stanPostepowaniaRejestr: detail.stanPostepowaniaRejestr ?? null,
    teczka_json: safeJson(detail.teczka),
    adresAktualny_json: safeJson(detail.adresAktualny),
    raw_json: safeJson(detail),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  };

  let count = upsertRows(db, 'postepowanie', ['postepowanieId'], [postepowanieRow]);

  const saveGenericParticipants = (tableName, items = []) => {
    const rows = (items || []).map((item, index) => ({
      uczestnikId: String(item.id ?? item.uczestnikId ?? `${postepowanieId}:${tableName}:${index}`),
      postepowanieId,
      imie: item.imie ?? null,
      nazwisko: item.nazwisko ?? null,
      pesel: item.pesel ?? item.PESEL ?? null,
      nip: item.nip ?? item.NIP ?? null,
      nazwa: item.nazwa ?? null,
      rola: item.rola ?? item.rolaKod ?? null,
      raw_json: safeJson(item),
      lastSeenAt: now,
      createdAt: now,
      updatedAt: now
    }));

    if (!rows.length) {
      db.prepare(`DELETE FROM ${tableName} WHERE postepowanieId = ?`).run(postepowanieId);
      return 0;
    }

    return replaceRowsByParent(db, tableName, 'postepowanieId', postepowanieId, ['uczestnikId'], rows);
  };

  count += saveGenericParticipants('uczestnikOsobaFizyczna', detail.uczestnikOsobaFizycznaSet);
  count += saveGenericParticipants('uczestnikOsobaFizycznaJDG', detail.uczestnikOsobaFizycznaJDGSet);

  return count;
}

export function saveMetrykaOF(db, postepowanieId, detail) {
  ensurePostepowanieStubs(db, [postepowanieId]);

  const now = nowIso();

  return upsertRows(db, 'metrykaOF', ['postepowanieId'], [{
    postepowanieId,
    id: detail.id ?? null,
    dataPoczatku: detail.dataPoczatku ?? null,
    rola: detail.rola ?? null,
    imie: detail.imie ?? null,
    nazwisko: detail.nazwisko ?? null,
    miejscowoscZamieszkania: detail.miejscowoscZamieszkania ?? null,
    nip: detail.nip ?? detail.NIP ?? null,
    pesel: detail.pesel ?? detail.PESEL ?? null,
    rodzajIdentyfikatora: detail.rodzajIdentyfikatora ?? null,
    krajZamieszkania: detail.krajZamieszkania ?? null,
    idMiejscowoscZamieszkania: detail.idMiejscowoscZamieszkania ?? null,
    prowadziDzialalnosc: detail.prowadziDzialalnosc === undefined ? null : Number(Boolean(detail.prowadziDzialalnosc)),
    raw_json: safeJson(detail),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  }]);
}

export function saveUczestnikDoradca(db, postepowanieId, items = []) {
  ensurePostepowanieStubs(db, [postepowanieId]);

  const now = nowIso();
  const rows = items.map((item, index) => ({
    uczestnikDoradcaId: String(item.idKontaToz ?? item.nrLicencji ?? `${postepowanieId}:uczestnikDoradca:${index}`),
    postepowanieId,
    dataPoczatku: item.dataPoczatku ?? null,
    status: item.status ?? null,
    idKontaToz: item.idKontaToz ?? null,
    nrDecyzji: item.nrDecyzji ?? null,
    nazwa: item.nazwa ?? null,
    nrLicencji: item.nrLicencji ?? null,
    rola: item.rola ?? null,
    rolaKod: item.rolaKod ?? null,
    funkcjaDoradcy: item.funkcjaDoradcy ?? null,
    obwieszczenia_json: safeJson(item.obwieszczenia),
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  }));

  if (!rows.length) {
    db.prepare('DELETE FROM uczestnikDoradca WHERE postepowanieId = ?').run(postepowanieId);
    return 0;
  }

  return replaceRowsByParent(db, 'uczestnikDoradca', 'postepowanieId', postepowanieId, ['uczestnikDoradcaId'], rows);
}

export function savePostepowanieObwieszczenia(db, postepowanieId, items = []) {
  ensurePostepowanieStubs(db, [postepowanieId]);

  const now = nowIso();
  const rows = items.map((item, index) => ({
    id: String(item.id ?? `${postepowanieId}:postepowanieObwieszczenie:${index}`),
    postepowanieId,
    idObwieszczenia: item.idObwieszczenia ?? null,
    kod: item.kod ?? null,
    kolejnosc: item.kolejnosc ?? null,
    tytul: item.tytul ?? null,
    idDokumentuObwieszczenia: item.idDokumentuObwieszczenia ?? null,
    sekcjeWlasne_json: safeJson(item.sekcjeWlasne),
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  }));

  if (!rows.length) {
    db.prepare('DELETE FROM postepowanieObwieszczenie WHERE postepowanieId = ?').run(postepowanieId);
    return 0;
  }

  return replaceRowsByParent(db, 'postepowanieObwieszczenie', 'postepowanieId', postepowanieId, ['id'], rows);
}

export function saveDoradcy(db, items = []) {
  const now = nowIso();
  const rows = items.map((item) => ({
    id: item.id,
    imie: item.imie ?? null,
    nazwisko: item.nazwisko ?? null,
    miejscowosc: item.miejscowosc ?? null,
    numerLicencji: item.numerLicencji ?? null,
    numerDecyzji: item.numerDecyzji ?? null,
    kwalifikowany: item.kwalifikowany === undefined ? null : Number(Boolean(item.kwalifikowany)),
    zawieszony: item.zawieszony === undefined ? null : Number(Boolean(item.zawieszony)),
    adresUlica: item.adresUlica ?? null,
    adresNrBudynku: item.adresNrBudynku ?? null,
    adresNrLokalu: item.adresNrLokalu ?? null,
    adresKodPocztowy: item.adresKodPocztowy ?? null,
    adresMiejscowosc: item.adresMiejscowosc ?? null,
    adresPanstwo: item.adresPanstwo ?? null,
    adresOpis: item.adresOpis ?? null,
    numeryTelefonow_json: safeJson(item.numeryTelefonow),
    adresDoreczElektr: item.adresDoreczElektr ?? null,
    adresEmail: item.adresEmail ?? null,
    dataUzyskaniaLicencji: item.dataUzyskaniaLicencji ?? null,
    dataDecyzji: item.dataDecyzji ?? null,
    dataUzyskaniaKwalifikacji: item.dataUzyskaniaKwalifikacji ?? null,
    listaPostepowan_json: safeJson(item.listaPostepowan),
    raw_json: safeJson(item),
    lastSeenAt: now,
    createdAt: now,
    updatedAt: now
  })).filter((row) => Number.isInteger(row.id));

  return upsertRows(db, 'doradca', ['id'], rows);
}

export function saveSyncState(db, key, value) {
  const now = nowIso();
  return upsertRows(db, 'syncState', ['key'], [{
    key,
    value_json: safeJson(value),
    updatedAt: now
  }], ['key']);
}

function buildSearchConditions(filters, alias, fields, parameters, baseKey) {
  const conditions = [];
  const queryValue = filters.q?.trim();
  const hasField = (field) => fields.includes(field);

  if (queryValue) {
    const key = `${baseKey}Q`;
    parameters[key] = `%${queryValue}%`;
    conditions.push(`(${fields.map((field) => `${alias}.${field} LIKE @${key}`).join(' OR ')})`);
  }

  if (filters.nip?.trim() && hasField('nip')) {
    const key = `${baseKey}Nip`;
    parameters[key] = `%${filters.nip.trim()}%`;
    conditions.push(`${alias}.nip LIKE @${key}`);
  }

  if (filters.pesel?.trim() && hasField('pesel')) {
    const key = `${baseKey}Pesel`;
    parameters[key] = `%${filters.pesel.trim()}%`;
    conditions.push(`${alias}.pesel LIKE @${key}`);
  }

  if (filters.name?.trim()) {
    const key = `${baseKey}Name`;
    parameters[key] = `%${filters.name.trim()}%`;
    const candidateField = fields.find((field) => ['nazwa', 'nazwaPodmiotu', 'title', 'imie', 'nazwisko', 'nazwaSkladnika'].includes(field)) || fields[0];
    conditions.push(`${alias}.${candidateField} LIKE @${key}`);
  }

  if (filters.signature?.trim()) {
    const key = `${baseKey}Signature`;
    parameters[key] = `%${filters.signature.trim()}%`;
    if (fields.includes('sygnaturaAkt')) {
      conditions.push(`${alias}.sygnaturaAkt LIKE @${key}`);
    } else if (fields.includes('sygnaturaPostepowania')) {
      conditions.push(`${alias}.sygnaturaPostepowania LIKE @${key}`);
    } else if (fields.includes('sygnatura')) {
      conditions.push(`${alias}.sygnatura LIKE @${key}`);
    }
  }

  return conditions;
}

function buildWhereClause(conditions, hasAnyFilter) {
  if (conditions.length) {
    return `WHERE ${conditions.join(' OR ')}`;
  }

  return hasAnyFilter ? 'WHERE 1 = 0' : '';
}

export function searchKrzData(db, filters = {}) {
  const parameters = {};
  const limit = Number.parseInt(filters.limit, 10);
  parameters.limit = Number.isInteger(limit) && limit > 0 ? Math.min(limit, 200) : 50;
  const hasAnyFilter = Boolean(
    filters.q?.trim()
    || filters.nip?.trim()
    || filters.pesel?.trim()
    || filters.name?.trim()
    || filters.signature?.trim()
  );

  const postepowanieWhere = buildSearchConditions(filters, 'm', ['imie', 'nazwisko', 'pesel', 'nip'], parameters, 'postepowanie');
  if (filters.q?.trim() || filters.signature?.trim()) {
    const signatureKey = 'postepowanieSygnatura';
    parameters[signatureKey] = `%${(filters.signature || filters.q).trim()}%`;
    postepowanieWhere.push(`p.sygnaturaAkt LIKE @${signatureKey}`);
  }

  const obwieszczenieWhere = buildSearchConditions(filters, 'o', ['nazwaPodmiotu', 'imie', 'nazwisko', 'numerObwieszczenia', 'sadWydajacyPostanowienie'], parameters, 'obwieszczenie');
  if (filters.signature?.trim() || filters.q?.trim()) {
    const key = 'obwieszczenieSygnatura';
    parameters[key] = `%${(filters.signature || filters.q).trim()}%`;
    obwieszczenieWhere.push(`o.sygnaturaPostepowania LIKE @${key}`);
  }

  const podmiotWhere = buildSearchConditions(filters, 'pod', ['nazwa', 'imie', 'nazwisko', 'pesel', 'nip', 'krs'], parameters, 'podmiot');
  if (filters.signature?.trim() || filters.q?.trim()) {
    const key = 'podmiotSygnatura';
    parameters[key] = `%${(filters.signature || filters.q).trim()}%`;
    podmiotWhere.push(`pod.sygnatura LIKE @${key}`);
  }

  const uczestnikPodmiotWhere = buildSearchConditions(filters, 'up', ['nazwa', 'nip', 'krs'], parameters, 'uczestnikPodmiot');
  const uczestnikOsobaFizycznaWhere = buildSearchConditions(filters, 'uof', ['imie', 'nazwisko', 'pesel', 'nip', 'nazwa', 'rola'], parameters, 'uczestnikOsobaFizyczna');
  const uczestnikOsobaFizycznaJdgWhere = buildSearchConditions(filters, 'uoj', ['imie', 'nazwisko', 'pesel', 'nip', 'nazwa', 'rola'], parameters, 'uczestnikOsobaFizycznaJDG');
  const skladnikWhere = buildSearchConditions(filters, 'sm', ['nazwaSkladnika', 'podmiot', 'status'], parameters, 'skladnik');
  if (filters.signature?.trim() || filters.q?.trim()) {
    const key = 'skladnikSygnatura';
    parameters[key] = `%${(filters.signature || filters.q).trim()}%`;
    skladnikWhere.push(`sm.sygnatura LIKE @${key}`);
  }

  const doradcaWhere = buildSearchConditions(filters, 'd', ['imie', 'nazwisko', 'miejscowosc'], parameters, 'doradca');
  if (filters.q?.trim()) {
    parameters.doradcaLicencja = `%${filters.q.trim()}%`;
    doradcaWhere.push('CAST(d.numerLicencji AS TEXT) LIKE @doradcaLicencja');
  }

  const wspolnikWhere = buildSearchConditions(filters, 'w', ['nazwa', 'imie', 'nazwisko', 'pesel', 'nip', 'krs'], parameters, 'wspolnik');

  const query = `
    SELECT * FROM (
      SELECT
        'postepowanie' AS sourceTable,
        p.postepowanieId AS primaryId,
        COALESCE(TRIM(COALESCE(m.imie, '') || ' ' || COALESCE(m.nazwisko, '')), p.sygnaturaAkt) AS title,
        p.sygnaturaAkt AS subtitle,
        p.sygnaturaAkt,
        m.pesel,
        m.nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        p.rodzajPostepowania AS status,
        p.dataRozpoczecia AS dataRef,
        p.raw_json AS rawJson
      FROM postepowanie p
      LEFT JOIN metrykaOF m ON m.postepowanieId = p.postepowanieId
      ${buildWhereClause(postepowanieWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'obwieszczenie' AS sourceTable,
        o.dokumentUuidSpr AS primaryId,
        COALESCE(o.nazwaPodmiotu, TRIM(COALESCE(o.imie, '') || ' ' || COALESCE(o.nazwisko, '')), o.sygnaturaPostepowania) AS title,
        o.podkategoriaObwieszczenia AS subtitle,
        o.sygnaturaPostepowania AS sygnaturaAkt,
        NULL AS pesel,
        NULL AS nip,
        o.numerObwieszczenia AS numerObwieszczenia,
        NULL AS numerLicencji,
        o.rodzajSprawy AS status,
        o.dataObwieszczenia AS dataRef,
        o.raw_json AS rawJson
      FROM obwieszczenie o
      ${buildWhereClause(obwieszczenieWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'podmiot' AS sourceTable,
        pod.idZewnetrzny AS primaryId,
        COALESCE(pod.nazwa, TRIM(COALESCE(pod.imie, '') || ' ' || COALESCE(pod.nazwisko, '')), pod.sygnatura) AS title,
        pod.sygnatura AS subtitle,
        pod.sygnatura AS sygnaturaAkt,
        pod.pesel AS pesel,
        pod.nip AS nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        pod.rodzajIdentyfikatora AS status,
        NULL AS dataRef,
        pod.raw_json AS rawJson
      FROM podmiot pod
      ${buildWhereClause(podmiotWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'uczestnikPodmiot' AS sourceTable,
        up.id AS primaryId,
        up.nazwa AS title,
        up.formaPrawna AS subtitle,
        NULL AS sygnaturaAkt,
        NULL AS pesel,
        up.nip AS nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        up.miejscowoscSiedziby AS status,
        up.dataPoczatku AS dataRef,
        up.raw_json AS rawJson
      FROM uczestnikPodmiot up
      ${buildWhereClause(uczestnikPodmiotWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'uczestnikOsobaFizyczna' AS sourceTable,
        uof.uczestnikId AS primaryId,
        COALESCE(uof.nazwa, TRIM(COALESCE(uof.imie, '') || ' ' || COALESCE(uof.nazwisko, ''))) AS title,
        uof.rola AS subtitle,
        NULL AS sygnaturaAkt,
        uof.pesel AS pesel,
        uof.nip AS nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        uof.rola AS status,
        NULL AS dataRef,
        uof.raw_json AS rawJson
      FROM uczestnikOsobaFizyczna uof
      ${buildWhereClause(uczestnikOsobaFizycznaWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'uczestnikOsobaFizycznaJDG' AS sourceTable,
        uoj.uczestnikId AS primaryId,
        COALESCE(uoj.nazwa, TRIM(COALESCE(uoj.imie, '') || ' ' || COALESCE(uoj.nazwisko, ''))) AS title,
        uoj.rola AS subtitle,
        NULL AS sygnaturaAkt,
        uoj.pesel AS pesel,
        uoj.nip AS nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        uoj.rola AS status,
        NULL AS dataRef,
        uoj.raw_json AS rawJson
      FROM uczestnikOsobaFizycznaJDG uoj
      ${buildWhereClause(uczestnikOsobaFizycznaJdgWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'skladnikMasy' AS sourceTable,
        sm.idZewnetrzny AS primaryId,
        sm.nazwaSkladnika AS title,
        sm.podmiot AS subtitle,
        sm.sygnatura AS sygnaturaAkt,
        NULL AS pesel,
        NULL AS nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        sm.status AS status,
        NULL AS dataRef,
        sm.raw_json AS rawJson
      FROM skladnikMasy sm
      ${buildWhereClause(skladnikWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'doradca' AS sourceTable,
        CAST(d.id AS TEXT) AS primaryId,
        TRIM(COALESCE(d.imie, '') || ' ' || COALESCE(d.nazwisko, '')) AS title,
        d.miejscowosc AS subtitle,
        NULL AS sygnaturaAkt,
        NULL AS pesel,
        NULL AS nip,
        NULL AS numerObwieszczenia,
        CAST(d.numerLicencji AS TEXT) AS numerLicencji,
        CASE WHEN d.zawieszony = 1 THEN 'ZAWIESZONY' ELSE 'AKTYWNY' END AS status,
        d.dataUzyskaniaLicencji AS dataRef,
        d.raw_json AS rawJson
      FROM doradca d
      ${buildWhereClause(doradcaWhere, hasAnyFilter)}

      UNION ALL

      SELECT
        'wspolnik' AS sourceTable,
        w.id AS primaryId,
        COALESCE(w.nazwa, TRIM(COALESCE(w.imie, '') || ' ' || COALESCE(w.nazwisko, ''))) AS title,
        w.krs AS subtitle,
        NULL AS sygnaturaAkt,
        w.pesel AS pesel,
        w.nip AS nip,
        NULL AS numerObwieszczenia,
        NULL AS numerLicencji,
        w.identyfikator AS status,
        NULL AS dataRef,
        w.raw_json AS rawJson
      FROM wspolnik w
      ${buildWhereClause(wspolnikWhere, hasAnyFilter)}
    )
    ORDER BY COALESCE(dataRef, '') DESC, title ASC
    LIMIT @limit
  `;

  return db.prepare(query).all(parameters).map((row) => ({
    ...row,
    details: row.rawJson ? JSON.parse(row.rawJson) : null
  }));
}

export function getKrzStats(db) {
  const tables = [
    'postepowanie',
    'metrykaOF',
    'uczestnikPodmiot',
    'uczestnikOsobaFizyczna',
    'uczestnikOsobaFizycznaJDG',
    'wspolnik',
    'obwieszczenie',
    'postepowanieObwieszczenie',
    'skladnikMasy',
    'podstawoweDane',
    'podmiot',
    'uczestnikDoradca',
    'doradca'
  ];

  return tables.map((tableName) => ({
    tableName,
    count: db.prepare(`SELECT COUNT(*) AS count FROM ${tableName}`).get().count
  }));
}
