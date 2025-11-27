import { 
  Injectable, 
  NotFoundException, 
  BadRequestException 
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateLoginDto } from './dto/create-login.dto';
import { UpdateLoginDto } from './dto/update-login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LoginService {
  constructor(private prisma: PrismaService) {}
  
  async create(createLoginDto: CreateLoginDto) {
    const exist = await this.prisma.login.findUnique({
      where: { email: createLoginDto.email },
    });

    if (exist) {
      throw new BadRequestException('El correo ya está registrado');
    }
    const hashedPassword = await bcrypt.hash(createLoginDto.password, 10);

    const newLogin = await this.prisma.login.create({
      data: {
        ...createLoginDto,
        password: hashedPassword,
      },
    });

    const { password, ...userWithoutPassword } = newLogin;

    return {
      message: 'Usuario creado correctamente',
      data: userWithoutPassword,
    };
  }

  /** Obtener todos los usuarios */
  async findAll() {
    const data = await this.prisma.login.findMany({
      select: {
        id_login: true,
        email: true,
        rol: true,
        created_at: true,
        updated_at: true,
      },
    });

    return {
      message: 'Lista de usuarios obtenida correctamente',
      data,
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.login.findUnique({
      where: { id_login: id },
      select: {
        id_login: true,
        email: true,
        rol: true,
        created_at: true,
        updated_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return {
      message: 'Usuario encontrado correctamente',
      data: user,
    };
  }

  async update(id: number, updateLoginDto: UpdateLoginDto) {
    const exist = await this.prisma.login.findUnique({
      where: { id_login: id },
    });

    if (!exist) {
      throw new NotFoundException('Usuario no encontrado');
    }

    const dataToUpdate = { ...updateLoginDto };
    if (updateLoginDto.password) {
      dataToUpdate.password = await bcrypt.hash(updateLoginDto.password, 10);
    }

    const updated = await this.prisma.login.update({
      where: { id_login: id },
      data: dataToUpdate,
      select: {
        id_login: true,
        email: true,
        rol: true,
        updated_at: true,
      },
    });

    return {
      message: 'Usuario actualizado correctamente',
      data: updated,
    };
  }

  async remove(id: number) {
    const exist = await this.prisma.login.findUnique({
      where: { id_login: id },
    });

    if (!exist) {
      throw new NotFoundException('Usuario no encontrado');
    }

    await this.prisma.login.delete({
      where: { id_login: id },
    });

    return {
      message: 'Usuario eliminado correctamente',
    };
  }
}