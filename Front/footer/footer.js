document.addEventListener("DOMContentLoaded", function () {
    fetch("../footer/footer.html")
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erreur HTTP ${response.status}`);
            }
            return response.text();
        })
        .then(data => {
            const container = document.getElementById("footer-container");
            if (!container) {
                throw new Error("Conteneur #footer-container introuvable.");
            }
            container.innerHTML = data;
        })
        .catch(error => console.error("Erreur de chargement du footer :", error));
});