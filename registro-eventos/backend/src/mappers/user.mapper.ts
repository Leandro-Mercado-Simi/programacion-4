// mappers/user.mapper.ts

import { User as PrismaUser } from "@prisma/client";
import { UserDTO } from "../types/user.types";

export const toUserDTO = (user: PrismaUser): UserDTO => {
  return {
    ...user,
    tecnologias: JSON.parse(user.tecnologias) as string[],
  };
};

export const tecnologiasToDb = (tecnologias: string[]): string => {
  return JSON.stringify(tecnologias);
};
