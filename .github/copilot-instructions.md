# Copilot Instructions for KRZ Local Replica

## Cel projektu

To repozytorium implementuje **lokalny system wyszukiwania danych KRZ**, zasilany przez odtwarzanie requestów HTTP używanych przez oficjalny portal `https://krz.ms.gov.pl/`.

Projekt:
- **nie używa scrapowania HTML/DOM jako źródła danych biznesowych**,
- przechwytuje i odtwarza requesty `GET` / `POST` z wewnętrznego API KRZ,
- zapisuje dane do lokalnej bazy **SQLite**,
- udostępnia je przez **Express.js API** i prosty frontend.

## Stos technologiczny

- **Node.js**
- **ES Modules** (`"type": "module"`)
- **Express.js**
- **SQLite + better-sqlite3**
- **Vanilla JavaScript**
- **Tailwind CSS z CDN** na frontendzie
- **Puppeteer** tylko do przechwytywania tokenu / analizy ruchu i odtwarzania requestów w kontekście prawdziwej sesji przeglądarki

## Najważniejsze reguły architektoniczne

1. **Nie dodawaj rozwiązań opartych na parsowaniu DOM jako głównym mechanizmie pozyskiwania danych.**
   - Zakaz traktowania HTML jako źródła rekordów KRZ.
   - Nie dodawaj Cheerio ani podobnych bibliotek do ekstrakcji danych z widoków KRZ.

2. **Puppeteer nie służy tutaj do scrapowania HTML.**
   - Może być używany wyłącznie do:
     - przechwycenia tokenu Bearer,
     - uruchomienia requestów w kontekście sesji przeglądarki,
     - analizy ruchu sieciowego podczas reverse engineeringu.

3. **Nowe integracje danych buduj przez analizę ruchu sieciowego i requestów API KRZ.**
   - Preferuj jawne endpointy `GET` / `POST`.
   - Zapisuj pełne odpowiedzi w `raw_json`, a ważne pola mapuj do osobnych kolumn.

4. **Używaj async/await dla operacji asynchronicznych.**
   - Obsługę błędów sieciowych prowadź jawnie.
   - Dla requestów KRZ stosuj retry/backoff zgodnie z istniejącym wzorcem w `requestWithRetry(...)`.

5. **Zachowuj nazewnictwo zgodne z KRZ.**
   - Nazwy tabel i pól mają być możliwie bliskie oficjalnym bytom API KRZ.
   - Nie wprowadzaj ogólnych nazw typu `records`, jeśli istnieje konkretna nazwa domenowa KRZ.

6. **`postepowanie` jest centralnym hubem modelu danych.**
   - Nowe byty powinny być, jeśli to możliwe, powiązane z `postepowanieId`.
   - Jeśli rekord zależny pojawia się przed pełnym szczegółem postępowania, zachowaj zgodność z istniejącym wzorcem stubów i późniejszego uzupełniania.

7. **Frontend korzysta wyłącznie z lokalnej bazy i własnego API Express.**
   - Nie wywołuj KRZ bezpośrednio z przeglądarki użytkownika końcowego.

## Główne pliki

- `scraper.js` — synchronizacja/import danych KRZ
- `db.js` — schema SQLite, upserty, wyszukiwanie lokalne
- `index.js` — API Express i serwowanie frontendu
- `public/index.html` — frontend
- `docs/KRZ_DISCOVERY.md` — notatki reverse engineeringowe
- `docs/artifacts/krz-api-catalog.json` — zapis requestów/odpowiedzi
- `docs/artifacts/krz-direct-probes.json` — próbki realnych odpowiedzi API

## Model bazy danych

Najważniejsze tabele:

- `postepowanie`
  - PK: `postepowanieId`
  - centralny byt agregujący sprawę/postępowanie

- `metrykaOF`
  - PK: `postepowanieId`
  - dane metryki osoby fizycznej, m.in. `pesel`, `nip`, `imie`, `nazwisko`

- `uczestnikPodmiot`
  - PK: `id`
  - uczestnicy będący podmiotami

- `uczestnikOsobaFizyczna`
  - PK: `uczestnikId`

- `uczestnikOsobaFizycznaJDG`
  - PK: `uczestnikId`

- `wspolnik`
  - PK: `id`

- `obwieszczenie`
  - PK: `dokumentUuidSpr`
  - pola domenowe m.in. `numerObwieszczenia`, `sygnaturaPostepowania`, `nazwaPodmiotu`

- `postepowanieObwieszczenie`
  - PK: `id`

- `skladnikMasy`
  - PK: `idZewnetrzny`

- `podstawoweDane`
  - PK: `idZewnetrzny`

- `podmiot`
  - PK: `idZewnetrzny`

- `uczestnikDoradca`
  - PK: `uczestnikDoradcaId`

- `doradca`
  - PK: `id`

- `syncState`
  - PK: `key`
  - przechowuje stan synchronizacji

Reguła zapisu:
- ważne pola trafiają do normalnych kolumn,
- pełna odpowiedź z KRZ trafia do `raw_json`,
- zagnieżdżone struktury pomocnicze trafiają do `*_json`,
- zapis ma działać jako **upsert**, nie jako insert-only.

## Najważniejsze endpointy KRZ używane przez scraper

### Postępowania / podmioty

- `GET /api/v1/postepowanie/wyszukaj-po-podmiocie?nazwaPodmiotu=...&identyfikator=`
- `GET /api/v1/postepowanie/szczegoly?id=...`
- `GET /api/v1/postepowanie/aktualna-metryka?id=...`
- `GET /api/v1/postepowanie/uczestnik-doradca/lista-szczegoly?id=...`
- `GET /api/v1/postepowanie/obwieszczenie/lista-szczegoly?id=...`

### Wspólnicy

- `GET /api/v1/wspolnik/wyszukaj-po-podmiocie?identyfikator=&nazwaPodmiotu=...`

### Masa upadłości

- `POST /api/v1/skladnik-masy/wyszukaj`
- `GET /api/v1/skladnik-masy/prawo-majatkowe?uuid=...`
- `GET /api/v1/skladnik-masy/ruchomosc?uuid=...`
- `GET /api/v1/skladnik-masy/srodek-pieniezny?uuid=...`
- `GET /api/v1/skladnik-masy/nieruchomosc?uuid=...`
- `GET /api/v1/skladnik-masy/naleznosc?uuid=...`

### Obwieszczenia

- `GET /api/v1/obwieszczenie/wyszukaj-po-dacie?...`
- `GET /api/v1/obwieszczenie/xml?id=...`

### Doradcy restrukturyzacyjni

- `GET /rdr-api/wyszukiwarka/doradcy?pageSize=...&pageNumber=...`
- `GET /rdr-api/wyszukiwarka/doradcy/{id}`

## Lokalny API Express

- `GET /health`
- `GET /api/stats`
- `GET /api/search`

`/api/search` obsługuje filtry:
- `q`
- `pesel`
- `nip`
- `name`
- `signature`
- `limit`

## Jak rozszerzać projekt

Przy dodawaniu nowej funkcji:

1. Najpierw ustal rzeczywisty endpoint KRZ i strukturę odpowiedzi.
2. Dodaj mapowanie do `db.js`:
   - nowe tabele lub nowe kolumny,
   - indeksy dla pól wyszukiwawczych,
   - `raw_json` dla pełnej odpowiedzi.
3. Dodaj sync do `scraper.js`:
   - request,
   - retry/backoff,
   - zapis/upsert,
   - powiązanie z `postepowanieId`, jeśli dotyczy.
4. Jeśli dane mają być widoczne w UI, rozszerz:
   - `searchKrzData(...)` w `db.js`
   - ewentualnie frontend w `public/index.html`

## Czego nie robić

- nie dodawaj scrapowania DOM jako źródła danych,
- nie omijaj lokalnej bazy bezpośrednimi requestami z frontendu do KRZ,
- nie wprowadzaj generycznych tabel, jeśli istnieje oficjalny byt KRZ,
- nie usuwaj `raw_json`, bo pełni rolę audytową i ułatwia dalsze mapowanie,
- nie zmieniaj istniejących kluczy głównych na sztuczne identyfikatory bez wyraźnego powodu.
