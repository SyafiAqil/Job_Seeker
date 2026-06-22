import { PartialType } from '@nestjs/mapped-types';
import { CreateSocietyDto } from './create-society.dto';

import { IsNotEmpty } from 'class-validator/types/decorator/common/IsNotEmpty';
import { IsNumber } from 'class-validator/types/decorator/typechecker/IsNumber';
import { gender } from '.prisma/client/wasm';
import { IsDate, IsEmail, IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateSocietyDto extends PartialType(CreateSocietyDto) {
    @IsOptional()
    @IsString()
    name?: string;

    @IsOptional()
    @IsString()
    address?: string

    @IsOptional()
    @IsString()
    phone?: string;

   @IsOptional()
    @IsDate()
    date_of_birth?: Date;

    @IsOptional()
    @IsEnum(gender)
    gender?: gender

    @IsOptional()
    @IsString()
    password?: string

   @IsOptional()
    @IsEmail()
    email?: string
}
