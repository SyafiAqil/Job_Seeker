import { Module } from '@nestjs/common';
import { CompanyService } from './company.service';
import { CompanyController } from './company.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { BcryptService } from 'src/bcrypt/bcrypt.service';

@Module({
  controllers: [CompanyController],
  providers: [CompanyService, BcryptService],
  imports: [PrismaModule]
})
export class CompanyModule {}
