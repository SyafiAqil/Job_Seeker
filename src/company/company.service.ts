import { Injectable } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { queryCompanyDto } from './dto/query-company.dto';
import { count } from 'console';

@Injectable()
export class CompanyService {
  constructor(
    private prisma: PrismaService,
    private readonly bcrypt: BcryptService) { }

  async create(createCompanyDto: CreateCompanyDto) {
    try {
      const { name, email, address, phone, description, password }
        = createCompanyDto;
      const CheckExistingEmail = await this.prisma.users.findUnique({
        where: { email }
      })
      if (CheckExistingEmail) {
        return {
          success: false,
          message: "email already exists"
        }
      }

      const createUser = await this.prisma.users.create(
        {
          data: {
            name,
            email,
            password: await this.bcrypt.hashPassword(password),
            role: "HRD"
          }

        }
      )

      const createCompany = await this.prisma.company.create({
        data: {
          name,
          address,
          phone,
          description,
          user_id: createUser.id
        }
      })
      return {
        success: true,
        message: "user created successfully",
        data: createCompany
      }

    } catch (error) {
      return {
        success: false,
        message: `something wrong: ${error}`,
        data: null
      }
    }
  }

  async findAll(queryCompanyDto: queryCompanyDto) {
    try {
      const { page, quantity, search } = queryCompanyDto
      const take: number | undefined = quantity ? Number(quantity) : undefined
      const skip: number | undefined = page && quantity ? (Number(page) - 1) * Number(quantity) : undefined

      const counts = this.prisma.company.count({
        where: {
          OR: [
            { name: { contains: search && "" } },
            { address: { contains: search && "" } },
            { phone: { contains: search && "" } },
            { description: { contains: search && "" } },
          ]
        }
      })
      const companies = await this.prisma.company.findMany({
        skip,
        take,
        where: {
          OR: [
            { name: { contains: search || "" } },
            { address: { contains: search || "" } },
            { phone: { contains: search || "" } },
            { description: { contains: search || "" } },
          ]
        },
        orderBy: { name: `asc` },
        include: { user: true }
      })
      return {
        success: true,
        message: "company has been loaded succesfully",
        data: companies,
        meta: { count, page, quantity }
      }
    } catch (error) {

    }
  }

  async findOne(id: number) {
    try {
      const findCompany = await this.prisma.company.findFirst({
        where: { user_id: id },
        include: { user: true }
      })
      if (!findCompany) {
        return {
          succes: false,
          message: "company not found",
          data: null
        }
      }
      return {
        success: true,
        message: "company has been loaded succesfully",
        data: findCompany
      }
    } catch (error) {

    }
  }

  async update(id: number, updateCompanyDto: UpdateCompanyDto) {
    try {
      const { name, email, address, phone, description, password } = updateCompanyDto
      const findCompany = await this.prisma.company.findFirst({
        where: { user_id: id }
      })
      if (!findCompany) {
        return {
          success: false,
          message: "company not found",
          data: null
        }
      }

      const findUser = await this.prisma.users.findFirst({
        where: { id: findCompany.user_id }
      })
      if (!findUser) {
        return {
          success: false,
          message: "user not exist",
          data: null
        }
      }
      const updateUser = await this.prisma.users.update({
        where: { id: findUser.id },
        data: {
          name: name ?? findUser.name,
          email: email ?? findUser.email,
          password: password ? await this.bcrypt.hashPassword(password) : findUser.password,
          role: "HRD"
        }
      })
      const updateCompany = await this.prisma.company.update({
        where: { id },
        data: {
          name: name ?? findCompany.name,
          address: address ?? findCompany.address,
          phone: phone ?? findCompany.phone,
          description: description ?? findCompany.description
        }
      })
      return {
        success: true,
        message: "company updated successfully",
        data: updateCompany
      }
    } catch (error) {
      return {
        success: false,
        message: `something wrong: ${error}`,
        data: null
      }
    }
  }

  remove(id: number) {
    return `This action removes a #${id} company`;
  }
}
