import { Module } from '@nestjs/common';
import { PortofolioService } from './portofolio.service';
import { PortofolioController } from './portofolio.controller';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';

@Module({
  controllers: [PortofolioController],
  providers: [PortofolioService, CloudinaryService],
})
export class PortofolioModule {}
