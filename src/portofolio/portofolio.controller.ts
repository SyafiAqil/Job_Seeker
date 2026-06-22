import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Request, UseGuards, Query, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { PortofolioService } from './portofolio.service';
import { CreatePortofolioDto } from './dto/create-portofolio.dto';
import { UpdatePortofolioDto } from './dto/update-portofolio.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { request } from 'http';
import { AuthGuard } from '@nestjs/passport';
import { queryPortofolioDTO } from './dto/query-portofolio.dto';

@Controller('portofolio')
export class PortofolioController {
  constructor(private readonly portofolioService: PortofolioService) {}

  @Post()
  @UseGuards(AuthGuard(`jwt`))
  @UseInterceptors(FileInterceptor(`file`)) //membaca data request berupa file
  create(@Body() createPortofolioDto: CreatePortofolioDto, @UploadedFile() file: Express.Multer.File, @Request() request) {
    const id = request.user.id
    return this.portofolioService.create(createPortofolioDto,file,+id);
  }

  @Get()
  @UseGuards(AuthGuard(`jwt`))
  findAllMyPortofolio(@Query() queryPortofolioDTO:queryPortofolioDTO,@Request() request) {
    const id = request.user_id
    return this.portofolioService.findAllMyPortofolio(+id,queryPortofolioDTO);
  }

  @Get(':id')
  @UseGuards(AuthGuard(`jwt`))
  findOne(@Param('id') id: string) {
    return this.portofolioService.findOne(+id);
  }

  @Put(':id')
  @UseGuards(AuthGuard(`jwt`))
  @UsePipes(new ValidationPipe)
  @UseInterceptors(FileInterceptor(`file`))
  update(@Param('id') id: string, @Body() updatePortofolioDto: UpdatePortofolioDto,@UploadedFile() file: Express.Multer.File) {
    return this.portofolioService.update(+id, updatePortofolioDto,file);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.portofolioService.remove(+id);
  }
}
