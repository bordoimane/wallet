import { Body, Controller,Post } from '@nestjs/common';
import{AuthService} from './auth.service';

@Controller('login')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

@Post("auth")
Loginup(@Body() user:any)
{
    console.log("user:",user);
    return this.authService.login(user);
}
}
