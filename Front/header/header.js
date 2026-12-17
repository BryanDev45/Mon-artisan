document.addEventListener("DOMContentLoaded", function () {
    fetch("../header/header.html")
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const container = document.getElementById("header-container");
            if (!container) {
                throw new Error("Conteneur #header-container introuvable.");
            }
            container.innerHTML = data;
        })
        .catch(error => console.error("Erreur de chargement du header :", error));
});