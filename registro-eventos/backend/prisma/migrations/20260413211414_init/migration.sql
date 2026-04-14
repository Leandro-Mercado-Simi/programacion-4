-- CreateTable
CREATE TABLE `User` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(20) NOT NULL,
    `email` VARCHAR(150) NOT NULL,
    `edad` INTEGER NOT NULL,
    `pais` ENUM('Argentina', 'Chile', 'Uruguay', 'Mexico', 'Espana') NOT NULL,
    `modalidad` ENUM('Presencial', 'Remoto', 'Hibrido') NOT NULL,
    `tecnologias` VARCHAR(191) NOT NULL,
    `nivel` ENUM('Avanzado', 'Intermedio', 'Principiante') NOT NULL,
    `aceptaTerminos` BOOLEAN NOT NULL,

    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
