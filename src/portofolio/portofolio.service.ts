import { Injectable } from '@nestjs/common';
import { CreatePortofolioDto } from './dto/create-portofolio.dto';
import { UpdatePortofolioDto } from './dto/update-portofolio.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { queryCompanyDto } from 'src/company/dto/query-company.dto';
import { queryPortofolioDTO } from './dto/query-portofolio.dto';
import { contains } from 'class-validator';
import { url } from 'inspector';

@Injectable()
export class PortofolioService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService
  ) { }
  async create(createPortofolioDto: CreatePortofolioDto, file: Express.Multer.File, society_id: number) {
    try {
      const { skill, description } = createPortofolioDto
      const findSociety = await this.prisma.society.findFirst({
        where: {
          user_id: society_id
        }
      })
      if (!findSociety) {
        return {
          success: false,
          message: `society doesn't exist`
        }
      }
      let filename = ``
      if (file) {
        // if upload file has exist then will be upload
        //to cloudinary storage
        const uploadedFile = await this.cloudinary.uploadfile(file, `portofolio-file`)
        filename = uploadedFile.secure_url
      }

      const newPortofolio = await this.prisma.portofolio.create({
        data: {
          skill,
          description,
          file: filename,
          society_id: findSociety.id
        }
      })

      return {
        success: true,
        message: `portofolio has been successfully`,
        data: newPortofolio
      }

    } catch (error) {
      return {
        success: false,
        message: `someting went wrong ${error.message}`,
        data: null
      }
    }
  }

  async findAllMyPortofolio(society_id: number, queryPortofolioDTO: queryPortofolioDTO) {
    try {
      const { page, search, quantity } = queryPortofolioDTO
      const take: number | undefined = quantity ? Number(quantity) : undefined
      const skip: number | undefined = page && quantity ? (Number(page) - 1) * Number(quantity) : undefined

      const findSociety = await this.prisma.society.findFirst({
        where: {
          user_id: society_id
        }
      })

      if (!findSociety) {
        return {
          success: false,
          message: `society not found`
        }
      }

      const portofolios = await this.prisma.portofolio.findMany({
        where: {
          society_id: findSociety.id,
          OR: [
            {
              skill: { contains: search || "" },
              description: { contains: search || "" },
            }

          ]
        },
        skip,
        take
      })
      return {
        success: true,
        message: "portofolio has been loaded",
        data: portofolios
      }

    } catch (error) {
      return {
        success: false,
        message: `someting went wrong ${error.message}`,
        data: null
      }

    }
  }

  async findOne(id: number) {
    try {
      const findPortofolio = await this.prisma.portofolio.findFirst({
        where: {

        }
      })
      if (!findPortofolio) {
        return {
          success: false,
          message: `portofolio not found`
        }
      }

      return {
        success: true,
        message: `portofolio has found`,
        data: findPortofolio
      }

    } catch (error) {
      return {
        success: false,
        message: `someting went wrong ${error.message}`,
        data: null
      }

    }
  }

  async update(id: number, updatePortofolioDto: UpdatePortofolioDto, file: Express.Multer.File) {
    try {
      const { skill, description } = updatePortofolioDto
      const findPortofolio = await this.prisma.portofolio.findFirst({
        where: {
          id
        }
      })

      if (!findPortofolio) {
        return {
          success: false,
          message: `portofolio is not found`,
        }
      }

      let filename = findPortofolio.file

      if (file) {
        //when user upload file,then system will be remove old file and upload an updated file

        //removing old file
        await this.cloudinary.removeFile(findPortofolio.file)

        // Upload Updated File
        const uploadedFile = await this.cloudinary.uploadfile(file,`portofolio-file`)
        filename = uploadedFile.secure_url
      }

      const updatePortofolio = await this.prisma.portofolio.update({
        where: {
          id
        },
        data: {
          skill: skill?? findPortofolio.skill,
          description: description ?? findPortofolio.description,
          file: filename
        }
      })
        return {
          success: true,
          message: "portofolio has been updated",
          data: updatePortofolio
        }  
    } catch (error) {
      return {
        success: false,
        message: `someting went wrong ${error.message}`,
        data: null
      }
    }
  }

  remove(id: number) {
    return `This action removes a #${id} portofolio`;
  }
}
