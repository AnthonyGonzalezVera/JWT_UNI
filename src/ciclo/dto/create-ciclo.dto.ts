


import { IsString } from "class-validator";

export class CreateCicloDto {
    @IsString()
    nombre: string;
}