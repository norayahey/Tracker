# User Flow – Movie Management

1. The user opens the application and requests the movie list (`GET /api/movies`).
2. The user adds a movie by entering a title (`POST /api/movies`). The movie appears in the list as `TO_WATCH`.
3. After watching it, the user changes its status to `WATCHED` (`PATCH /api/movies/{id}/status`).
4. If the title has a typo, the user edits it (`PUT /api/movies/{id}`).
5. If the movie is no longer wanted, the user deletes it (`DELETE /api/movies/{id}`).
6. After every action the list is requested again to show the current state.

Error paths: an empty title is rejected (400); an unknown movie ID is rejected (404).

```mermaid
flowchart TD
    A[Open app / view list] --> B{What to do?}
    B -->|Add| C[Enter title] --> D[Movie saved as TO_WATCH] --> A
    B -->|Change status| E[Select movie, choose WATCHED or TO_WATCH] --> A
    B -->|Edit| F[Select movie, enter new title] --> A
    B -->|Delete| G[Select movie, confirm] --> A
```
