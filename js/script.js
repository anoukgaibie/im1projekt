const button = document.getElementById("darkmode");

button.addEventListener("click", function () {
    document.body.classList.toggle("darkmode");

    if (document.body.classList.contains("darkmode")) {
        button.querySelector("img").src = "image/startseite/toggle_pink.svg";
    } else {
        button.querySelector("img").src = "image/startseite/toggle_blau.svg";
    }
});

<!-- KONTAKTFORMULAR -->
const formular = document.querySelector(".kontaktformular");

if (formular) {
    formular.addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Merci für dini Nochricht! ★");

        formular.reset();
    });
}