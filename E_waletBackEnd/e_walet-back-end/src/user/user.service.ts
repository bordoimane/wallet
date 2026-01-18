import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
 
@Injectable()
export class UserService {
    filePath = path.join(process.cwd(), 'src', 'bd', 'data.json');

   async signup(user: any) {
    let data: any = { users: [] };

    try {
      const bd = await fs.readFile(this.filePath, 'utf-8');
      data = JSON.parse(bd);
      if (!data.users) data.users = [];
     } catch (err) {
      console.log("Fichier non trouvé ou JSON invalide. Création d'un nouveau fichier...");
      data.users = [];
    }

    const emailExists = data.users.some(u => u.email === user.email);
    if (emailExists) {
      throw new Error('Cet email existe déjà !');
    }

    const lastId = data.users.length > 0 ? data.users[data.users.length - 1].id : 0;
    const newUser = this.createNewUser(user, lastId + 1);
     data.users.push(newUser);

    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));

    console.log("Nouvel utilisateur ajouté :", newUser);
    return newUser;
  }

     createNewUser(user: any, id: number) {
    return {
      id: id,
      name: user.name,
      email: user.email,
      password: user.password,
      account: {
        numCompte: `${id}${Date.now()}`,
        balance: 0,
      },
      transactions: [],
       cartes: []
          };
  }
 
  async  Users() {
    try {
      const bd = await fs.readFile(this.filePath, 'utf-8');
      const data = JSON.parse(bd);
      return data.users || [];
    } catch (err) {
      console.log("Fichier non trouvé ou JSON invalide, création d'une liste vide");
      return [];
    }
  }

     async saveUsers(users: any[]) {
    await fs.writeFile(this.filePath, JSON.stringify({ users }, null, 2));
  }

   async transferer(
    numCompteExpediteur: string,
    numCompteDestinataire: string,
    montant: number)
      {
    if (!numCompteExpediteur || !numCompteDestinataire || !montant || montant <= 0) {
      throw new Error("Données invalides pour le transfert");
    }

    const users = await this.Users();

     const expIndex = users.findIndex(u => u.account.numCompte === numCompteExpediteur);
    if (expIndex === -1) throw new Error("Expéditeur non trouvé");

     const destIndex = users.findIndex(u => u.account.numCompte === numCompteDestinataire);
    if (destIndex === -1) throw new Error("Destinataire non trouvé");

    if (numCompteExpediteur === numCompteDestinataire) {
      throw new Error("Impossible de transférer vers le même compte");
    }

    const exp = users[expIndex];
    const dest = users[destIndex];

     if (exp.account.balance < montant) {
      throw new Error("Solde insuffisant");
    }

    const today = new Date().toLocaleDateString('fr-FR');

     exp.account.balance -= montant;
    exp.transactions.unshift({
      date: today,
      description: `Transfert vers ${dest.name}`,
      type: 'retrait',
      montant
    });

     dest.account.balance += montant;
    dest.transactions.unshift({
      date: today,
      description: `Transfert reçu de ${exp.name}`,
      type: 'dépôt',
      montant
    });

     await this.saveUsers(users);

     return exp;
  }




 async payer(montant, typeCarte, numCompte) {
  try {
    const bd = await fs.readFile(this.filePath, "utf-8");
  const data = JSON.parse(bd);
    console.log("ss",data);
  numCompte = numCompte.toString();
  let user = data.users.find(u => u.account.numCompte === numCompte);
  if (!user) throw new Error("Utilisateur introuvable");

  //const user = data.users[indexUser];

  const carte = user.cartes.find(c => c.type.toLowerCase() === typeCarte.toLowerCase());
  if (!carte) throw new Error("Carte introuvable");

  if (montant <= 0) throw new Error("Montant invalide");
  if (montant > carte.solde) throw new Error("Solde de la carte insuffisant");

   carte.solde -= Number(montant);

 
   const today = new Date().toLocaleDateString("fr-FR");
  if (!user.transactions) user.transactions = [];
  user.transactions.unshift({
    date: today,
    description: `payer depuis carte ${carte.type}`,
    type: "retrait",
    montant
  });

   await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
       localStorage.setItem("currentUser", JSON.stringify(user));

  return { success: true, user };
  }

 catch(error)
 {
     console.log(error);
 }

 }








async recharger(montant: number, typeCarte: string, numCompte: string) {
  const bd = await fs.readFile(this.filePath, "utf-8");
  const data = JSON.parse(bd);
    console.log("ss",data);
  numCompte = numCompte.toString();
  const indexUser = data.users.findIndex(u => u.account.numCompte === numCompte);
  if (indexUser === -1) throw new Error("Utilisateur introuvable");

  const user = data.users[indexUser];

  const carte = user.cartes.find(c => c.type.toLowerCase() === typeCarte.toLowerCase());
  if (!carte) throw new Error("Carte introuvable");

  if (montant <= 0) throw new Error("Montant invalide");
  if (montant > carte.solde) throw new Error("Solde de la carte insuffisant");

   carte.solde -= Number(montant);

   user.account.balance += Number(montant);

   const today = new Date().toLocaleDateString("fr-FR");
  if (!user.transactions) user.transactions = [];
  user.transactions.unshift({
    date: today,
    description: `Recharge depuis carte ${carte.type}`,
    type: "dépôt",
    montant
  });

   await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
       localStorage.setItem("currentUser", JSON.stringify(user));

  return { success: true, user };
}
}
