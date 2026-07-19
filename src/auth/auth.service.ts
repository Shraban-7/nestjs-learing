import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt'
import { use } from 'passport';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private userService:UserService,
        private jwtService:JwtService,
        private prisma:PrismaService
    ){}

    async register(data:RegisterDto){
        const existingUser = await this.prisma.users.findUnique({
            where:{
                email:data.email
            }
        })

        if (existingUser) {
            throw new ConflictException("This user already register")
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = await this.prisma.users.create({
            data:{
                name:data.name,
                email:data.email,
                password:hashedPassword
            }
        })

        const {password,...result} = user

        return result

    }

    async login(data:LoginDto){
        const user = await this.prisma.users.findUnique({
          where: {
            email: data.email,
          },
        });

        if (!user) {
            throw new UnauthorizedException("Invalid credential")
        }

         const passwordMatched = await bcrypt.compare(
           data.password,
           user.password,
         );

         if (!passwordMatched) {
           throw new UnauthorizedException('Invalid credentials');
         }

         const payload = {
           sub: user.id,
           email: user.email,
         };

         return {
            access_token: await this.jwtService.signAsync(payload)
         }
    }
}
