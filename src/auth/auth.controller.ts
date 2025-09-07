import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { LoginDTO } from './dto/Login.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  @Post('registro')
  async register(@Body() createUser: CreateUserDto){
    return this.authService.registro(createUser)
  }

  @Post('login')
  async login(@Body() loginDTO: LoginDTO){
    return this.authService.login(loginDTO.email, loginDTO.password)
  }
}
