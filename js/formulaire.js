const arrondissement = document.getElementById("arrondissement");

const quartier = document.getElementById("quartier");
const steps = document.querySelectorAll(".form-step");

const nextBtns = document.querySelectorAll(".next");

const prevBtns = document.querySelectorAll(".prev");

const progress = document.querySelector(".progress-bar");

let currentStep = 0;

/*------------------------
AFFICHER ETAPE
-------------------------*/

function showStep(index) {

    steps.forEach(step => {

        step.classList.remove("active");

    });

    steps[index].classList.add("active");

    progress.style.width = ((index + 1) / steps.length) * 100 + "%";

}

/*------------------------
SUIVANT
-------------------------*/

nextBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        if (currentStep < steps.length - 1) {

            currentStep++;

            showStep(currentStep);

        }

    });

});

/*------------------------
PRECEDENT
-------------------------*/

prevBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        if (currentStep > 0) {

            currentStep--;

            showStep(currentStep);

        }

    });

});

showStep(currentStep);
arrondissement.addEventListener("change", () => {

    quartier.innerHTML = "";

    const option = document.createElement("option");

    option.textContent = "Choisir";

    quartier.appendChild(option);

    quartiersCotonou[arrondissement.value].forEach(q => {

        const op = document.createElement("option");

        op.value = q;

        op.textContent = q;

        quartier.appendChild(op);

    });

});

const formulaire = document.getElementById("recensementForm");

formulaire.addEventListener("submit", (e) => {

    e.preventDefault();

    const donnees = {

        nom: nom.value,

        prenom: prenom.value,

        telephone: telephone.value,

        arrondissement: arrondissement.value,

        quartier: quartier.value,

        profession: profession.value,

        habitants: habitants.value

    };

    localStorage.setItem("rgph", JSON.stringify(donnees));

    window.location = "recapitulatif.html";

});