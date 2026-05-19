export interface LoginDTO {
  username: string;
  password: string;
}

export interface AuthResponseDTO {
  token: string;
  user: {
    id: number;
    username: string;
    role: string;
  };
}

export interface JWTPayload {
  id: number;
  username: string;
  role: string;
}
