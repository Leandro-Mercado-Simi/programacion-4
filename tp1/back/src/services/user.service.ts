import * as userRepo from "../repositories/user.repository";
import { UpdateUserDTO, User } from "../types/user.types";
import bcrypt from "bcrypt";

export const findAllUsers = async (): Promise<User[]> => {
  return await userRepo.getAllUsers();
};

export const findUserById = async (id: number): Promise<User | null> => {
  const user = await userRepo.getUserById(id);

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  return user;
};

export const createNewUser = async (data: User): Promise<User> => {
  if (!data.usuario || !data.clave) {
    throw new Error("Faltan campos requeridos");
  }

  const hashedPassword = await bcrypt.hash(data.clave, 10);

  return await userRepo.createUser({
    ...data,
    clave: hashedPassword,
  });
};

export const updateUser = async (id: number, data: Partial<UpdateUserDTO>): Promise<User> => {
  // console.log(typeof id, "ID: ", id);
  return await userRepo.updateUser(id, data);
};

export const deleteUser = async (id: number): Promise<User> => {
  return await userRepo.deleteUser(id);
};

export const updateUserLock = async (id: number, status: "Y" | "N"): Promise<User> => {
  const user = await userRepo.getUserById(id);

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  if (user.bloqueado === status) {
    throw new Error(
      status === "Y" ? "El usuario ya está bloqueado" : "El usuario ya está desbloqueado",
    );
  }

  if (status !== "Y" && status !== "N") {
    throw new Error("Estado inválido");
  }

  return await userRepo.updateLock(id, status);
};
