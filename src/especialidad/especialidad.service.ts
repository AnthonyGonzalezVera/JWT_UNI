import { Injectable, InternalServerErrorException,ConflictException,NotFoundException } from '@nestjs/common';
import { CreateEspecialidadDto } from './dto/create-especialidad.dto';
import { UpdateEspecialidadDto } from './dto/update-especialidad.dto';
import { PrismaService } from 'src/prisma/prisma.service';


@Injectable()
export class EspecialidadService {
  constructor(private readonly prisma: PrismaService) {}

/* async indica que esta función es asíncrona (va a usar await dentro).
Es necesario porque se va a conectar a la base de datos, y eso toma tiempo.*/

  async create(createEspecialidadDto: CreateEspecialidadDto) {
    try {
      const especialidad = await this.prisma.especialidad.create({
        data: {

          nombre: createEspecialidadDto.nombre,
        },
      });

      console.log('Especialidad creada correctamente');
      return especialidad;

    } catch (e) {
      console.log('Error al crear la especialidad:', e);
      throw new ConflictException('Error al crear la especialidad');

    }
  }

  //
   async findAll(page: number = 1, limit: number = 10) {
  try {
    const skip = (page - 1) * limit;

    const [especialidades, total] = await Promise.all([
      this.prisma.especialidad.findMany({
        skip,       
        take: limit, 
        select: { 
          id_especialidad: true,
          nombre: true 
        },
      }),
      this.prisma.especialidad.count(), 
    ]);

    console.log('Especialidades encontradas');
    return {
      data: especialidades,
      meta:{
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      },
    };

  } catch (e) {
    console.error('Error al obtener especialidades:', e);
    throw new InternalServerErrorException('Error al obtener especialidades');
  }
}


//
  async findOne(id: number) {
    try {
      const especialidad = await this.prisma.especialidad.findUnique({
        where: { id_especialidad: id },
      });

      if (!especialidad) {
        console.log('Especialidad no encontrada');
        throw new NotFoundException('Especialidad no encontrada');
      }

      console.log('Especialidad encontrada');
      return especialidad;
    } catch (e) {
      console.error('Error al buscar especialidad:', e);
      throw e;
    }
  }

  //
  async update(id: number, updateEspecialidadDto: UpdateEspecialidadDto) {
    try {
      const existingSpeciality = await this.prisma.especialidad.findUnique({
        where: { id_especialidad: id },
      });

      if (!existingSpeciality) {
        console.log('Especialidad no encontrada');
        throw new NotFoundException('Especialidad no encontrada');
      }

      const especialidadActualizada = await this.prisma.especialidad.update({
        where: { id_especialidad: id },
        data: updateEspecialidadDto,
      });

      console.log('Especialidad actualizada correctamente');
      return especialidadActualizada;
    } catch (e) {
      console.error('Error al actualizar la especialidad:', e);
      throw e;
    }
  }

//
  async remove(id: number) {
   try {
      const existingSpeciality = await this.prisma.especialidad.findUnique({
        where: { id_especialidad: id },
      });

      if (!existingSpeciality) {
        console.log('Especialidad no encontrada');
        throw new NotFoundException('Especialidad no encontrada');
      }

      console.log('Especialidad encontrada, puede borrarse');

      await this.prisma.especialidad.delete({
        where: { id_especialidad: id },
      });

      console.log('Especialidad eliminada correctamente');
      return { message: 'Especialidad eliminada correctamente' };
    } catch (e) {
      console.error('Error al eliminar la especialidad:', e);
      throw e;
    }
  }
}
