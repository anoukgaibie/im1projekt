const button = document.getElementById("darkmode");

// Gespeicherten Darkmode wiederherstellen
if (localStorage.getItem("darkmode") === "aktiv") {
    document.body.classList.add("darkmode");
}

// Farbmodus wechseln und speichern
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
<!-- KONTAKTFORMULAR -->
const formular = document.querySelector(".kontaktformular");

if (formular) {
    formular.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Merci für dini Nochricht! ★");

        formular.reset();
    });
}