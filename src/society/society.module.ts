import { Module } from '@nestjs/common';
import { SocietyService } from './society.service';
import { SocietyController } from './society.controller';
import { BcryptService } from 'src/bcrypt/bcrypt.service';

@Module({
  controllers: [SocietyController],
  providers: [SocietyService,BcryptService],
})
export class SocietyModule {}
