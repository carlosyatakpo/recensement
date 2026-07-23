const donnees = JSON.parse(localStorage.getItem("rgph"));

document.getElementById("confirmation").innerHTML = `

<h2>Merci pour votre participation.</h2>

<p><strong>Numéro Personnel d'Identification :</strong></p>

<h1 style="color:#009245;">
${donnees.npi}
</h1>

<hr>

<p><strong>Nom :</strong> ${donnees.nom}</p>

<p><strong>Prénom :</strong> ${donnees.prenom}</p>

<p><strong>Téléphone :</strong> ${donnees.telephone}</p>

<p><strong>Arrondissement :</strong> ${donnees.arrondissement}</p>

<p><strong>Quartier :</strong> ${donnees.quartier}</p>

<p><strong>Profession :</strong> ${donnees.profession}</p>

<p><strong>Nombre d'habitants :</strong> ${donnees.habitants}</p>

`;

emailjs.send(

    "service_4p7qy8l",

    "template_oo381e3",

    {

        npi: donnees.npi,

        nom: donnees.nom,

        prenom: donnees.prenom,

        telephone: donnees.telephone,

        arrondissement: donnees.arrondissement,

        quartier: donnees.quartier,

        profession: donnees.profession,

        habitants: donnees.habitants

    }

)

    .then(() => {

        console.log("Email envoyé");

    })

    .catch((error) => {

        console.log(error);

    });