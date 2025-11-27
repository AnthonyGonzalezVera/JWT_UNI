import { Injectable, ConflictException,NotFoundException} from '@nestjs/common';
import { CreateCicloDto } from './dto/create-ciclo.dto';
import { UpdateCicloDto } from './dto/update-ciclo.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CicloService {
constructor(private readonly prisma: PrismaService) {}

  async create(createCicloDto: CreateCicloDto) {
    try {
      const ciclo = await this.prisma.ciclo.create({
        data: {
          nombre: createCicloDto.nombre,
        },
      });

      console.log(' Ciclo creado correctamente');
      return ciclo;
    } catch (e) {
      console.error(' Error al crear el ciclo:', e);
      throw new ConflictException('Error al crear el ciclo');
    }
  }

  async findAll(page: number = 1, limit: number = 10) {
   try {
    const skip = (page - 1) * limit;
    
    const [ciclos, total] = await Promise.all([
      this.prisma.ciclo.findMany({
        skip,
        take: limit,
        select: {
          nombre: true,
          id_ciclo: true,
        },
      }),
      this.prisma.ciclo.count(),
    ]);
     
      console.log(' Ciclos encontrados');
      return {
        data: ciclos,
        meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        },
      };
    } catch (e) {
      console.error(' Error al obtener ciclos:', e);
      throw new Error('Error al obtener ciclos');
    }
  }

  async findOne(id: number) {
   try {
      const ciclo = await this.prisma.ciclo.findUnique({
        where: { id_ciclo: id },
        include: {
          materias: true,
        },
      });

      if (!ciclo) {
        console.log(' Ciclo no encontrado');
        throw new NotFoundException('Ciclo no encontrado');
      }

      console.log(' Ciclo encontrado');
      return ciclo;
    } catch (e) {
      console.error('Error al buscar ciclo:', e);
      throw e;
    }
  }


  async update(id: number, updateCicloDto: UpdateCicloDto) {
    try {
      const existingCiclo = await this.prisma.ciclo.findUnique({
        where: { id_ciclo: id },
      });

      if (!existingCiclo) {
        console.log(' Ciclo no encontrado');
        throw new NotFoundException('Ciclo no encontrado');
      }

      const cicloActualizado = await this.prisma.ciclo.update({
        where: { id_ciclo: id },
        data: updateCicloDto,
      });

      console.log(' Ciclo actualizado correctamente');
      return cicloActualizado;
    } catch (e) {
      console.error(' Error al actualizar el ciclo:', e);
      throw e;
    }
  }

  async remove(id: number) {
    try {
      const existingCiclo = await this.prisma.ciclo.findUnique({
        where: { id_ciclo: id },
      });

      if (!existingCiclo) {
        console.log(' Ciclo no encontrado');
        throw new NotFoundException('Ciclo no encontrado');
      }

      console.log(' Ciclo encontrado, puede borrarse');

      await this.prisma.ciclo.delete({
        where: { id_ciclo: id },
      });

      console.log(' Ciclo eliminado correctamente');
      return { message: 'Ciclo eliminado correctamente' };
    } catch (e) {
      console.error(' Error al eliminar el ciclo:', e);
      throw e;
    }
  }
}
