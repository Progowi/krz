# KRZ Discovery Notes

Ten plik zapisuje wiedzę zebraną podczas analizy live portalu KRZ i refaktoru projektu do modelu zgodnego z oficjalnym API. Celem jest to, żeby wiedza nie była trzymana tylko w sesji Copilota.

## 1. Topologia portalu KRZ

Portal `https://krz.ms.gov.pl/` działa jako shell SPA. Faktyczne widoki wyszukiwarek ładują się w osobnych GUI:

- `https://krz-rejpub-gui-krz-pub-prod.apps.ocp.prod.ms.gov.pl`
- `https://krz-rdr-gui-krz-rdr-prod.apps.ocp.prod.ms.gov.pl`

Shell korzysta m.in. z:

- `GET /services/portal-registry/api/v1/user/applications`
- `GET /services/portal-registry/api/v1/user/applications/KRZPortalPUB/versions/1.9`

To z registry można odczytać, które widoki i moduły są podpięte do portalu.

## 2. Najważniejsze odkryte endpointy

### Tablica obwieszczeń

- `GET /api/v1/slownik/grupy-kategorie-obwieszczen`
- `GET /api/v1/obwieszczenie/wyszukaj-po-dacie?...`
- `GET /api/v1/obwieszczenie/xml?id=...`

Charakter odpowiedzi:
- grouped response z `grupaKategoriiKategorieObweszczeniaResponse`
- każda grupa zawiera kategorie, a kategorie listy `obwieszczenia`
- portal publiczny potrafi uciąć wynik do limitu 1000 rekordów dla zbyt szerokich kryteriów

### Wyszukiwanie podmiotów

- `GET /api/v1/postepowanie/wyszukaj-po-podmiocie?nazwaPodmiotu=...&identyfikator=`

Charakter odpowiedzi:
- obiekt z polami:
  - `czyPrzekroczono`
  - `iloscWBazie`
  - `iloscPozycjiWyswietlanych`
  - `listaUczestnikow`

`listaUczestnikow` zawiera m.in. `postepowanieId`, `nazwa`, `nip`, `krs`, `formaPrawna`, `miejscowoscSiedziby`.

### Wyszukiwanie wspólników

- `GET /api/v1/wspolnik/wyszukaj-po-podmiocie?identyfikator=&nazwaPodmiotu=...`

Charakter odpowiedzi:
- lista lub pusta lista
- endpoint jest czuły na jakość kryteriów; szerokie lub nietrafione zapytania mogą nie dać reprezentatywnej próbki

### Wyszukiwanie masy upadłościowej

- `POST /api/v1/skladnik-masy/wyszukaj`
- `GET /api/v1/skladnik-masy/prawo-majatkowe?uuid=...`
- `GET /api/v1/skladnik-masy/ruchomosc?uuid=...`
- `GET /api/v1/skladnik-masy/srodek-pieniezny?uuid=...`
- `GET /api/v1/skladnik-masy/nieruchomosc?uuid=...`
- `GET /api/v1/skladnik-masy/naleznosc?uuid=...`

Charakter odpowiedzi:
- wynik wyszukiwarki zwraca listy typu `listaZnalezionychMas` oraz liczniki
- detail składnika zawiera:
  - `idZewnetrznyPostepowania`
  - `sygnatura`
  - `aktualnyObiekt`
  - dane `podmiot`

### Szczegóły postępowania

- `GET /api/v1/postepowanie/szczegoly?id=...`
- `GET /api/v1/postepowanie/aktualna-metryka?id=...`
- `GET /api/v1/postepowanie/uczestnik-doradca/lista-szczegoly?id=...`
- `GET /api/v1/postepowanie/obwieszczenie/lista-szczegoly?id=...`

To są kluczowe endpointy spinające model danych wokół `postepowanie`.

### Doradcy restrukturyzacyjni

- `GET /rdr-api/wyszukiwarka/doradcy?pageSize=...&pageNumber=...`
- `GET /rdr-api/wyszukiwarka/doradcy/{id}`

Charakter odpowiedzi:
- lista ma paginację w stylu Spring
- detail doradcy zawiera dodatkowe dane kontaktowe oraz `listaPostepowan`

## 3. Architektura modelu lokalnego

Najważniejsza decyzja projektowa: **`postepowanie` jest centralnym hubem lokalnej bazy**.

Dlaczego:
- wiele endpointów zwraca tylko fragmenty danych,
- różne widoki KRZ odnoszą się do tego samego postępowania,
- łatwiej robić aktualizacje, upserty i przyszły incremental sync.

## 4. Tabele SQLite używane w projekcie

Schemat został nazwany zgodnie z terminologią KRZ:

- `postepowanie`
- `metrykaOF`
- `uczestnikPodmiot`
- `uczestnikOsobaFizyczna`
- `uczestnikOsobaFizycznaJDG`
- `wspolnik`
- `obwieszczenie`
- `postepowanieObwieszczenie`
- `skladnikMasy`
- `podstawoweDane`
- `podmiot`
- `uczestnikDoradca`
- `doradca`
- `syncState`

Praktyka zapisu:
- kluczowe pola trafiają do kolumn indeksowanych,
- pełne odpowiedzi są zachowywane w `raw_json`,
- część struktur zagnieżdżonych trafia do dedykowanych kolumn `*_json`,
- insert działa jako **upsert**,
- kiedy zależne rekordy pojawiają się przed pełnym szczegółem postępowania, system tworzy minimalny stub `postepowanie`, a potem go uzupełnia.

## 5. Co umie obecny scraper

### Import offline

- próbki obwieszczeń z `stare/krz/obwieszczenia_results.json`
- próbki z przechwyconych endpointów z `docs/artifacts/krz-direct-probes.json`

### Sync live

- obwieszczenia po zakresie dat
- wyszukiwanie podmiotów po frazie
- wyszukiwanie wspólników po frazie
- wyszukiwanie składników masy po frazie i typie
- lista oraz detail doradców restrukturyzacyjnych
- dociąganie bundle szczegółów dla `postepowanie`

### Mechanika techniczna

- przechwytywanie Bearer tokena przez Puppeteer
- retry z rosnącym backoffem
- konfigurowalny delay między requestami
- paginacja dla doradców
- lokalne zapisywanie stanu sync do `syncState`

## 6. Lokalna wyszukiwarka

Endpoint:

- `GET /api/search`

Wyszukiwanie działa wyłącznie po lokalnej SQLite i robi union wyników z kilku tabel:
- `postepowanie`
- `obwieszczenie`
- `podmiot`
- `uczestnikPodmiot`
- `uczestnikOsobaFizyczna`
- `uczestnikOsobaFizycznaJDG`
- `skladnikMasy`
- `doradca`
- `wspolnik`

Obsługiwane filtry:
- `q`
- `pesel`
- `nip`
- `name`
- `signature`
- `limit`

## 7. Ważne ograniczenia

1. KRZ nie wygląda jak jedno proste publiczne API do pełnego dumpa wszystkiego.
2. Część sekcji jest wyszukiwarką sterowaną kryteriami, więc pełna replikacja wymaga strategii seedowania i aktualizacji.
3. Token/autoryzacja są pozyskiwane z prawdziwej sesji przeglądarkowej.
4. Dane z próbek są przydatne do testów, ale nie zastępują prawdziwego incremental sync.

## 8. Artefakty do dalszej analizy

W repo są zapisane surowe artefakty z przechwycenia:

- `docs/artifacts/krz-api-catalog.json`
- `docs/artifacts/krz-direct-probes.json`

To są najważniejsze pliki do dalszego reverse engineeringu i rozbudowy sync live.

## 9. Następny sensowny etap

Najbardziej naturalny kolejny krok:

1. dodać **incremental sync bez resetowania bazy**,
2. utrwalić mapowanie odpowiedzi live do wszystkich istotnych bytów,
3. dodać harmonogram aktualizacji i znaczniki `updatedAt/lastSeenAt` jako podstawę odświeżania danych.
