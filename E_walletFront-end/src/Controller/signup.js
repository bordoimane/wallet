const nom = document.getElementById("nom");
const email = document.getElementById("mail");
const password = document.getElementById("password");
const confirmation_password = document.getElementById("password-confirmation");
const result = document.getElementById("result");
const submitbtn = document.getElementById("submitbtn");

submitbtn.addEventListener("click", handleSubmit);

async function handleSubmit() {
  const name = nom.value.trim();
  const mail = email.value.trim();
  const pass = password.value;
  const confirmation_pass = confirmation_password.value;

   if (!name || !mail || !pass || !confirmation_pass) {
    result.textContent = "Veuillez remplir tous les champs !";
    result.style.color = "red";
    return;
  }

  if (pass !== confirmation_pass) {
    result.textContent = "Les mots de passe ne correspondent pas !";
    result.style.color = "red";
    return;
  }

   const user = {
    name: name,
    email: mail,
    password: pass
  };
/*
const user = {
     id:Date.now(),
      name:name,
      email:email,
      password: password,
      account: {
        numCompte:numCompte,
        balance:balance
      },
      transactions: []
  };

*/ 
  try {
    const response = await fetch("http://localhost:3000/E_wallet/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),  
    });

    const data = await response.json();
  console.log("data",data);
    if (data.success === true) {
      result.textContent = "Utilisateur ajouté avec succès !";
      result.style.color = "green";
      /* nom.value = "";
      email.value = "";
      password.value = "";
      confirmation_password.value = "";*/
      console.log("data",user.data);
      localStorage.setItem("currentUser", JSON.stringify(data.user));
    window.location.href = "../View/dashboard.html";
    } else {
      result.textContent = data.message || "Erreur lors de l'inscription.";
      result.style.color = "red";
    }
  } catch (error) {
    console.error(error);
    result.textContent = "Erreur du serveur, réessayer plus tard.";
    result.style.color = "red";
  }
}
