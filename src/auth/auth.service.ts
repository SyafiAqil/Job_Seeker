import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { AuthDto } from './dto/auth-dto';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly jwt: JwtService
  ) {
  }
  async login(AuthDto: AuthDto) {
    try {
      const { email, password } = AuthDto;
      const findExistingEmail = await this.prisma.users.findUnique({
        where: { email }
      })
      if (!findExistingEmail) {
        return {
          success: false,
          message: "email not found"
        }
      }
      const isMatchPassword = await this.bcrypt.comparePassword(password, findExistingEmail.password)
      if (!isMatchPassword) {
        return {
          success: false,
          message: "wrong password"
        }
      }

      const token = this.jwt.sign({
        id: findExistingEmail.id,
        email: findExistingEmail.email,
        role: findExistingEmail.role
      }
      )
      return {
        success: true,
        message: "login successful",
        data: {token, role: findExistingEmail.role}
      }
    } catch (error) {
      return {
        success: false,
        message: `something wrong: ${error}`,
        data: null
      }

    }
  }
}
