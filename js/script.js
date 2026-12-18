const button = document.getElementById("darkmode");

if (localStorage.getItem("darkmode") === "aktiv") {
    document.body.classList.add("darkmode");
}

function textAktualisieren() {
    if (button) {
        if (document.body.classList.contains("darkmode")) {
            button.querySelector(".darkmode-text").textContent = "lightmode";
        } else {
            button.querySelector(".darkmode-text").textContent = "darkmode";
        }
    }
}

textAktualisieren();

if (button) {
    button.addEventListener("click", function () {
        document.body.classList.toggle("darkmode");

        if (document.body.classList.contains("darkmode")) {
            localStorage.setItem("darkmode", "aktiv");
        } else {
            localStorage.setItem("darkmode", "inaktiv");
        }

        textAktualisieren();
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