import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  controllers: [UsersController],
  providers: [UsersService], // 👈 aquí se registra el servicio
  exports: [UsersService],   // 👈 se exporta si otro módulo lo va a usar
})
export class UsersModule {}
