// =============================
// Génération d'un Numéro Personnel
// d'Identification (NPI)
// =============================

function genererNPI() {

    const annee = new Date().getFullYear();

    let compteur = localStorage.getItem("rgph_compteur");

    if (!compteur) {
        compteur = 1;
    } else {
        compteur = parseInt(compteur) + 1;
    }

    localStorage.setItem("rgph_compteur", compteur);

    const numero = compteur.toString().padStart(6, "0");

    return `CTN-${annee}-${numero}`;
}