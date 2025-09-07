import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt';
import { DataSource } from 'typeorm';
import { CreateUserDto } from 'src/users/dto/create-user.dto';


@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
    private dataSource: DataSource
  ) { }

  async login(email: string, password: string) {
    const user = await this.userService.findByEmail(email)
    if (!user) {
      throw new UnauthorizedException("Usuario no encontrado")
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      console.log("si es contraseña", isPasswordValid)
      throw new UnauthorizedException('Contraseña incorrecta')
    }
    const payload = { sub: user.id, email: user.email }
    const token = this.jwtService.sign(payload)
    return {
      message: 'Login Exitoso',
      access_token: token
    }
  }

  async registro(createUserDto: CreateUserDto) {
    try {
      const params = [
        createUserDto.name,
        createUserDto.last_name,
        createUserDto.email,
        await bcrypt.hash(createUserDto.password, 10)
      ]


      const query = "CALL sp_registro_user(?, ?, ?, ?)"
      const result = await this.dataSource.query(query, params);
      const message = result[0]?.[0]?.message
      if (message === 'email already exists') {
        throw new ConflictException("El correo ya existe")
      }
      return { message: "Usuario registrado correctamente" }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}
