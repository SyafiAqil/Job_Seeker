import { Controller, Get, Post, Body, Patch, Param, Delete, Query, Request, Put, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { SocietyService } from './society.service';
import { CreateSocietyDto } from './dto/create-society.dto';
import { UpdateSocietyDto } from './dto/update-society.dto';
import { querySocietyDTO } from './dto/query-society.dto';
import { request } from 'http';
import { audit } from 'rxjs';
import { AuthGuard } from '@nestjs/passport';

@Controller('society')
export class SocietyController {
  constructor(private readonly societyService: SocietyService) {}

  @Post()
  @UsePipes(new ValidationPipe)
  create(@Body() createSocietyDto: CreateSocietyDto) {
    return this.societyService.create(createSocietyDto);
  }

  @Get()
  findAll(@Query() querySocietyDTO:querySocietyDTO,@Request() request) {
    const id = request.user.id
    return this.societyService.findAll( querySocietyDTO);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.societyService.findOne(+id);
  }

  @Put(':me')
  @UseGuards(AuthGuard(`jwt`))
  update(@Request() request, @Body() updateSocietyDto: UpdateSocietyDto ) {
    const id = request.user.id
    return this.societyService.update(+id, updateSocietyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.societyService.remove(+id);
  }
}
