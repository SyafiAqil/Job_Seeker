import { IsNotEmpty, IsString } from "class-validator"

export class CreatePortofolioDto {

    @IsString()
    @IsNotEmpty()
    skill: string

    @IsString()
    @IsNotEmpty()
    description: string
}
