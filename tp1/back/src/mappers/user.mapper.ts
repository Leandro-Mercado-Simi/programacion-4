import { utn_user } from "@prisma/client";
import { User, EstadoBloqueado, UpdateUserDTO } from '../types/user.types';

export const mapToUser = (data: utn_user): User => {
  const bloqueado = data.bloqueado?.toUpperCase();

  if (bloqueado !== "Y" && bloqueado !== "N") {
    throw new Error("Valor inválido para bloqueado");
  }

  return {
    ...data,
    bloqueado: bloqueado as EstadoBloqueado,
  };
};


/* export const normalizeUtnUser = (data: UpdateUserDTO): utn_user => {
  const bloqueado = data.bloqueado?.toUpperCase();

  if (bloqueado !== "S" || bloqueado !== "N") {
    throw
  }

} */