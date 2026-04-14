/*
  Warnings:

  - The values [Mexico,Espana] on the enum `User_pais` will be removed. If these variants are still used in the database, this will fail.
  - The values [Hibrido] on the enum `User_modalidad` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterTable
ALTER TABLE `User` MODIFY `pais` ENUM('Argentina', 'Chile', 'Uruguay', 'México', 'España') NOT NULL,
    MODIFY `modalidad` ENUM('Presencial', 'Remoto', 'Híbrido') NOT NULL;
