//==================================
//Mikó Sándor Neptun Kód: JI0X00
//==================================

// ========================================
// API és HTML-elemek
// ========================================

const API_URL = "/api/movies";

const movieForm = document.getElementById("movie-form");
const movieTitle = document.getElementById("movie-title");
const movieList = document.getElementById("movie-list");
const emptyMessage = document.getElementById("empty-message");
const message = document.getElementById("message");

const totalCount = document.getElementById("total-count");
const watchedCount = document.getElementById("watched-count");
const toWatchCount = document.getElementById("to-watch-count");

const editDialog = document.getElementById("edit-dialog");
const editForm = document.getElementById("edit-form");
const editTitle = document.getElementById("edit-title");
const cancelEdit = document.getElementById("cancel-edit");

let movies = [];
let editingMovieId = null;
let busy = false;


// ========================================
// Kommunikáció a backenddel
// ========================================

async function apiRequest(url, method = "GET", data = null) {

    const options = { method };

    if (data !== null) {
        options.headers = {
            "Content-Type": "application/json"
        };

        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);

    if (!response.ok) {

        let errorMessage = `Szerverhiba (${response.status}).`;

        try {
            const errorData = await response.json();

            if (errorData.error) {
                errorMessage = errorData.error;
            }
        } catch {
            // Ha a válasz nem JSON, marad az alapüzenet.
        }

        throw new Error(errorMessage);
    }

    // A DELETE kérés 204-es, üres választ ad.
    if (response.status === 204) {
        return null;
    }

    return await response.json();
}


// ========================================
// Visszajelzések
// ========================================

function showMessage(text, type = "success") {

    message.textContent = text;
    message.className = `message-${type}`;
    message.hidden = false;
}

function hideMessage() {
    message.hidden = true;
}

function setBusy(value) {

    busy = value;

    document.querySelectorAll("button").forEach(button => {
        button.disabled = value;
    });
}

function validateTitle(title) {

    if (title.length === 0) {
        throw new Error("A film címe nem lehet üres.");
    }

    if (title.length > 255) {
        throw new Error("A film címe legfeljebb 255 karakter lehet.");
    }
}


// ========================================
// Filmek betöltése
// GET /api/movies
// ========================================

async function loadMovies() {

    movies = await apiRequest(API_URL);

    displayMovies();
    updateStatistics();
}


// ========================================
// Statisztikák frissítése
// ========================================

function updateStatistics() {

    totalCount.textContent = movies.length;

    watchedCount.textContent = movies.filter(
        movie => movie.status === "WATCHED"
    ).length;

    toWatchCount.textContent = movies.filter(
        movie => movie.status === "TO_WATCH"
    ).length;
}


// ========================================
// Filmek megjelenítése
// ========================================

function displayMovies() {

    movieList.replaceChildren();

    emptyMessage.hidden = movies.length !== 0;

    movies.forEach(movie => {

        const row = document.createElement("tr");

        // Film címe
        const titleCell = document.createElement("td");
        titleCell.textContent = movie.title;

        // Film állapota
        const statusCell = document.createElement("td");
        const statusLabel = document.createElement("span");

        const isWatched = movie.status === "WATCHED";

        statusLabel.textContent = isWatched
            ? "Megnézett"
            : "Megnézendő";

        statusLabel.className = isWatched
            ? "status status-watched"
            : "status status-to-watch";

        statusCell.appendChild(statusLabel);

        // Műveletek
        const actionsCell = document.createElement("td");
        const actions = document.createElement("div");

        actions.className = "actions";

        // Állapotváltás gomb
        const statusButton = createButton(
            isWatched ? "Megnézendő" : "Megnézett",
            "btn-status",
            () => changeStatus(movie)
        );

        // Módosítás gomb
        const editButton = createButton(
            "Módosítás",
            "btn-edit",
            () => openEditDialog(movie)
        );

        // Törlés gomb
        const deleteButton = createButton(
            "Törlés",
            "btn-delete",
            () => deleteMovie(movie)
        );

        actions.append(
            statusButton,
            editButton,
            deleteButton
        );

        actionsCell.appendChild(actions);

        row.append(
            titleCell,
            statusCell,
            actionsCell
        );

        movieList.appendChild(row);
    });
}


// ========================================
// Gomb létrehozása
// ========================================

function createButton(text, className, action) {

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = text;
    button.className = `btn ${className}`;
    button.disabled = busy;

    button.addEventListener("click", action);

    return button;
}


// ========================================
// Műveletek közös hibakezelése
// ========================================

async function performAction(action, successMessage) {

    if (busy) {
        return false;
    }

    hideMessage();
    setBusy(true);

    try {

        await action();

        try {
            await loadMovies();
            showMessage(successMessage);
        } catch {
            showMessage(
                "A művelet sikerült, de a lista frissítése nem. " +
                "Frissítsd az oldalt!",
                "error"
            );
        }

        return true;

    } catch (error) {

        showMessage(error.message, "error");
        return false;

    } finally {

        setBusy(false);
    }
}


// ========================================
// Új film hozzáadása
// POST /api/movies
// ========================================

movieForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (busy) return;

    const title = movieTitle.value.trim();

    try {
        validateTitle(title);
    } catch (error) {
        showMessage(error.message, "error");
        movieTitle.focus();
        return;
    }

    const success = await performAction(

        () => apiRequest(API_URL, "POST", { title }),

        "A film sikeresen hozzáadva."
    );

    if (success) {
        movieForm.reset();
        movieTitle.focus();
    }
});


// ========================================
// Módosító ablak megnyitása
// ========================================

function openEditDialog(movie) {

    if (busy) return;

    editingMovieId = movie.id;
    editTitle.value = movie.title;

    editDialog.showModal();

    editTitle.focus();
    editTitle.select();
}

cancelEdit.addEventListener("click", () => {

    if (!busy) {
        editDialog.close();
    }
});

editDialog.addEventListener("cancel", event => {

    if (busy) {
        event.preventDefault();
    }
});

editDialog.addEventListener("close", () => {

    editingMovieId = null;
});


// ========================================
// Film címének módosítása
// PUT /api/movies/{id}
// ========================================

editForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (busy || editingMovieId === null) return;

    const title = editTitle.value.trim();

    try {
        validateTitle(title);
    } catch (error) {
        editTitle.setCustomValidity(error.message);
        editTitle.reportValidity();
        return;
    }

    const id = editingMovieId;

    editDialog.close();

    await performAction(

        () => apiRequest(
            `${API_URL}/${id}`,
            "PUT",
            { title }
        ),

        "A film címe sikeresen módosítva."
    );
});

editTitle.addEventListener("input", () => {
    editTitle.setCustomValidity("");
});


// ========================================
// Film állapotának módosítása
// PATCH /api/movies/{id}/status
// ========================================

async function changeStatus(movie) {

    if (busy) return;

    const newStatus = movie.status === "WATCHED"
        ? "TO_WATCH"
        : "WATCHED";

    await performAction(

        () => apiRequest(
            `${API_URL}/${movie.id}/status`,
            "PATCH",
            { status: newStatus }
        ),

        "A film állapota sikeresen módosítva."
    );
}


// ========================================
// Film törlése
// DELETE /api/movies/{id}
// ========================================

async function deleteMovie(movie) {

    if (busy) return;

    const confirmed = window.confirm(
        `Biztosan törlöd ezt a filmet?\n\n${movie.title}`
    );

    if (!confirmed) {
        return;
    }

    await performAction(

        () => apiRequest(
            `${API_URL}/${movie.id}`,
            "DELETE"
        ),

        "A film sikeresen törölve."
    );
}


// ========================================
// Alkalmazás indítása
// ========================================

async function init() {

    setBusy(true);

    try {

        await loadMovies();

    } catch (error) {

        showMessage(
            `A filmek betöltése sikertelen: ${error.message}`,
            "error"
        );

    } finally {

        setBusy(false);
    }
}

init();
