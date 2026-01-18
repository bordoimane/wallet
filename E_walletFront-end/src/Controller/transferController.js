 
const numCompteInput = document.getElementById("numCompte");
const amountInput = document.getElementById("amount");
const validerButton = document.getElementById("valider");

let user = JSON.parse(localStorage.getItem("currentUser"));
if (!user) {
  alert("Utilisateur non connecté");
  window.location.href = "../View/login.html";
}

validerButton.addEventListener("click", async () => {
  const numCompte = numCompteInput.value.trim();
  const amount = Number(amountInput.value.trim());

  if (!numCompte || !amount) {
    alert("Veuillez saisir le numéro du compte et le montant");
    return;
  }

  if (numCompte === user.account.numCompte) {
    alert("Impossible de transférer vers votre propre compte");
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    alert("Montant invalide");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/E_wallet/transferer", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        numCompteExpediteur: user.account.numCompte,
        numCompteDestinataire: numCompte,
        montant: amount
      })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem("currentUser", JSON.stringify(data.user));
      alert("Transfert effectué avec succès !");
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error(err);
    alert("Erreur serveur");
  }
  finally{
          window.location.href = "../View/dashboard.html";

  }
});
