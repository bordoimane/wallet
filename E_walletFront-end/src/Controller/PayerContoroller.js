let user = JSON.parse(localStorage.getItem("currentUser"));
console.log("user", user);

const montantInput = document.getElementById("amount");
const confirmerPayer = document.getElementById("payer");
const carteSelect = document.getElementById("choix");
const cartesContainer = document.getElementById("cartes-container");

cartesContainer.style.display = "none";

confirmerPayer.addEventListener("click", handlePayer);

async function handlePayer() {
  if (!user) {
    alert("Utilisateur non connecté");
    return;
  }

  const typeCarte = carteSelect.value;
  if (!typeCarte) {
    alert("Veuillez sélectionner une carte.");
    return;
  }

  const carteChoisie = (user.cartes || []).find(
    c => c.type === typeCarte
  );

  if (!carteChoisie) {
    alert("Carte introuvable.");
    return;
  }

  const montant = Number(montantInput.value);
  if (isNaN(montant) || montant <= 0) {
    alert("Montant invalide");
    return;
  }

  if (montant > carteChoisie.solde) {
    alert("Montant supérieur au solde");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/E_wallet/payer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        typeCate: typeCarte,          // ✅ NOM CORRECT
        montant: montant,
        numCompte: user.account.numCompte
      })
    });

    const text = await response.text();
 
    const data =JSON.parse(text);

    if (!data.success) {
      alert(data.message || "Paiement échoué");
      return;
    }

    console.log("data", data.user);

    localStorage.setItem("currentUser", JSON.stringify(data.user));

    alert("Paiement effectué avec succès !");
 
  } catch (error) {
    console.error("Erreur paiement :", error);
    alert("Erreur serveur");
  }
  finally{
window.location.href = "../View/dashboard.html";
  }
}
