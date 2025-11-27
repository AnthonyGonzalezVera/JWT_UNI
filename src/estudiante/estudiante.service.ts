import { Injectable,NotFoundException } from '@nestjs/common';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';


@Injectable()
export class EstudianteService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createEstudianteDto: CreateEstudianteDto, id_carrera: number) {
    try {
      // Verificar que existe la carrera
      const carrera = await this.prisma.carrera.findUnique({
        where: { id_carrera },
      });
      if (!carrera) {
        console.log('Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }
      const estudiante = await this.prisma.estudiante.create({
        data: {
          nombre: createEstudianteDto.nombre,
          apellido: createEstudianteDto.apellido,
          matricula: createEstudianteDto.matricula,
          id_carrera,
        },
        include: {
          carrera: true,
        },
      });
      console.log('Estudiante creado correctamente');
      return estudiante;
    } catch (e) {
      console.error('Error al crear el estudiante:', e);
      throw e;
    }
  }

  async findAll(page: number = 1, limit: number = 10) {
    try {
      const skip = (page - 1) * limit;
      
      const [estudiantes, total] = await Promise.all([
        this.prisma.estudiante.findMany({
          skip,
          take: limit,
          select: {
            id_estudiante: true,
            nombre: true,
            apellido: true,
            matricula: true,
            id_carrera: true,
          },
        }),
        this.prisma.estudiante.count(),
      ]);

      console.log('Estudiantes encontrados');
      return {
        data: estudiantes,
        meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      };
      
    } catch (e) {
      console.error('Error al obtener estudiantes:', e);
      throw new Error('Error al obtener estudiantes');
    }
  }


  async findOne(id: number) {
     try {
      const estudiante = await this.prisma.estudiante.findUnique({
        where: { id_estudiante: id },
        include: {
          carrera: true,
        },
      });

      if (!estudiante) {
        console.log('Estudiante no encontrado');
        throw new NotFoundException('Estudiante no encontrado');
      }

      console.log('Estudiante encontrado');
      return estudiante;
    } catch (e) {
      console.error('Error al buscar estudiante:', e);
      throw e;
    }
  }
  async update(id: number, updateEstudianteDto: UpdateEstudianteDto, id_carrera: number) {
    try {
      const existingEstudiante = await this.prisma.estudiante.findUnique({
        where: { id_estudiante: id },
      });
      if (!existingEstudiante) {
        console.log('Estudiante no encontrado');
        throw new NotFoundException('Estudiante no encontrado');
      }
      // Verificar que existe la carrera
      const carrera = await this.prisma.carrera.findUnique({
        where: { id_carrera },
      });
      if (!carrera) {
        console.log('Carrera no encontrada');
        throw new NotFoundException('Carrera no encontrada');
      }
      const estudianteActualizado = await this.prisma.estudiante.update({
        where: { id_estudiante: id },
        data: {
          ...updateEstudianteDto,
          id_carrera,
        },
        include: {
          carrera: true,
        },
      });
      console.log('Estudiante actualizado correctamente');
      return estudianteActualizado;
    } catch (e) {
      console.error('Error al actualizar el estudiante:', e);
      throw e;
    }
  }


  async remove(id: number) {
    try {
      const existingEstudiante = await this.prisma.estudiante.findUnique({
        where: { id_estudiante: id },
      });

      if (!existingEstudiante) {
        console.log('Estudiante no encontrado');
        throw new NotFoundException('Estudiante no encontrado');
      }

      console.log('Estudiante encontrado, puede borrarse');

      await this.prisma.estudiante.delete({
        where: { id_estudiante: id },
      });

      console.log('Estudiante eliminado correctamente');
      return { message: 'Estudiante eliminado correctamente' };
    } catch (e) {
      console.error('Error al eliminar el estudiante:', e);
      throw e;
    }
  }
}