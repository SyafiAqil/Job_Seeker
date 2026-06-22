import { PartialType } from '@nestjs/mapped-types';
import { CreatePortofolioDto } from './create-portofolio.dto';
import { IsNotEmpty, IsString } from 'class-validator';

export class UpdatePortofolioDto extends PartialType(CreatePortofolioDto) {
        @IsString()
        @IsNotEmpty()
        skill?: string
    
        @IsString()
        @IsNotEmpty()
        description?: string
}
