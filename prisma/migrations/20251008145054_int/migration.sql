/*
  Warnings:

  - The `telefono` column on the `Docente` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Docente" DROP COLUMN "telefono",
ADD COLUMN     "telefono" INTEGER;
