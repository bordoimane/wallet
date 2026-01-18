import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { UserService } from './user/user.service';

@Controller('E_wallet')
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly userService: UserService,  
  ) {}

  @Get('hello')
  getHello(): string {
    return this.appService.getHello();
  }

   @Post('signup')
  async signup(@Body() user: any) {
    const newUser = await this.userService.signup(user);

    return {
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        account: newUser.account,
        transactions: newUser.transactions,
        cartes: newUser.cartes,
      },
    };
  }

  @Post('transferer')
  async transfer(@Body() body: any) {
    try {
      const { numCompteExpediteur, numCompteDestinataire, montant } = body;

       const updatedUser = await this.userService.transferer(
        numCompteExpediteur,
        numCompteDestinataire,
        montant
      );

      return { success: true, user: updatedUser };
    } catch (error) {
       return { success: false, message: error.message };
    }
  }
@Post("payer")
async payer(@Body() body:any)
{
  try{
  const{typeCate,montant,numCompte}=body;
    const updatedUser = await this.userService.payer(montant,typeCate,numCompte);
     console.log("payer",updatedUser);
          return {user:updatedUser ,success:true};
   
  }
  catch(error)
  {
       return { success: false, message: error.message };

  }
}


 @Post('recharger')
async recharger(@Body() body: any) {
  const { montant, typeCarte, numCompte } = body;

  if (!montant || !typeCarte || !numCompte) {
    return { success: false, message: "Veuillez fournir montant, typeCarte et numCompte" };
  }

  try {
    const result = await this.userService.recharger(montant, typeCarte, numCompte);
    console.log("result",result);
    return result;  
  } catch (error) {
    return { success: false, message: error.message || "Erreur serveur" };
  }
}
}