# MovieTracker

A MovieTracker egy egyszerű webalapú filmkövető alkalmazás, amely a Nyíregyházi Egyetem egyetemi beadandó projektjeként készült. Segítségével a felhasználó nyilvántarthatja a már megtekintett és a később megtekintendő filmeket.

## Funkciók

- Új film hozzáadása cím alapján.
- Filmek listázása, címük módosítása és törlése.
- Megtekintési állapot váltása: Megnézett / Megnézendő.
- Törlés előtti megerősítés és címellenőrzés.
- Statisztika az összes, megtekintett és megtekintendő filmről.
- Tartós adattárolás H2 adatbázisban.
- Reszponzív felhasználói felület.

## Alkalmazott technológiák

| Terület | Technológia |
| --- | --- |
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Java 21, Spring Boot |
| Adatbázis | H2, Spring Data JPA |
| Kommunikáció | REST API, Fetch API, JSON |
| Projektkezelés | Apache Maven |
| Verziókezelés | Git, GitHub |

## Architektúra

A backend réteges felépítésű: a Controller fogadja a HTTP-kéréseket, a Service kezeli az üzleti logikát, a Repository biztosítja az adatbázis-hozzáférést, az Entity pedig az adatmodellt képviseli.

```mermaid
flowchart TD
    A[Frontend: HTML, CSS, JavaScript] -->|REST API / JSON| B[Controller]
    B --> C[Service]
    C --> D[Repository]
    D --> E[(H2 adatbázis)]
```

A Spring Boot a `src/main/resources/static` könyvtárból szolgálja ki a frontendet, valamint biztosítja a REST API-végpontokat. A frontend és a backend egyetlen alkalmazásként indítható.

## Rendszerkövetelmények

- Java JDK 21
- Apache Maven (a tesztelt verzió: 3.9.16)
- Git (a repository klónozásához)
- Modern webböngésző
- Szabad 8080-as port

Külön adatbázis-szerver telepítése nem szükséges.

## Telepítés és futtatás

1. A repository klónozása:

   ```bash
   git clone https://github.com/norayahey/Tracker.git
   cd Tracker
   ```

2. A fejlesztői környezet ellenőrzése:

   ```bash
   java -version
   mvn -version
   ```

3. Az alkalmazás indítása:

   ```bash
   mvn spring-boot:run
   ```

4. A sikeres indítás után nyisd meg a böngészőben: [http://localhost:8080/](http://localhost:8080/).

Az alkalmazás leállításához nyomd meg a terminálban a `Ctrl+C` billentyűkombinációt. Egyszerre csak egy példányt futtass, mert a H2 adatbázisfájl zárolása megakadályozhatja egy második példány indítását.

## Használat

1. Írd be a film címét, majd add hozzá a listához.
2. A film állapotát a hozzá tartozó állapotváltó gombbal módosíthatod.
3. A Módosítás gombbal átírhatod a film címét.
4. A Törlés gombbal, megerősítés után eltávolíthatod a filmet.

A statisztikai számlálók a műveletek után frissülnek. Az adatok oldalfrissítés és szerver-újraindítás után is megmaradnak.

## Képernyőképek
<!-- A képek elkészítése és mentése után távolítsd el az alábbi HTML-komment jelölőit. -->

### Kezdőoldal

![MovieTracker kezdőoldal](docs/screenshots/dashboard.png)

### Film módosítása

![Film módosítása](docs/screenshots/edit-movie.png)

### Mobilnézet

![MovieTracker mobilnézet](docs/screenshots/mobile.png)

## REST API

Alapcím: `http://localhost:8080`

| HTTP-metódus | Végpont | Művelet | Sikeres válasz |
| --- | --- | --- | --- |
| GET | `/api/movies` | Filmek listázása | 200 |
| POST | `/api/movies` | Film hozzáadása | 201 |
| PUT | `/api/movies/{id}` | Film címének módosítása | 200 |
| PATCH | `/api/movies/{id}/status` | Állapot módosítása | 200 |
| DELETE | `/api/movies/{id}` | Film törlése | 204 |

Példa új film hozzáadására (`POST /api/movies`):

```json
{"title": "Eredet"}
```

Példa válaszra:

```json
{"id": 1, "title": "Eredet", "status": "TO_WATCH"}
```

Példa állapotváltásra (`PATCH /api/movies/1/status`):

```json
{"status": "WATCHED"}
```

A megengedett állapotértékek: `TO_WATCH` és `WATCHED`. A film címe nem lehet üres, és legfeljebb 255 karakter hosszú lehet. Hibás kérés esetén az API 400-as, nem létező film esetén 404-es státuszkódot adhat vissza.

## Projektstruktúra

```text
Tracker/
├── docs/
│   ├── api-contract.md
│   ├── user-flow.md
│   └── architecture/
│       └── adr-001-layered-architecture-with-spring-boot.md
├── src/
│   ├── main/
│   │   ├── java/com/movietracker/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── repository/
│   │   │   ├── entity/
│   │   │   ├── exception/
│   │   │   └── MovieTrackerApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── css/style.css
│   │           └── js/movies.js
│   └── test/
├── pom.xml
└── README.md
```

A fenti ábra a fontosabb projektfájlokat mutatja, nem a teljes könyvtárlistát.

## Tesztelés

A backend automatizált tesztjeinek futtatása:

```bash
mvn clean test
```

A fejlesztés során a backend tesztfuttatása sikeres volt. A kézi integrációs tesztelés során mind a 16 ellenőrzés sikeresen teljesült, beleértve a filmkezelési műveleteket, az állapotváltást, a beviteli ellenőrzést, a statisztikákat, a tartós adattárolást, a REST API működését és a 375 px szélességű mobilnézetet. A tesztelés során nem jelentkezett JavaScript-hiba a böngésző konzoljában.

## További dokumentáció

- [API-szerződés](docs/api-contract.md)
- [Felhasználói folyamatok](docs/user-flow.md)
- [Architektúradöntés (ADR-001)](docs/architecture/adr-001-layered-architecture-with-spring-boot.md)

## Fejlesztők

- **Mikó Sándor** – frontend fejlesztés, frontend–backend integráció és integrációs tesztelés.
- **[Csapattárs neve]** – backend fejlesztés, adatbázis és REST API.

**Intézmény:** Nyíregyházi Egyetem  
**Projekt:** egyetemi beadandó, 2026
