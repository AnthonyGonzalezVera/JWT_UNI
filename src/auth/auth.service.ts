import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLoginDto } from 'src/login/dto/create-login.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(dto: CreateLoginDto) {
    const user = await this.prisma.login.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }
    const passwordMatch = await bcrypt.compare(dto.password, user.password);

    if (!passwordMatch) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }
    const token = await this.generateToken(user);

    return {
      message: 'Login exitoso',
      token,
      user: {
        id_login: user.id_login,
        email: user.email,
        rol: user.rol,
      },
    };
  }

  /** Generar token JWT */
  private async generateToken(user: any) {
    const payload = {
      sub: user.id_login,
      email: user.email,
      rol: user.rol,
    };

    return this.jwtService.signAsync(payload);
  }

  async validateUser(userId: number) {
    const user = await this.prisma.login.findUnique({
      where: { id_login: userId },
      select: {
        id_login: true,
        email: true,
        rol: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Usuario no válido');
    }

    return user;
  }
}