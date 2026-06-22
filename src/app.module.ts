import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CompanyModule } from './company/company.module';
import { BcryptModule } from './bcrypt/bcrypt.module';
import { AuthModule } from './auth/auth.module';
import { SocietyModule } from './society/society.module';
import { CloudinaryService } from './cloudinary/cloudinary.service';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { PortofolioModule } from './portofolio/portofolio.module';

@Module({
  imports: [PrismaModule, CompanyModule, BcryptModule, AuthModule, SocietyModule, CloudinaryModule, PortofolioModule],
  controllers: [AppController],
  providers: [AppService, CloudinaryService],
})
export class AppModule {}
