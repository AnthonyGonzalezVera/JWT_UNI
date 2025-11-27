import { Injectable,ConflictException,NotFoundException } from '@nestjs/common';
import { CreateCarreraDto } from './dto/create-carrera.dto';
import { UpdateCarreraDto } from './dto/update-carrera.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class CarreraService {
constructor(private readonly prisma: PrismaService) {}

//
  async create(createCarreraDto: CreateCarreraDto) {
    try {
      const carrera = await this.prisma.carrera.create({
        data: {
          nombre: createCarreraDto.nombre,
        },
      });

      console.log('Carrera creada correctamente');
      return carrera;
    } catch (e) {
      console.error('Error al crear la carrera:', e);
      throw new ConflictException('Error al crear la carrera');
    }
  }

  //
  async findAll(page: number = 1, limit: number = 10) {
    try {
      const skip = (page - 1) * limit;

      const [carreras, total] = await Promise.all([
        this.prisma.carrera.findMany({
          skip,
          take: limit,
          select: {
            id_carrera: true,
            nombre: true,
          },
        }),
        this.prisma.carrera.count(),
      ]);

      console.log('Carreras encontradas');
      return {
        data: carreras,
        meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        }
      };
    } catch (e) {
      console.error('Error al obtener carreras:', e);
      throw new Error('Error al obtener carreras');
    }
  }

  //
  async findOne(id: number) {
    try {
      const carrera = await this.prisma.carrera.findUnique({
        where: { id_carrera: id },
        include: {
          estudiantes: true,
          materias: true,
        },
      });

      if (!carrera) {
        console.log(' Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }

      console.log(' Carrera encontrada');
      return carrera;
    } catch (e) {
      console.error('Error al buscar carrera:', e);
      throw e;
    }
  }

  //
  async update(id: number, updateCarreraDto: UpdateCarreraDto) {
   try {
      const existingCarrera = await this.prisma.carrera.findUnique({
        where: { id_carrera: id },
      });

      if (!existingCarrera) {
        console.log(' Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }

      const carreraActualizada = await this.prisma.carrera.update({
        where: { id_carrera: id },
        data: updateCarreraDto,
      });

      console.log('Carrera actualizada correctamente');
      return carreraActualizada;
    } catch (e) {
      console.error(' Error al actualizar la carrera:', e);
      throw e;
    }
  }
  //

  async remove(id: number) {
   try {
      const existingCarrera = await this.prisma.carrera.findUnique({
        where: { id_carrera: id },
      });

      if (!existingCarrera) {
        console.log(' Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }

      console.log('Carrera encontrada, puede borrarse');

      await this.prisma.carrera.delete({
        where: { id_carrera: id },
      });

      console.log(' Carrera eliminada correctamente');
      return { message: 'Carrera eliminada correctamente' };
    } catch (e) {
      console.error(' Error al eliminar la carrera:', e);
      throw e;
    }
  }
}