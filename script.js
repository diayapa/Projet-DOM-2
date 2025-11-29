document.addEventListener("DOMContentLoaded", function () {

    // Sélection des éléments
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // Fonction pour générer une couleur aléatoire
    function getRandomColor() {
        // Génère un code hexadécimal entre #000000 et #FFFFFF
        let color = "#";
        const hexChars = "0123456789ABCDEF";

        for (let i = 0; i < 6; i++) {
            color += hexChars[Math.floor(Math.random() * 16)];
        }

        return color;
    }

    // Ajout du clic sur le bouton
    changeColorBtn.addEventListener("click", function () {
        colorBox.style.backgroundColor = getRandomColor();
    });
});
