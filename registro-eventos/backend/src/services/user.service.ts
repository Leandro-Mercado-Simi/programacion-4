import * as userRepo from "../repositories/user.repository";
import { CreateUserDTO, UpdateUserDTO, UserDTO } from "../types/user.types";

export const findAllUsers = async (): Promise<UserDTO[]> => {
  return await userRepo.findAll();
};

export const findUserById = async (id: number): Promise<UserDTO | null> => {
  const user = await userRepo.findById(id);

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  return user;
};

export const createNewUser = async (data: CreateUserDTO): Promise<UserDTO> => {
  if (!data.aceptaTerminos) {
    throw new Error("Faltan campos obligatorios");
  }

  return await userRepo.createUser(data);
};

export const updateUser = async (id: number, data: Partial<UpdateUserDTO>): Promise<UserDTO> => {
  return await userRepo.updateUser(id, data)
}

export const deleteUser = async (id: number): Promise<UserDTO> => {
  return await userRepo.deletedUser(id);
};
