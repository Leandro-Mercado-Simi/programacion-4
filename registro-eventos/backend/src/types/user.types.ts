// types/user.types.ts

import { Pais, Modalidad, Nivel } from "@prisma/client";

export type { Pais, Modalidad, Nivel };

export interface UserDTO {
  id: number;
  nombre: string;
  email: string;
  edad: number;
  pais: Pais;
  modalidad: Modalidad;
  tecnologias: string[];
  nivel: Nivel;
  aceptaTerminos: boolean;
}

export interface CreateUserDTO {
  nombre: string;
  email: string;
  edad: number;
  pais: Pais;
  modalidad: Modalidad;
  tecnologias: string[];
  nivel: Nivel;
  aceptaTerminos: boolean;
}

export interface UpdateUserDTO {
  nombre?: string;
  email?: string;
  edad?: number;
  pais?: Pais;
  modalidad?: Modalidad;
  tecnologias?: string[];
  nivel?: Nivel;
  aceptaTerminos?: boolean;
}
