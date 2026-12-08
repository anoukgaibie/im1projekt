const button = document.getElementById("darkmode");

// Gespeicherten Darkmode übernehmen
if (localStorage.getItem("darkmode") === "aktiv") {
    document.body.classList.add("darkmode");
}

// Beim Klicken zwischen Lightmode und Darkmode wechseln
if (button) {
    button.addEventListener("click", function () {

        document.body.classList.toggle("darkmode");

        if (document.body.classList.contains("darkmode")) {
            localStorage.setItem("darkmode", "aktiv");
        } else {
            localStorage.setItem("darkmode", "inaktiv");
        }
    });
}