export type EstadoBloqueado = "Y" | "N";

export interface User {
  id: number;
  usuario: string;
  clave: string;
  apellido: string;
  nombre: string;
  bloqueado: EstadoBloqueado;
}

export interface CreateUserDTO {
  usuario: string;
  clave: string;
  apellido: string;
  nombre: string;
  bloqueado: EstadoBloqueado;
}

export interface UpdateUserDTO {
  usuario?: string;
  clave?: string;
  apellido?: string;
  nombre?: string;
  bloqueado?: EstadoBloqueado;
}

export interface BloqueoDTO {
  bloqueado: "Y" | "N";
}
