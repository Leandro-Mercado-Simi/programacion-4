import { BloqueoDTO, UpdateUserDTO, User } from "../types/user.types";
import prisma from "../prisma/client";
import { mapToUser } from "../mappers/user.mapper";

export const getAllUsers = async (): Promise<User[]> => {
  const users = await prisma.utn_user.findMany();

  if (!users) return [];

  return users.map(mapToUser);
};

export const getUserById = async (id: number): Promise<User | null> => {
  const user = await prisma.utn_user.findUnique({
    where: { id },
  });

  if (!user) return null;

  return mapToUser(user);
};

export const createUser = async (data: User): Promise<User> => {
  const user = await prisma.utn_user.create({
    data: {
      ...data,
      bloqueado: String(data.bloqueado),
    },
  });

  return mapToUser(user);
};

export const updateUser = async (id: number, data: Partial<UpdateUserDTO>): Promise<User> => {
  const updatedUser = await prisma.utn_user.update({
    where: { id },
    data: {
      ...data,
      bloqueado: String(data.bloqueado),
    },
  });

  return mapToUser(updatedUser);
};

export const deleteUser = async (id: number): Promise<User> => {
  const deletedUser = await prisma.utn_user.delete({
    where: { id },
  });

  return mapToUser(deletedUser);
};

export const updateLock = async (id: number, bloqueado: "Y" | "N"): Promise<User> => {
  const user = await prisma.utn_user.update({
    where: { id },
    data: {
      bloqueado: String(bloqueado),
    },
  });

  return mapToUser(user);
};
