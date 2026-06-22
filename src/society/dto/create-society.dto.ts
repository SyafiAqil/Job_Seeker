import { gender } from "@prisma/client";
import { IsDate, IsEmail, IsEnum, IsNotEmpty, IsNumber, IsString } from "class-validator";
export class CreateSocietyDto {

    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    address: string

    @IsNotEmpty()
    @IsString()
    phone: string;

    @IsNotEmpty()
    @IsDate()
    date_of_birth: Date;

    @IsNotEmpty()
    @IsEnum(gender)
    gender: gender;

    @IsNotEmpty()
    @IsString()
    password: string

    @IsNotEmpty()
    @IsEmail()
    email:string
}
