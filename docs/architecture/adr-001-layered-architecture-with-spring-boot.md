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
