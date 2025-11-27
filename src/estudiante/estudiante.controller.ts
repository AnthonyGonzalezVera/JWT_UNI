import { Controller, Get, Post, Body, Patch, Param, Delete,HttpCode,HttpStatus,ParseIntPipe, Query} from '@nestjs/common';
import { EstudianteService } from './estudiante.service';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';

@Controller('estudiante')
export class EstudianteController {
  constructor(private readonly estudianteService: EstudianteService) {}

  @Post(':id_carrera')
  @HttpCode(HttpStatus.CREATED)
  create(
    @Param('id_carrera', ParseIntPipe) id_carrera: number,
    @Body() createEstudianteDto: CreateEstudianteDto
  ) {
    return this.estudianteService.create(createEstudianteDto, id_carrera);
  }

  @Get()
  findAll(
    @Query ('page') page?:1,
    @Query ('limit') limit?:10,
  ) {
    return this.estudianteService.findAll(page? +page:1, limit? +limit:10);
  }

 @Get(':id')
findOne(@Param('id', ParseIntPipe) id: number) {
  return this.estudianteService.findOne(id);
}

  @Patch(':id/:id_carrera')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Param('id_carrera', ParseIntPipe) id_carrera: number,
    @Body() updateEstudianteDto: UpdateEstudianteDto
  ) {
    return this.estudianteService.update(id, updateEstudianteDto, id_carrera);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.estudianteService.remove(+id);
  }
}
