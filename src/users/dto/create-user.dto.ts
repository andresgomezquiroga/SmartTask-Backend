import { IsEmail, IsOptional, IsString, MinLength } from "class-validator"

export class CreateUserDto {
    @IsString()
    name: string
    @IsString()
    last_name: string
    @IsEmail()
    email: string
    @IsString()
    @MinLength(3)
    password: string
}
