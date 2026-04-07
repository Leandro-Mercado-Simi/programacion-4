-- CreateTable
CREATE TABLE `usuarios_utn` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `usuario` VARCHAR(20) NOT NULL,
    `clave` VARCHAR(100) NOT NULL,
    `apellido` VARCHAR(50) NOT NULL,
    `nombre` VARCHAR(50) NOT NULL,
    `bloqueado` CHAR(1) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
