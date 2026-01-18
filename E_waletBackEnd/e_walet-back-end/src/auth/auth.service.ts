import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class AuthService {

  private filePath = path.join(process.cwd(), 'src', 'bd', 'data.json');

  async login(user: { email: string; password: string }) {
    const { email, password } = user;

     const fileContent = await fs.readFile(this.filePath, 'utf-8');
    const data = JSON.parse(fileContent);

     const foundUser = data.users.find(u => u.email === email);

     if (!foundUser) {
      return {
        success: false,
        message: 'Utilisateur non trouvé'
      };
    }

     if (foundUser.password !== password) {
      return {
        success: false,
        message: 'Mot de passe incorrect'
      };
    }

     return {
      success: true,
      message: 'Login successful',
      user: {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
        account: foundUser.account,
        transactions:foundUser.transactions,
        cartes:foundUser.cartes
      }
    };
  }
}
