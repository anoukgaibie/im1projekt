const button = document.getElementById("darkmode");

if (localStorage.getItem("darkmode") === "aktiv") {
    document.body.classList.add("darkmode");
}

button.addEventListener("click", function () {
    document.body.classList.toggle("darkmode");

    if (document.body.classList.contains("darkmode")) {
        localStorage.setItem("darkmode", "aktiv");
    } else {
        localStorage.setItem("darkmode", "inaktiv");
    }
})


// Sucht im HTML nach dem Button mit der ID "darkmode".
const button = document.getElementById("darkmode");

// Überprüft, ob der Darkmode im Browser bereits als aktiv gespeichert ist.
if (localStorage.getItem("darkmode") === "aktiv") {

    // Fügt dem Body die CSS-Klasse "darkmode" hinzu.
    document.body.classList.add("darkmode");
}

// Wartet darauf, dass auf den Darkmode-Button geklickt wird.
button.addEventListener("click", function () {

    // Fügt die Klasse "darkmode" hinzu oder entfernt sie wieder.
    // Dadurch wird zwischen Lightmode und Darkmode gewechselt.
    document.body.classList.toggle("darkmode");

    // Überprüft, ob der Body die Klasse "darkmode" enthält.
    if (document.body.classList.contains("darkmode")) {

        // Speichert im Browser, dass der Darkmode aktiviert ist.
        localStorage.setItem("darkmode", "aktiv");

    } else {

        // Speichert im Browser, dass der Darkmode deaktiviert ist.
        localStorage.setItem("darkmode", "inaktiv");
    }
});//