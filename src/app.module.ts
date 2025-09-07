// app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    // Carga variables de entorno desde el archivo .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Configuración de TypeORM usando variables del .env
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DB_HOST'),
        port: parseInt(config.get<string>('DB_PORT') ?? '3306', 10),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_NAME'),
        autoLoadEntities: true,
        synchronize: true, // solo en desarrollo
      }),
    }),
    UsersModule,
    AuthModule,
    PassportModule,
    JwtModule.register({
      global: true,
      secret: 'smartTaskSecret',
      signOptions: {expiresIn: '1h'}
    })
  ],
  controllers: [UsersController], // Aquí van los controladores
  providers: [], // Aquí irían servicios o inyectables
})
export class AppModule {}
