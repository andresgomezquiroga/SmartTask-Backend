import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(private readonly dataSource: DataSource) { }

  async registro(createUserDto: CreateUserDto) {
    try {
      const params = [
        createUserDto.name,
        createUserDto.last_name,
        createUserDto.email,
        await bcrypt.hash(createUserDto.password, 10)
      ]


      const query = "CALL sp_registro_user(?, ?, ?, ?)"
      await this.dataSource.query(query, params);
      return { message: "Usuario iniciado sesion correctamente" }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findByEmail(email: string) {
    const query = "SELECT email, password FROM tb_user WHERE email = ?"
    const result = await this.dataSource.query(query, [email])
    console.log("Resultado de la busqueda del email", result[0])
    return result[0] || null
  }


}
