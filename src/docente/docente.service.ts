import { Injectable,NotFoundException } from '@nestjs/common';
import { CreateDocenteDto } from './dto/create-docente.dto';
import { UpdateDocenteDto } from './dto/update-docente.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class DocenteService { 
constructor(private readonly prisma: PrismaService) {}
//

  async create(createDocenteDto: CreateDocenteDto, id_especialidad: number) {
    try {
      const especialidad = await this.prisma.especialidad.findUnique({
        where: { id_especialidad },
      });
      if (!especialidad) {
        console.log('Especialidad no encontrada');
        throw new NotFoundException('Especialidad no encontrada');
      }
      const docente = await this.prisma.docente.create({
        data: {
          nombre: createDocenteDto.nombre,
          apellido: createDocenteDto.apellido,
          telefono: createDocenteDto.telefono,
          id_especialidad,
        },
        include: {
          especialidad: true,
        },
      });
      console.log('Docente creado correctamente');
      return docente;
    } catch (e) {
      console.error('Error al crear el docente:', e);
      throw e;
    }
  }

  //

async findAll(page: number = 1, limit: number = 10) {
  try {
    const skip = (page - 1) * limit;

    const [docentes, total] = await Promise.all([
      this.prisma.docente.findMany({
        skip,
        take: limit,
        select: {
          id_docente: true,
          nombre: true,
          apellido: true,
          telefono: true,
          id_especialidad: true,
        },
      }),
      this.prisma.docente.count(),
    ]);

    console.log('Docentes encontrados');

    return {
      data: docentes,
      meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      },
    };
  } catch (e) {
    console.error('Error al obtener docentes:', e);
    throw new Error('Error al obtener docentes');
  }
}


  //

  async findOne(id: number) {
    try {
      const docente = await this.prisma.docente.findUnique({
        where: { id_docente: id },
        include: {
          especialidad: true,
          materias: true,
        },
      });

      if (!docente) {
        console.log('Docente no encontrado');
        throw new NotFoundException('Docente no encontrado');
      }

      console.log('Docente encontrado');
      return docente;
    } catch (e) {
      console.error(' Error al buscar docente:', e);
      throw e;
    }
  }
  //

  async update(id: number, updateDocenteDto: UpdateDocenteDto, id_especialidad: number) {
    try {
      const existingDocente = await this.prisma.docente.findUnique({
        where: { id_docente: id },
      });
      if (!existingDocente) {
        console.log('Docente no encontrado');
        throw new NotFoundException('Docente no encontrado');
      }
      // Verificar que existe la especialidad
      const especialidad = await this.prisma.especialidad.findUnique({
        where: { id_especialidad },
      });
      if (!especialidad) {
        console.log('Especialidad no encontrada');
        throw new NotFoundException('Especialidad no encontrada');
      }
      const docenteActualizado = await this.prisma.docente.update({
        where: { id_docente: id },
        data: {
          ...updateDocenteDto,
          id_especialidad,
        },
        include: {
          especialidad: true,
        },
      });
      console.log('Docente actualizado correctamente');
      return docenteActualizado;
    } catch (e) {
      console.error('Error al actualizar el docente:', e);
      throw e;
    }
  }
  //
  
  async remove(id: number) {
    try {
      const existingDocente = await this.prisma.docente.findUnique({
        where: { id_docente: id },
      });

      if (!existingDocente) {
        console.log('Docente no encontrado');
        throw new NotFoundException('Docente no encontrado');
      }

      console.log('Docente encontrado, puede borrarse');

      await this.prisma.docente.delete({
        where: { id_docente: id },
      });

      console.log('Docente eliminado correctamente');
      return { message: 'Docente eliminado correctamente' };
    } catch (e) {
      console.error('Error al eliminar el docente:', e);
      throw e;
    }
  }
}