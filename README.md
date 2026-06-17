# KRZ Local Replica

Lokalny system wyszukiwania i replikacji danych z **Krajowego Rejestru Zadłużonych (KRZ)**, oparty na przechwytywaniu i odtwarzaniu wewnętrznych zapytań HTTP używanych przez oficjalny portal `https://krz.ms.gov.pl/`.

Architektura projektu **nie opiera się na scrapowaniu HTML/DOM**. Zamiast tego aplikacja:
- analizuje ruch sieciowy oficjalnego SPA KRZ,
- odtwarza requesty `GET` / `POST` do wewnętrznych endpointów,
- zapisuje wyniki w lokalnej bazie **SQLite**,
- udostępnia dane przez własne API **Express.js** i prosty interfejs webowy.

To podejście jest stabilniejsze niż awaryjny scraping DOM i lepiej odwzorowuje rzeczywisty model danych KRZ.

## Wymagania wstępne

- **Node.js v18 lub nowszy**
- **npm**
- opcjonalnie: `sqlite3` CLI do ręcznego podglądu lokalnej bazy

## Instalacja

1. Sklonuj repozytorium:

```bash
git clone <ADRES_REPOZYTORIUM>
cd krz
```

2. Zainstaluj zależności:

```bash
npm install
```

## Konfiguracja po analizie Network

Projekt jest przygotowany do pracy z realnymi endpointami KRZ, ale część danych autoryzacyjnych zależy od aktualnej sesji i przechwyconego ruchu z przeglądarki.

Po analizie zakładki **Network** w DevTools zwróć uwagę na:
- docelowe adresy API,
- nagłówek `Authorization: Bearer ...`,
- dodatkowe nagłówki wymagane przez endpoint,
- ewentualne cookies lub parametry żądania,
- payloady dla requestów `POST`.

Najważniejsze miejsca konfiguracji w kodzie:

### 1. Adresy bazowe KRZ

Plik: `scraper.js`

Sekcja stałych:

```js
const KRZ_ROOT_URL = 'https://krz.ms.gov.pl/';
const KRZ_OBWIESZCZENIA_URL = 'https://krz.ms.gov.pl/#!/application/...';
const REJPUB_BASE_URL = 'https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl';
const RDR_BASE_URL = 'https://krz-rdr-gui-krz-rdr-prod.apps.ocp.prod.ms.gov.pl';
```

Jeżeli po stronie KRZ zmienią się hosty, wersje widoków lub ścieżki, zaktualizuj je właśnie tutaj.

### 2. Nagłówki requestów

Plik: `scraper.js`

Funkcja:

```js
async function requestInPage(page, { url, token, method = 'GET', headers = {}, body, responseType = 'json' })
```

W tym miejscu są składane nagłówki requestu:
- `authorization`
- `accept`
- dodatkowe `headers`

Jeżeli po analizie Network okaże się, że konkretny endpoint wymaga np. `content-type`, niestandardowych nagłówków albo tokenu przekazywanego inaczej, zaktualizuj tę funkcję lub miejsca wywołań `requestWithRetry(...)`.

### 3. Cookies / token sesji

Aktualnie token Bearer jest przechwytywany automatycznie przez Puppeteer z prawdziwej sesji portalu KRZ:

```js
async function captureAuthorizationToken(page, { timeoutMs })
```

Jeżeli w przyszłości zajdzie potrzeba użycia pliku cookies lub ręcznego wstrzyknięcia autoryzacji, najwłaściwsze miejsce na rozbudowę to:
- `captureAuthorizationToken(...)`
- `requestInPage(...)`

### 4. Parametry i payloady zapytań

Jeżeli chcesz dodać nowy typ synchronizacji, wzoruj się na już istniejących funkcjach w `scraper.js`, np.:
- `syncObwieszczenia(...)`
- `syncPodmiotySearch(...)`
- `syncWspolnicySearch(...)`
- `syncSkladnikMasySearch(...)`
- `syncDoradcy(...)`

## Uruchamianie projektu

### Start lokalnego serwera

Uruchamia API Express i frontend korzystający wyłącznie z lokalnej bazy SQLite:

```bash
npm start
```

Domyślny adres:

```bash
http://localhost:3000
```

### Uruchomienie scrapera

Główna komenda:

```bash
npm run scrape
```

Pomoc i pełna lista flag:

```bash
npm run scrape -- --help
```

### Przykładowe scenariusze

#### 1. Pobranie obwieszczeń z zakresu dat

```bash
npm run scrape -- --sync-obwieszczenia --date-from 2026-06-13 --date-to 2026-06-16
```

#### 2. Synchronizacja doradców restrukturyzacyjnych

```bash
npm run scrape -- --sync-doradcy --doradcy-page-size 50 --doradcy-max-pages 5
```

#### 3. Wyszukiwanie i zapis podmiotów

```bash
npm run scrape -- --podmioty-query "agro"
```

#### 4. Wyszukiwanie i zapis wspólników

```bash
npm run scrape -- --wspolnicy-query "agro"
```

#### 5. Wyszukiwanie i zapis składników masy

```bash
npm run scrape -- --skladnik-query "agro" --rodzaj-skladnika RU
```

#### 6. Odbudowa lokalnej bazy z próbek

To tryb pomocniczy do developmentu, testów i odtworzenia kontrolowanego zestawu danych:

```bash
node scraper.js \
  --reset-db \
  --sample-file ./stare/krz/obwieszczenia_results.json \
  --sample-probes-file ./docs/artifacts/krz-direct-probes.json
```

### Walidacja składni

```bash
npm run check
```

## Lokalne API

### `GET /health`

Szybki healthcheck:

```bash
curl http://localhost:3000/health
```

### `GET /api/stats`

Zwraca liczbę rekordów w najważniejszych tabelach:

```bash
curl http://localhost:3000/api/stats
```

### `GET /api/search`

Wyszukiwanie wyłącznie po lokalnej SQLite:

```bash
curl 'http://localhost:3000/api/search?q=AGRO'
curl 'http://localhost:3000/api/search?pesel=74091805123'
curl 'http://localhost:3000/api/search?nip=6931418940'
curl 'http://localhost:3000/api/search?signature=ZG1E/GUp-s/72/2022'
```

Obsługiwane parametry:
- `q`
- `pesel`
- `nip`
- `name`
- `signature`
- `limit`

## Lokalna baza danych

Domyślna ścieżka:

```bash
data/krz-local.sqlite
```

Przykładowe sprawdzenie zawartości:

```bash
sqlite3 data/krz-local.sqlite
.tables
.schema postepowanie
SELECT COUNT(*) FROM postepowanie;
SELECT COUNT(*) FROM obwieszczenie;
SELECT pesel, imie, nazwisko, postepowanieId FROM metrykaOF LIMIT 10;
SELECT * FROM podmiot WHERE pesel = '74091805123';
```

## Struktura katalogów

```text
krz/
├── .github/
│   └── copilot-instructions.md
├── data/
│   └── krz-local.sqlite
├── docs/
│   ├── artifacts/
│   │   ├── krz-api-catalog.json
│   │   └── krz-direct-probes.json
│   └── KRZ_DISCOVERY.md
├── public/
│   └── index.html
├── stare/
│   └── krz/
├── db.js
├── index.js
├── package.json
├── README.md
└── scraper.js
```

## Kluczowe założenia architektoniczne

1. **Nie parsujemy HTML jako źródła danych biznesowych.** Źródłem danych są requesty API używane przez SPA KRZ.
2. **Nazewnictwo tabel i kolumn utrzymujemy możliwie blisko oficjalnego KRZ**, aby mapowanie było czytelne.
3. **`postepowanie` jest centralnym bytem modelu**, do którego dowiązywane są szczegóły, uczestnicy, obwieszczenia, metryki i składniki masy.
4. **Dane są zapisywane przez upsert**, a nie przez ślepe inserty.
5. **Frontend korzysta wyłącznie z lokalnej bazy**, nigdy bezpośrednio z KRZ.

## Dodatkowa dokumentacja

Szczegółowe notatki techniczne i zapis odkrytych endpointów:

- `docs/KRZ_DISCOVERY.md`
- `docs/artifacts/krz-api-catalog.json`
- `docs/artifacts/krz-direct-probes.json`
