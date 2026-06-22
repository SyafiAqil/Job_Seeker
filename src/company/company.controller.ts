import { Controller, Get, Post, Body, Patch, Param, Delete, UsePipes, ValidationPipe, Query, Put, UseGuards, Request, Req } from '@nestjs/common';
import { CompanyService } from './company.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { queryCompanyDto } from './dto/query-company.dto';
import { AuthGuard } from '@nestjs/passport';
import { request } from 'http';
import { RoleGuard, Roles } from 'src/helper/roles-guard';

@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post()
  @UsePipes(new ValidationPipe)
  create(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companyService.create(createCompanyDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  findAll(@Query() queryCompanyDto: queryCompanyDto) {
    return this.companyService.findAll(queryCompanyDto);
  }

   @Get(':me')
  @UseGuards(AuthGuard('jwt'))
  findMe(@Request() request){
    const id = request.user.id; // get id value that store inside token
    return this.companyService.findOne(+id);
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  findOne(@Param('id') id: string) {
    return this.companyService.findOne(+id);
  }

  @Put(':me')
  @UseGuards(AuthGuard('jwt'))
  updateMe(@Request() request, @Body() updateCompanyDto: UpdateCompanyDto) {
    const id = request.user.id;
    return this.companyService.update(+id, updateCompanyDto);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'),RoleGuard)
  @Roles(`HRD`)
  update(@Param('id') id: string, @Body() updateCompanyDto: UpdateCompanyDto) {
    return this.companyService.update(+id, updateCompanyDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.companyService.remove(+id);
  }
}
