import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'node:url';
import {
  initDb,
  resetDb,
  saveDoradcy,
  saveMetrykaOF,
  saveObwieszczenia,
  savePostepowanieObwieszczenia,
  savePostepowanieSzczegoly,
  saveSkladnikMasy,
  saveSkladnikMasySzczegoly,
  saveSyncState,
  saveUczestnikDoradca,
  saveUczestnikPodmiot,
  saveWspolnik
} from './db.js';

const KRZ_ROOT_URL = 'https://krz.ms.gov.pl/';
const KRZ_OBWIESZCZENIA_URL = 'https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.TablicaObwieszczen?params=JTdCJTdE&itemId=item-1&seq=0';
const REJPUB_BASE_URL = 'https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl';
const RDR_BASE_URL = 'https://krz-rdr-gui-krz-rdr-prod.apps.ocp.prod.ms.gov.pl';
const DEFAULT_PODKATEGORIE = [
  'R11', 'R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08', 'R13', 'R09', 'R10', 'R12', 'R19', 'R20',
  'U01', 'U02', 'U03', 'U04', 'U05', 'U06', 'U07', 'U08', 'U09', 'U10', 'U11', 'U12', 'U13', 'U14', 'U16',
  'U18', 'U15', 'U17', 'U19', 'U20', 'Z01', 'Z02', 'Z03', 'Z19'
].join(',');
const SKLADNIK_DETAIL_ENDPOINTS = {
  PM: 'prawo-majatkowe',
  RU: 'ruchomosc',
  SP: 'srodek-pieniezny',
  NR: 'nieruchomosc',
  NA: 'naleznosc'
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function parseBooleanFlag(value, defaultValue = false) {
  if (value === undefined) {
    return defaultValue;
  }

  return ['1', 'true', 'yes', 'on'].includes(String(value).toLowerCase());
}

function parseInteger(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isInteger(parsed) ? parsed : fallback;
}

function readJsonFile(filePath) {
  return JSON.parse(fs.readFileSync(path.resolve(filePath), 'utf8'));
}

function normalizeText(value) {
  if (value === undefined || value === null) {
    return null;
  }

  const normalized = String(value).replace(/\s+/g, ' ').trim();
  return normalized || null;
}

function withCategoryContext(payload) {
  if (!Array.isArray(payload?.grupaKategoriiKategorieObweszczeniaResponse)) {
    throw new Error('Unexpected response for obwieszczenia.');
  }

  const items = [];

  for (const group of payload.grupaKategoriiKategorieObweszczeniaResponse) {
    const categories = Array.isArray(group.kategorie)
      ? group.kategorie
      : Array.isArray(group.kategoriaNaTablicyObwieszczenSet)
        ? group.kategoriaNaTablicyObwieszczenSet
        : [];

    for (const category of categories) {
      const announcements = Array.isArray(category.obwieszczenia) ? category.obwieszczenia : [];
      for (const announcement of announcements) {
        items.push({
          ...announcement,
          grupaKategorii: group.tytul ?? null,
          kategoria: category.tytul ?? null
        });
      }
    }
  }

  return items;
}

function buildObwieszczenieDetailUrl(item) {
  const params = Buffer.from(JSON.stringify({
    idZewnetrzny: item.idZewnetrzny,
    ukryjWstecz: true
  })).toString('base64');

  return `https://krz.ms.gov.pl/#!/application/KRZPortalPUB/1.9/KrzRejPubGui.SzczegolyObwieszczenia?params=${encodeURIComponent(params)}`;
}

function summarizeCounts(summary, key, increment = 1) {
  summary[key] = (summary[key] || 0) + increment;
}

async function launchBrowser({ browserVisible }) {
  return puppeteer.launch({
    headless: browserVisible ? false : true,
    defaultViewport: { width: 1440, height: 960 }
  });
}

async function acceptCookiesIfVisible(page) {
  try {
    await page.evaluate(() => {
      const button = Array.from(document.querySelectorAll('button')).find((element) => /akceptuję/i.test((element.textContent || '').trim()));
      if (button) {
        button.click();
      }
    });
  } catch {
    // no-op
  }
}

async function captureAuthorizationToken(page, { timeoutMs }) {
  let token = null;

  const listener = (request) => {
    const authorization = request.headers()?.authorization;
    if (authorization?.toLowerCase().startsWith('bearer ')) {
      token = authorization.trim().replace(/\s+/g, ' ');
    }
  };

  page.on('request', listener);

  try {
    await page.goto(KRZ_ROOT_URL, { waitUntil: 'domcontentloaded' });
    await sleep(4000);
    await acceptCookiesIfVisible(page);
    await sleep(2000);
    await page.goto(KRZ_OBWIESZCZENIA_URL, { waitUntil: 'domcontentloaded' });

    const startedAt = Date.now();
    while (!token && Date.now() - startedAt < timeoutMs) {
      await sleep(250);
    }

    if (!token) {
      throw new Error('Bearer token was not captured from KRZ. Open the visible browser and trigger a search in the portal.');
    }

    return token;
  } finally {
    page.off('request', listener);
  }
}

async function requestInPage(page, { url, token, method = 'GET', headers = {}, body, responseType = 'json' }) {
  return page.evaluate(async ({ url: targetUrl, token: authToken, method: requestMethod, headers: requestHeaders, body: requestBody, responseType: targetType }) => {
    try {
      const response = await fetch(targetUrl, {
        method: requestMethod,
        headers: {
          accept: 'application/json, text/plain, */*',
          authorization: authToken,
          ...requestHeaders
        },
        body: requestBody
      });

      const text = await response.text();
      let payload = text;

      if (targetType === 'json') {
        payload = text ? JSON.parse(text) : null;
      }

      return {
        ok: response.ok,
        status: response.status,
        payload
      };
    } catch (error) {
      return {
        ok: false,
        status: null,
        error: error?.message || String(error),
        payload: null
      };
    }
  }, {
    url,
    token,
    method,
    headers,
    body,
    responseType
  });
}

async function requestWithRetry(page, config, options) {
  let attempt = 0;

  while (true) {
    const response = await requestInPage(page, options);
    if (response.ok) {
      return response.payload;
    }

    attempt += 1;
    if (attempt > config.maxRetries) {
      throw new Error(`KRZ request failed for ${options.url} with status ${response.status ?? 'unknown'}${response.error ? `: ${response.error}` : ''}`);
    }

    const backoffMs = config.delayMs * attempt;
    console.warn(`Request failed for ${options.url}. Retry ${attempt}/${config.maxRetries} in ${backoffMs} ms.`);
    await sleep(backoffMs);
  }
}

function resolveConfig(options = {}) {
  return {
    browserVisible: parseBooleanFlag(options.browserVisible, true),
    includeXml: parseBooleanFlag(options.includeXml, false),
    resetDatabase: parseBooleanFlag(options.resetDatabase, false),
    delayMs: parseInteger(options.delayMs ?? process.env.KRZ_DELAY_MS, 1000),
    maxRetries: parseInteger(options.maxRetries ?? process.env.KRZ_MAX_RETRIES, 3),
    timeoutMs: parseInteger(options.timeoutMs ?? process.env.KRZ_TIMEOUT_MS, 120000),
    dateFrom: options.dateFrom || formatDate(),
    dateTo: options.dateTo || options.dateFrom || formatDate(),
    podkategorie: options.podkategorie || process.env.KRZ_PODKATEGORIE || DEFAULT_PODKATEGORIE,
    maxItems: options.maxItems === undefined ? null : parseInteger(options.maxItems, null),
    doradcyPageSize: parseInteger(options.doradcyPageSize, 50),
    doradcyMaxPages: parseInteger(options.doradcyMaxPages, 2)
  };
}

function ensurePostepowanieLink(entity, explicitId = null) {
  if (!entity || typeof entity !== 'object') {
    return entity;
  }

  if (explicitId) {
    return {
      ...entity,
      postepowanieId: entity.postepowanieId ?? explicitId,
      idZewnetrznyPostepowania: entity.idZewnetrznyPostepowania ?? explicitId
    };
  }

  const linkedId = entity.idZewnetrznyPostepowania ?? entity.postepowanieId ?? null;
  return {
    ...entity,
    postepowanieId: linkedId,
    idZewnetrznyPostepowania: linkedId
  };
}

async function syncPostepowanieById(db, page, token, config, postepowanieId, summary) {
  if (!postepowanieId) {
    return;
  }

  const szczegoly = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/postepowanie/szczegoly?id=${encodeURIComponent(postepowanieId)}`,
    token
  });
  summarizeCounts(summary, 'postepowanie');
  savePostepowanieSzczegoly(db, postepowanieId, {
    ...szczegoly,
    idZewnetrznyPostepowania: szczegoly.idZewnetrznyPostepowania ?? postepowanieId
  });

  const metrykaResponse = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/postepowanie/aktualna-metryka?id=${encodeURIComponent(postepowanieId)}`,
    token
  });
  if (metrykaResponse?.metrykaOF) {
    saveMetrykaOF(db, postepowanieId, metrykaResponse.metrykaOF);
    summarizeCounts(summary, 'metrykaOF');
  }

  const uczestnikDoradca = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/postepowanie/uczestnik-doradca/lista-szczegoly?id=${encodeURIComponent(postepowanieId)}`,
    token
  });
  if (Array.isArray(uczestnikDoradca)) {
    saveUczestnikDoradca(db, postepowanieId, uczestnikDoradca);
    summarizeCounts(summary, 'uczestnikDoradca', uczestnikDoradca.length);
  }

  const powiazaneObwieszczenia = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/postepowanie/obwieszczenie/lista-szczegoly?id=${encodeURIComponent(postepowanieId)}`,
    token
  });
  if (Array.isArray(powiazaneObwieszczenia)) {
    savePostepowanieObwieszczenia(db, postepowanieId, powiazaneObwieszczenia);
    summarizeCounts(summary, 'postepowanieObwieszczenie', powiazaneObwieszczenia.length);
  }

  await sleep(config.delayMs);
}

async function syncObwieszczenia(db, page, token, config, summary) {
  const query = new URLSearchParams({
    'Data Od': config.dateFrom,
    'Data Do': config.dateTo,
    podkategoria: config.podkategorie,
    odebraneKategorie: 'false'
  });

  const payload = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/obwieszczenie/wyszukaj-po-dacie?${query.toString()}`,
    token
  });

  let items = withCategoryContext(payload).map((item) => ({
    ...item,
    urlSzczegolow: buildObwieszczenieDetailUrl(item)
  }));

  if (Number.isInteger(config.maxItems) && config.maxItems > 0) {
    items = items.slice(0, config.maxItems);
  }

  if (config.includeXml) {
    const enriched = [];

    for (const item of items) {
      const trescXml = await requestWithRetry(page, config, {
        url: `${REJPUB_BASE_URL}/api/v1/obwieszczenie/xml?id=${encodeURIComponent(item.idZewnetrzny)}`,
        token,
        responseType: 'text'
      });

      enriched.push({
        ...item,
        trescXml
      });
      await sleep(config.delayMs);
    }

    items = enriched;
  }

  saveObwieszczenia(db, items);
  summarizeCounts(summary, 'obwieszczenie', items.length);
  saveSyncState(db, 'obwieszczenie:lastQuery', { dateFrom: config.dateFrom, dateTo: config.dateTo, count: items.length });
}

async function syncPodmiotySearch(db, page, token, config, queryValue, summary) {
  if (!queryValue) {
    return;
  }

  const payload = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/postepowanie/wyszukaj-po-podmiocie?nazwaPodmiotu=${encodeURIComponent(queryValue)}&identyfikator=`,
    token
  });

  const items = Array.isArray(payload?.listaUczestnikow) ? payload.listaUczestnikow.map((item) => ensurePostepowanieLink(item, item.postepowanieId)) : [];
  saveUczestnikPodmiot(db, items);
  summarizeCounts(summary, 'uczestnikPodmiot', items.length);

  const uniquePostepowania = [...new Set(items.map((item) => item.postepowanieId).filter(Boolean))];
  for (const postepowanieId of uniquePostepowania) {
    await syncPostepowanieById(db, page, token, config, postepowanieId, summary);
  }

  saveSyncState(db, 'uczestnikPodmiot:lastQuery', { queryValue, count: items.length });
}

async function syncWspolnicySearch(db, page, token, config, queryValue, summary) {
  if (!queryValue) {
    return;
  }

  const payload = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/wspolnik/wyszukaj-po-podmiocie?identyfikator=&nazwaPodmiotu=${encodeURIComponent(queryValue)}`,
    token
  });

  const items = Array.isArray(payload) ? payload : [];
  saveWspolnik(db, items);
  summarizeCounts(summary, 'wspolnik', items.length);
  saveSyncState(db, 'wspolnik:lastQuery', { queryValue, count: items.length });
}

async function syncSkladnikMasySearch(db, page, token, config, options, summary) {
  if (!options.skladnikQuery) {
    return;
  }

  await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/slownik/typy-skladnika`,
    token
  });

  const payload = {
    page: 0,
    formularzeRodzajow: {
      ruchomosc: {
        nazwa: options.skladnikQuery,
        wycenaJednostkowaOd: null,
        wycenaJednostkowaDo: null,
        wartoscOszacowanaOd: null,
        wartoscOszacowanaDo: null,
        rodzajSklanika: options.rodzajSklanika || 'RU'
      },
      wszystkie: true
    },
    formularzeOsoby: {},
    formularzSygnatury: {},
    formularzSyndyka: {
      imie: null,
      nazwisko: null,
      nazwa: null,
      numerKrs: null,
      nrLicencji: null
    }
  };

  const response = await requestWithRetry(page, config, {
    url: `${REJPUB_BASE_URL}/api/v1/skladnik-masy/wyszukaj`,
    token,
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  });

  let items = Array.isArray(response?.listaZnalezionychMas) ? response.listaZnalezionychMas.map((item) => ensurePostepowanieLink(item, item.idZewnetrznyPostepowania)) : [];
  if (Number.isInteger(config.maxItems) && config.maxItems > 0) {
    items = items.slice(0, config.maxItems);
  }

  saveSkladnikMasy(db, items);
  summarizeCounts(summary, 'skladnikMasy', items.length);

  for (const item of items) {
    const detailPath = SKLADNIK_DETAIL_ENDPOINTS[item.grupaSkladnika];
    if (detailPath) {
      const detail = await requestWithRetry(page, config, {
        url: `${REJPUB_BASE_URL}/api/v1/skladnik-masy/${detailPath}?uuid=${encodeURIComponent(item.idZewnetrzny)}`,
        token
      });

      saveSkladnikMasySzczegoly(db, {
        ...detail,
        idZewnetrzny: item.idZewnetrzny
      });
      summarizeCounts(summary, 'podstawoweDane');
      summarizeCounts(summary, 'podmiot');
      await sleep(config.delayMs);
    }

    if (item.idZewnetrznyPostepowania) {
      await syncPostepowanieById(db, page, token, config, item.idZewnetrznyPostepowania, summary);
    }
  }

  saveSyncState(db, 'skladnikMasy:lastQuery', { queryValue: options.skladnikQuery, count: items.length });
}

async function syncDoradcy(db, page, token, config, summary) {
  let pageNumber = 0;
  let processedPages = 0;

  while (processedPages < config.doradcyMaxPages) {
    const payload = await requestWithRetry(page, config, {
      url: `${RDR_BASE_URL}/rdr-api/wyszukiwarka/doradcy?pageSize=${config.doradcyPageSize}&pageNumber=${pageNumber}`,
      token
    });

    const items = Array.isArray(payload?.content) ? payload.content : [];
    if (!items.length) {
      break;
    }

    saveDoradcy(db, items);
    summarizeCounts(summary, 'doradca', items.length);

    for (const item of items) {
      const detail = await requestWithRetry(page, config, {
        url: `${RDR_BASE_URL}/rdr-api/wyszukiwarka/doradcy/${item.id}`,
        token
      });

      saveDoradcy(db, [{ id: item.id, ...item, ...detail }]);
      summarizeCounts(summary, 'doradcaDetail');
      await sleep(config.delayMs);
    }

    processedPages += 1;
    pageNumber += 1;

    if (payload.last) {
      break;
    }
  }

  saveSyncState(db, 'doradca:lastSync', { processedPages, pageSize: config.doradcyPageSize });
}

function ingestDirectProbeSample(db, probePayload, summary) {
  if (probePayload.podmioty?.body?.listaUczestnikow) {
    const items = probePayload.podmioty.body.listaUczestnikow.map((item) => ensurePostepowanieLink(item, item.postepowanieId));
    saveUczestnikPodmiot(db, items);
    summarizeCounts(summary, 'uczestnikPodmiot', items.length);
  }

  if (probePayload.wspolnicy?.body && Array.isArray(probePayload.wspolnicy.body)) {
    saveWspolnik(db, probePayload.wspolnicy.body);
    summarizeCounts(summary, 'wspolnik', probePayload.wspolnicy.body.length);
  }

  if (probePayload.skladnikMasy?.body?.listaZnalezionychMas) {
    const items = probePayload.skladnikMasy.body.listaZnalezionychMas.map((item) => ensurePostepowanieLink(item, item.idZewnetrznyPostepowania));
    saveSkladnikMasy(db, items);
    summarizeCounts(summary, 'skladnikMasy', items.length);
  }

  if (probePayload.obwieszczenia?.body) {
    saveObwieszczenia(db, withCategoryContext(probePayload.obwieszczenia.body));
    summarizeCounts(summary, 'obwieszczenie', withCategoryContext(probePayload.obwieszczenia.body).length);
  }

  if (probePayload.doradcyList?.body?.content) {
    saveDoradcy(db, probePayload.doradcyList.body.content);
    summarizeCounts(summary, 'doradca', probePayload.doradcyList.body.content.length);
  }

  if (probePayload.doradcaDetail?.body) {
    const detailId = probePayload.doradcyList?.body?.content?.[0]?.id ?? probePayload.doradcaDetail.body.id;
    saveDoradcy(db, [{ id: detailId, ...probePayload.doradcaDetail.body }]);
    summarizeCounts(summary, 'doradcaDetail');
  }

  if (probePayload.skladnikMasyDetail?.body) {
    const firstSkladnik = probePayload.skladnikMasy?.body?.listaZnalezionychMas?.[0];
    saveSkladnikMasySzczegoly(db, {
      ...probePayload.skladnikMasyDetail.body,
      idZewnetrzny: firstSkladnik?.idZewnetrzny
    });
    summarizeCounts(summary, 'podstawoweDane');
    summarizeCounts(summary, 'podmiot');
  }

  const postepowanieId = probePayload.postepowanieSzczegoly?.body?.idZewnetrznyPostepowania
    ?? probePayload.postepowanieMetryka?.body?.metrykaOF?.postepowanieId
    ?? probePayload.skladnikMasyDetail?.body?.idZewnetrznyPostepowania
    ?? probePayload.skladnikMasy?.body?.listaZnalezionychMas?.[0]?.idZewnetrznyPostepowania
    ?? null;

  if (postepowanieId && probePayload.postepowanieSzczegoly?.body) {
    savePostepowanieSzczegoly(db, postepowanieId, {
      ...probePayload.postepowanieSzczegoly.body,
      idZewnetrznyPostepowania: postepowanieId
    });
    summarizeCounts(summary, 'postepowanie');
  }

  if (postepowanieId && probePayload.postepowanieMetryka?.body?.metrykaOF) {
    saveMetrykaOF(db, postepowanieId, probePayload.postepowanieMetryka.body.metrykaOF);
    summarizeCounts(summary, 'metrykaOF');
  }

  if (postepowanieId && Array.isArray(probePayload.postepowanieDoradca?.body)) {
    saveUczestnikDoradca(db, postepowanieId, probePayload.postepowanieDoradca.body);
    summarizeCounts(summary, 'uczestnikDoradca', probePayload.postepowanieDoradca.body.length);
  }

  if (postepowanieId && Array.isArray(probePayload.postepowanieObwieszczenia?.body)) {
    savePostepowanieObwieszczenia(db, postepowanieId, probePayload.postepowanieObwieszczenia.body);
    summarizeCounts(summary, 'postepowanieObwieszczenie', probePayload.postepowanieObwieszczenia.body.length);
  }
}

export async function syncKrz(options = {}) {
  const config = resolveConfig(options);

  if (config.resetDatabase) {
    resetDb();
  }

  const db = initDb();
  const summary = {};

  if (options.sampleFile) {
    const samplePayload = readJsonFile(options.sampleFile);
    const obwieszczenia = withCategoryContext(samplePayload);
    saveObwieszczenia(db, obwieszczenia);
    summarizeCounts(summary, 'obwieszczenie', obwieszczenia.length);
  }

  if (options.sampleProbesFile) {
    ingestDirectProbeSample(db, readJsonFile(options.sampleProbesFile), summary);
  }

  const shouldRunLive =
    !options.sampleFile &&
    !options.sampleProbesFile ||
    options.syncObwieszczenia ||
    options.podmiotyQuery ||
    options.wspolnicyQuery ||
    options.skladnikQuery ||
    options.syncDoradcy;

  if (shouldRunLive) {
    const browser = await launchBrowser(config);
    const page = await browser.newPage();
    page.setDefaultTimeout(config.timeoutMs);
    page.setDefaultNavigationTimeout(config.timeoutMs);

    try {
      console.log('Capturing KRZ session token...');
      const token = await captureAuthorizationToken(page, config);
      console.log('KRZ token captured.');

      if (options.syncObwieszczenia || (!options.podmiotyQuery && !options.wspolnicyQuery && !options.skladnikQuery && !options.syncDoradcy && !options.sampleFile && !options.sampleProbesFile)) {
        await syncObwieszczenia(db, page, token, config, summary);
      }

      if (options.podmiotyQuery) {
        await syncPodmiotySearch(db, page, token, config, options.podmiotyQuery, summary);
      }

      if (options.wspolnicyQuery) {
        await syncWspolnicySearch(db, page, token, config, options.wspolnicyQuery, summary);
      }

      if (options.skladnikQuery) {
        await syncSkladnikMasySearch(db, page, token, config, options, summary);
      }

      if (options.syncDoradcy) {
        await syncDoradcy(db, page, token, config, summary);
      }
    } finally {
      await browser.close();
    }
  }

  return {
    databasePath: process.env.KRZ_DB_PATH || path.join(process.cwd(), 'data', 'krz-local.sqlite'),
    summary
  };
}

function parseArgs(argv) {
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const current = argv[index];
    const next = argv[index + 1];

    if (current === '--date-from') {
      options.dateFrom = next;
      index += 1;
    } else if (current === '--date-to') {
      options.dateTo = next;
      index += 1;
    } else if (current === '--podkategorie') {
      options.podkategorie = next;
      index += 1;
    } else if (current === '--delay-ms') {
      options.delayMs = next;
      index += 1;
    } else if (current === '--max-retries') {
      options.maxRetries = next;
      index += 1;
    } else if (current === '--timeout-ms') {
      options.timeoutMs = next;
      index += 1;
    } else if (current === '--max-items') {
      options.maxItems = next;
      index += 1;
    } else if (current === '--sample-file') {
      options.sampleFile = next;
      index += 1;
    } else if (current === '--sample-probes-file') {
      options.sampleProbesFile = next;
      index += 1;
    } else if (current === '--podmioty-query') {
      options.podmiotyQuery = next;
      index += 1;
    } else if (current === '--wspolnicy-query') {
      options.wspolnicyQuery = next;
      index += 1;
    } else if (current === '--skladnik-query') {
      options.skladnikQuery = next;
      index += 1;
    } else if (current === '--rodzaj-skladnika') {
      options.rodzajSklanika = next;
      index += 1;
    } else if (current === '--doradcy-page-size') {
      options.doradcyPageSize = next;
      index += 1;
    } else if (current === '--doradcy-max-pages') {
      options.doradcyMaxPages = next;
      index += 1;
    } else if (current === '--sync-obwieszczenia') {
      options.syncObwieszczenia = true;
    } else if (current === '--sync-doradcy') {
      options.syncDoradcy = true;
    } else if (current === '--include-xml') {
      options.includeXml = true;
    } else if (current === '--reset-db') {
      options.resetDatabase = true;
    } else if (current === '--headless') {
      options.browserVisible = false;
    } else if (current === '--show-browser') {
      options.browserVisible = true;
    } else if (current === '--help') {
      options.help = true;
    }
  }

  return options;
}

async function runFromCli() {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    console.log(`
Usage:
  npm run scrape -- --sync-obwieszczenia --date-from 2026-06-13 --date-to 2026-06-16
  npm run scrape -- --sync-doradcy --doradcy-page-size 50 --doradcy-max-pages 5
  npm run scrape -- --podmioty-query "agro"
  npm run scrape -- --skladnik-query "agro" --rodzaj-skladnika RU
  npm run scrape -- --sample-file ./stare/krz/obwieszczenia_results.json --sample-probes-file ./path/to/krz-direct-probes.json --reset-db

Flags:
  --sync-obwieszczenia
  --sync-doradcy
  --date-from YYYY-MM-DD
  --date-to YYYY-MM-DD
  --include-xml
  --podmioty-query TEXT
  --wspolnicy-query TEXT
  --skladnik-query TEXT
  --rodzaj-skladnika RU|PM|SP|NR|NA
  --doradcy-page-size N
  --doradcy-max-pages N
  --sample-file PATH
  --sample-probes-file PATH
  --max-items N
  --reset-db
  --headless
  --show-browser
`);
    return;
  }

  const result = await syncKrz(args);
  console.log(JSON.stringify(result, null, 2));
}

const isDirectExecution = process.argv[1] === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  runFromCli().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
