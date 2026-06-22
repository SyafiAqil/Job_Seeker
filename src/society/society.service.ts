import { Injectable } from '@nestjs/common';
import { CreateSocietyDto } from './dto/create-society.dto';
import { UpdateSocietyDto } from './dto/update-society.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import passport from 'passport';
import { querySocietyDTO } from './dto/query-society.dto';
import { find } from 'rxjs';

@Injectable()
export class SocietyService {
  constructor(
    private prisma: PrismaService,
    private readonly bcrypt: BcryptService
  ) { }

  async create(createSocietyDto: CreateSocietyDto) {
    try {
      const { name, address, phone, date_of_birth, gender, password, email } = createSocietyDto
      const CheckExistingPhone = await this.prisma.society.findUnique({
        where: { phone },
      })

      if (CheckExistingPhone) {
        return {
          success: false,
          message: "phone already exist"
        }
      }
      const createuser = await this.prisma.users.create({
        data: {
          name,
          email,
          password: await this.bcrypt.hashPassword(password)


        }
      })
      const createSociety = await this.prisma.society.create({
        data: {
          name,
          address,
          phone,
          date_of_birth: new Date(date_of_birth),
          user_id: createuser.id,
          gender
        }
      })
      return {
        success: true,
        message: "society succesfully created",
        data: createSociety
      }
    } catch (error) {
      return {
        success: false,
        message: `something went wrong: ${error}`,
        data: null
      }
    };
  }

  async findAll(querySocietyDTO: querySocietyDTO) {
    try {
      const { page, search, quantity } = querySocietyDTO
      const take: number | undefined = quantity ? Number(quantity) : undefined
      const skip: number | undefined = page && quantity ? (Number(page)) * Number(quantity) : undefined

      const count = this.prisma.society.count({
        where: {
          OR: [
            { name: { contains: search && "" } },
            { address: { contains: search && "" } },
            { phone: { contains: search && "" } },
          ]
        }
      })

      const societies = await this.prisma.society.findMany({
        skip, take, where: {
          OR: [
            { name: { contains: search && "" } },
            { address: { contains: search && "" } },
            { phone: { contains: search && "" } },
          ]
        },
        orderBy: { name: `asc` },
        include: { society: true }
      })
      return {
        success: true,
        message: "society has been loaded succesfully",
        data: societies,
        meta: { count, page, quantity }
      }
    } catch (error) {
      return{
        success: false,
        message: `something went wrong: ${error}`,
        data: null,
      }
    }
  }

  async findOne(id: number) {
   try {
    const findSociety = await this.prisma.society.findUnique({
      where : {user_id: id},
      include : {society: true}
    })

    if(!findSociety){
      return{
        success: false,
        message: `society not found`,
        data: null,
      }
    }

    return {
      success: true,
        message: `society has been found`,
        data: findSociety,
    }

   } catch (error) {
    return{
      success: false,
        message: `something went wrong: ${error}`,
        data: null,
    }
   }
 
  }

  async update(id: number, updateSocietyDto: UpdateSocietyDto) {
   try {
    const {name,address,phone,date_of_birth,gender} = updateSocietyDto
    const findSociety = await this.prisma.society.findFirst({
      where : {user_id : id}
    })

    if(!findSociety){
      return{
        success: false,
        message: `society not found`,
        data: null,
      }
    }

const findUser = await this.prisma.society.findFirst({
  where:{
    user_id: findSociety.user_id
  }
})

  if(!findUser){
    return{
      success: false,
      message: "user not found"
    }
  }

  const updateUser = await this.prisma.society.update({
    where: {id: findSociety.id},
    data : {
      name: name || findUser.name,
      address: address || findSociety.address,
      phone: phone || findSociety.phone,
      date_of_birth: date_of_birth ? new Date (date_of_birth) : findUser.date_of_birth
    }
  })

  const updateSociety = await this.prisma.society.update({
    where: {id: findSociety.id},
    data : {
      name: name || findUser.name,
      address: address || findSociety.address,
      phone: phone || findSociety.phone,
      date_of_birth: date_of_birth ? new Date (date_of_birth) : findUser.date_of_birth
    }
  })

  return{
    success: true,
    message: "society updated successfully",
    data:updateSociety
  }

   } catch (error) {
        return{
      success: false,
        message: `something went wrong: ${error}`,
        data: null,
    }
   }
  }

  remove(id: number) {
    return `This action removes a #${id} society`;
  }
}
