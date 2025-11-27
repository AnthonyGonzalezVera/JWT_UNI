import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMateriaDto } from './dto/create-materia.dto';
import { UpdateMateriaDto } from './dto/update-materia.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class MateriasService {
  constructor(private readonly prisma: PrismaService) {}

//

  async create(
    createMateriaDto: CreateMateriaDto,
    id_docente: number,
    id_carrera: number,
    id_ciclo: number
  ) {
    try {
      // Verificar que existe el docente
      const docente = await this.prisma.docente.findUnique({
        where: { id_docente },
      });
      if (!docente) {
        console.log('Docente no encontrado');
        throw new NotFoundException('Docente no encontrado');
      }
      // Verificar que existe la carrera
      const carrera = await this.prisma.carrera.findUnique({
        where: { id_carrera },
      });
      if (!carrera) {
        console.log('Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }
      // Verificar que existe el ciclo
      const ciclo = await this.prisma.ciclo.findUnique({
        where: { id_ciclo },
      });
      if (!ciclo) {
        console.log('Ciclo no encontrado');
        throw new NotFoundException('Ciclo no encontrado');
      }
      const materia = await this.prisma.materia.create({
        data: {
          nombre: createMateriaDto.nombre,
          id_docente,
          id_carrera,
          id_ciclo,
        },
        include: {
          docente: true,
          carrera: true,
          ciclo: true,
        },
      });
      console.log('Materia creada correctamente');
      return materia;
    } catch (e) {
      console.error('Error al crear la materia:', e);
      throw e;
    }
  }

  //

  async findAll(page: number=1, limit: number=10) {
    try {
      const skip = (page - 1) * limit;

      const [Materias, total] = await Promise.all([
      this.prisma.materia.findMany({
        skip,    
        take: limit, 
        select: { 
          id_materia: true,
          nombre: true,
          id_docente: true,
          id_carrera: true,
          id_ciclo: true
        },
      }),
      this.prisma.materia.count(), 
    ]);

    console.log('Materias encontradas');
    return {
      data: Materias,
      meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      },
    };
    } catch (e) {
      console.error('Error al obtener materias:', e);
      throw new Error('Error al obtener materias');
    }
  }

  //

  async findOne(id: number) {
    try {
      const materia = await this.prisma.materia.findUnique({
        where: { id_materia: id },
        include: {
          docente: true,
          carrera: true,
          ciclo: true,
        },
      });

      if (!materia) {
        console.log('Materia no encontrada');
        throw new NotFoundException('Materia no encontrada');
      }

      console.log('Materia encontrada');
      return materia;
    } catch (e) {
      console.error('Error al buscar materia:', e);
      throw e;
    }
  }

//

  async update(
    id: number,
    updateMateriaDto: UpdateMateriaDto,
    id_docente: number,
    id_carrera: number,
    id_ciclo: number
  ) {
    try {
      const existingMateria = await this.prisma.materia.findUnique({
        where: { id_materia: id },
      });
      if (!existingMateria) {
        console.log('Materia no encontrada');
        throw new NotFoundException('Materia no encontrada');
      }
      // Verificar docente
      const docente = await this.prisma.docente.findUnique({
        where: { id_docente },
      });
      if (!docente) {
        console.log('Docente no encontrado');
        throw new NotFoundException('Docente no encontrado');
      }
      // Verificar carrera
      const carrera = await this.prisma.carrera.findUnique({
        where: { id_carrera },
      });
      if (!carrera) {
        console.log('Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }
      // Verificar ciclo
      const ciclo = await this.prisma.ciclo.findUnique({
        where: { id_ciclo },
      });
      if (!ciclo) {
        console.log('Ciclo no encontrado');
        throw new NotFoundException('Ciclo no encontrado');
      }
      const materiaActualizada = await this.prisma.materia.update({
        where: { id_materia: id },
        data: {
          ...updateMateriaDto,
          id_docente,
          id_carrera,
          id_ciclo,
        },
        include: {
          docente: true,
          carrera: true,
          ciclo: true,
        },
      });
      console.log('Materia actualizada correctamente');
      return materiaActualizada;
    } catch (e) {
      console.error('Error al actualizar la materia:', e);
      throw e;
    }
  }

//

  async remove(id: number) {
    try {
      const existingMateria = await this.prisma.materia.findUnique({
        where: { id_materia: id },
      });

      if (!existingMateria) {
        console.log('Materia no encontrada');
        throw new NotFoundException('Materia no encontrada');
      }

      console.log('Materia encontrada, puede borrarse');

      await this.prisma.materia.delete({
        where: { id_materia: id },
      });

      console.log('Materia eliminada correctamente');
      return { message: 'Materia eliminada correctamente' };
    } catch (e) {
      console.error('Error al eliminar la materia:', e);
      throw e;
    }
  }
}

