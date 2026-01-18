 const loginInput = document.getElementById("mail");
const passwordInput = document.getElementById("password");
const connecter = document.getElementById("submitbtn");
const msg = document.getElementById("result");
let user={};
connecter.addEventListener("click", handleSubmit);

async function handleSubmit(event) {
event.preventDefault();
   const email = loginInput.value;
  const password = passwordInput.value;
   try {
    const response = await fetch("http://localhost:3000/login/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name,email, password }),  
    });
     const data = await response.json();
     //let user=data.user;
     if (data.success === true) {
      console.log(data.user);
      if (!user.transactions) user.transactions = [];
if (!user.cartes) user.cartes = [];
if (!user.account) user.account = { balance: 0 };
        localStorage.setItem("currentUser", JSON.stringify(data.user));
      msg.textContent = "Connexion réussie !";
      msg.style.color = "green";
     //localStorage.setItem("currentUser",JSON.stringify(data.users));
       window.location.href = "../View/dashboard.html";
            //console.log("user",user);
 

    } else {
      msg.textContent = "Login ou mot de passe incorrect";
      msg.style.color = "red";
    }
  } catch (error) {
    console.log(error);
  }
}

     /*
    if (user) {
        msg.textContent = "Connexion réussie !";
        msg.style.color = "green";

        sessionStorage.setItem("currentUser",JSON.stringify(user));
        setTimeout(() => {
            window.location.href = "../View/dashboard.html";
        }, 1000);
    } else {
         msg.textContent = "Login ou mot de passe incorrect";
        msg.style.color = "red";
    }*/






const visuel=document.getElementById("display");
visuel.addEventListener("click",()=>
{
    if(passwordInput.type==='password')
    {passwordInput.type='text';
        return;
    }
    if(passwordInput.type==='text'){
    {passwordInput.type='password';
        return;}
}
}
);
