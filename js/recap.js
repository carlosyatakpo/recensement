document.getElementById("valider").addEventListener("click", () => {

    const bouton = document.getElementById("valider");

    bouton.disabled = true;

    bouton.textContent = "Envoi en cours...";

    const donnees = JSON.parse(localStorage.getItem("rgph"));

    donnees.npi = genererNPI();

    localStorage.setItem("rgph", JSON.stringify(donnees));

    window.location = "confirmation.html";

});