# API Contract

Base URL: `http://localhost:8080`. All bodies are JSON.

| Operation | Method | Endpoint | Request body | Successful response | Explanation |
|---|---|---|---|---|---|
| Add movie | POST | `/api/movies` | `{"title":"Inception"}` | `201 Created` + `{"id":1,"title":"Inception","status":"TO_WATCH"}` | Creates a movie; new movies start as `TO_WATCH`. |
| List movies | GET | `/api/movies` | – | `200 OK` + `[{"id":1,"title":"Inception","status":"TO_WATCH"}]` | Returns all movies (empty list if none). |
| Edit title | PUT | `/api/movies/{id}` | `{"title":"Interstellar"}` | `200 OK` + updated movie | Replaces the title of one movie. |
| Change status | PATCH | `/api/movies/{id}/status` | `{"status":"WATCHED"}` | `200 OK` + updated movie | Status is `WATCHED` (megnézett) or `TO_WATCH` (megnézendő). |
| Delete movie | DELETE | `/api/movies/{id}` | – | `204 No Content` | Removes the movie. |

## Error responses

Body format: `{"error":"message"}`

| Status | When |
|---|---|
| 400 Bad Request | Empty/blank title, title longer than 255 characters, missing body, or unknown status value. |
| 404 Not Found | No movie exists with the given `{id}`. |
