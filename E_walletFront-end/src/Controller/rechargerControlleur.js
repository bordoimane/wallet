/*import { recharger } from "../ServiceMetier/RechargerService.js";
let user = JSON.parse(sessionStorage.getItem("currentUser"));

const confirmer = document.getElementById("confirmer-recharge");
const SoldeInput = document.getElementById("montant-recharge");
const carteID = document.getElementById("choix");
const cartes_container = document.getElementById("cartes-container");

 function afficherInfoCarte(index) {
    // Trouver la carte correspondant au type choisi
   // const carte = user.cartes.find(c => c.type === typeCarte);
    //if (carte) {
       //const indexCarte = user.cartes.findIndex(c => c.type ===  typeCarte);
        document.getElementById("type").textContent = "Type : " + user.cartes[index].type;
        document.getElementById("numero").textContent = "Numéro : " + user.cartes[index].numero;
        document.getElementById("solde").textContent = "Solde : " + user.cartes[index].sold;
}

 carteID.addEventListener("change", function() {
     const selectedCarteId = carteID.value;  
    if (selectedCarteId === "visa" || selectedCarteId === "mastercard") {
         let index = selectedCarteId === "visa" ? 0 : 1;
         console.log("inndex:" + index);
         cartes_container.style.display = "block";
        afficherInfoCarte(index);
          sauvegarder();
    } else {
        cartes_container.style.display = "none"; 

    }
});

 function sauvegarder() {
    sessionStorage.setItem("currentUser", JSON.stringify(user));
}
//
// Recharge
confirmer.addEventListener("click", hadldRecharger);
async function hadldRecharger() {
    try {
        const montant = Number(SoldeInput.value.trim());
        if (montant <= 0 || SoldeInput.value.trim() === "") {
            alert("Montant invalide");
            return;
        }
        await recharger(user, montant);
    } catch (error) {
        alert(error);
    } finally {
        //window.location.href = "dashboard.html";
    }
}
*/

 
let user = JSON.parse(localStorage.getItem("currentUser"));

const confirmer = document.getElementById("confirmer-recharge");
const SoldeInput = document.getElementById("montant-recharge");
const carteID = document.getElementById("choix");
const cartes_container = document.getElementById("cartes-container");

 function afficherInfoCarte(index) {
    document.getElementById("type").textContent = "Type : " + user.cartes[index].type;
    document.getElementById("numero").textContent = "Numéro : " + user.cartes[index].numero;
    document.getElementById("solde").textContent = "Solde : " + user.cartes[index].solde;  
}

 carteID.addEventListener("change", function () {
    const selectedCarteId = carteID.value.toLowerCase();
    let index = -1;

    if (selectedCarteId === "visa") index = 0;
    else if (selectedCarteId === "mastercard") index = 1;

    if (index !== -1) {
        cartes_container.style.display = "block";
        afficherInfoCarte(index);
        sauvegarder();
    } else {
        cartes_container.style.display = "none";
    }
});

 function sauvegarder() {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

 confirmer.addEventListener("click", hadldRecharger);

 async function hadldRecharger() {
    try {
        const montant = Number(SoldeInput.value.trim());
        const selectedCarteType = carteID.value.toLowerCase();

        if (isNaN(montant) || montant <= 0) {
            alert("Montant invalide");
            return;
        }

        if (!selectedCarteType) {
            alert("Veuillez sélectionner une carte");
            return;
        }

         const response = await fetch("http://localhost:3000/E_wallet/recharger", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                montant: montant,
                typeCarte: selectedCarteType,
                numCompte: user.account.numCompte
            })
        });

        const result = await response.json();

        if (!result.success) {
            alert("Erreur : " + result.message);
            return;
        }

         user = result.user;
        localStorage.setItem("currentUser", JSON.stringify(user));

        const index = user.cartes.findIndex(c => c.type.toLowerCase() === selectedCarteType);
        if (index !== -1) afficherInfoCarte(index);

        alert("Rechargement effectué !");

    } catch (error) {
        alert("Erreur : " + error.message || error);
    } finally {
        window.location.href = "dashboard.html";
    }
}
