
let user = JSON.parse(localStorage.getItem("currentUser"));
console.log(user);
 user.transactions = user.transactions || [];
user.cartes = user.cartes || [];
user.account = user.account || { balance: 0 };

 function sauvegarderUser() {
  localStorage.setItem("currentUser", JSON.stringify(user));
}

 const welcomeMessage = document.getElementById("welcome_message");
const solde = document.getElementById("balance");
const transactionsTable = document.getElementById("transactions");
const filter = document.getElementById("type");

 welcomeMessage.textContent = "Bonjour " + user.name;
solde.textContent = user.account.balance + " DH";

 function afficherTransactions(liste) {
  transactionsTable.innerHTML = "";

  if (!liste || liste.length === 0) {
    transactionsTable.innerHTML =
      "<tr><td colspan='4'>Aucune transaction</td></tr>";
    return;
  }

  liste.forEach(op => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${op.date || "-"}</td>
      <td>${op.description || "Transaction"}</td>
      <td>${op.type}</td>
      <td>${op.montant ?? op.amount ?? 0} DH</td>
    `;
    transactionsTable.appendChild(tr);
  });
}

 afficherTransactions(user.transactions);

 filter.addEventListener("change", () => {
  const valeur = filter.value.toLowerCase();

  if (valeur === "toutes") {
    afficherTransactions(user.transactions);
  } else if (valeur === "retrait") {
    afficherTransactions(user.transactions.filter(op => op.type === "retrait"));
  } else if (valeur === "dépôt") {
    afficherTransactions(user.transactions.filter(op => op.type === "dépôt"));
  }
});

 
