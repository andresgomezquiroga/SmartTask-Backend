import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('SMARTTASK') // Agrupa en Swagger
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('create')
  @ApiOperation({ summary: 'Crear un usuario', description: 'Crea un nuevo usuario en el sistema.' })
  create(@Body() createUser: CreateUserDto){
    this.usersService.registro(createUser)
  }
  @Get()
  list(){
    return "este es de listar"
  }
}
