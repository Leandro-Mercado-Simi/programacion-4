export type Role = "Admin" | "Consulta";

export interface AuthUser {
  id: number;
  username: string;
  role: Role;
}

export interface LoginResponse {
  token: string;
  user: {
    id: number;
    username: string;
    role: Role;
  };
}

export interface LoginCredentials {
  username: string;
  password: string;
}
