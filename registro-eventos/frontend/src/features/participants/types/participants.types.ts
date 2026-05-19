export type SelectOption = {
  value: Pais | Modalidad | Nivel | string;
  label: string;
};

export type Pais = "Argentina" | "Chile" | "Uruguay" | "México" | "España";

export type Modalidad = "Presencial" | "Remoto" | "Híbrido";

export type Tecnologias = [string?, string?, string?];

export type Nivel = "Avanzado" | "Intermedio" | "Principiante";

export interface User {
  id: number;
  nombre: string;
  email: string;
  edad: number;
  pais: Pais;
  modalidad: Modalidad;
  tecnologias: Tecnologias;
  nivel: Nivel;
  aceptaTerminos: boolean;
}

export interface CreateUser {
  nombre: string;
  email: string;
  edad: number;
  pais: Pais;
  modalidad: Modalidad;
  tecnologias: Tecnologias;
  nivel: Nivel;
  aceptaTerminos: boolean;
}

export type UpdateUserData = Partial<CreateUser>;

export type UpdateUserPayload = {
  id: number;
  data: UpdateUserData;
};
