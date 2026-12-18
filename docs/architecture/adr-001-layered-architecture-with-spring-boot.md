# ADR-001: MovieTracker technológiája és architektúrája

- **Status:** Accepted
- **Date:** 2026-11-21

## Kontextus

A MovieTracker egy egyszerű filmkövető alkalmazás, amelyben a felhasználók filmeket adhatnak hozzá, listázhatják, szerkeszthetik és törölhetik őket, valamint módosíthatják a megtekintési állapotukat. 

## Döntés

- Backend keretrendszer: Spring Boot

- Adatbázis: H2

- A Spring Boot egyszerűvé teszi a backend fejlesztését, a Spring Data JPA pedig lehetővé teszi az adatbázis, kezelését saját SQL lekérdezések írása nélkül.

## Consequences

- (+) Egyszerű, jól átlátható projektfelépítés.
- (+) A H2 használatához nincs szükség külön adatbázis-szerverre.
- (−) A frontendet és a backendet külön kell elindítani.

## Alternatívák

- **MySQL: Jó választás lett volna, de külön adatbázis-szervert és több konfigurációt igényel.

## Frontend technológiák

A felhasználói felület natív webes technológiák alkalmazáásval készült:

- HTML5: a felhasználói felület szerkezetének kialakítása.
- CSS3: a vizuális megjelenés és a reszponzív elrendezés biztosítása.
- JavaScript (Vanilla JavaScript): a felhasználói műveletek kezelése, az adatok dinamikus megjelenítése és a backend REST API-jával történő kommunikáció.

A frontend a Fetch API segítségével HTTP-kéréseket küld a backendnek. Az adatcsere JSON-formátumban történik.

## Frontend és backend integrációja

A frontend statikus állományai a Spring Boot alkalmazás src/main/resources/static könyvtárában találhatók.

A Spring Boot egyaránt kiszolgálja a felhasználói felületet és a REST API-végpontokat. Ennek eredményeként az alkalmazás egyetlen szerverfolyamattal futtatható, és nincs szükség külön frontend szerverre.

A megoldás előnyei:

- Egyszerűbb telepítés és futtatás.
- Nincs szükség külön frontend keretrendszerre.
- Nincs szükség külön CORS-konfigurációra.(az a szabályrendszer, amellyel egy szerver megmondja a böngészőnek, hogy mely más oldalakról érkező kéréseket engedélyezi az erőforrásaihoz)
- Egyszerűbb frontend–backend integráció.