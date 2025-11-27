import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EspecialidadModule } from './especialidad/especialidad.module';
import { DocenteModule } from './docente/docente.module';
import { CarreraModule } from './carrera/carrera.module';
import { CicloModule } from './ciclo/ciclo.module';
import { MateriasModule } from './materias/materias.module';
import { EstudianteModule } from './estudiante/estudiante.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { LoginModule } from './login/login.module';

@Module({
  imports: [EspecialidadModule, DocenteModule, CarreraModule, CicloModule, MateriasModule, EstudianteModule, MateriasModule,PrismaModule, AuthModule, LoginModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
