import { CreateUserDTO, UserDTO } from "../types/user.types";
import prisma from "../prisma/client";
import { tecnologiasToDb, toUserDTO } from "../mappers/user.mapper";

export const findAll = async (): Promise<UserDTO[]> => {
  const users = await prisma.user.findMany();

  return users.map(toUserDTO);
};

export const findById = async (id: number): Promise<UserDTO | null> => {
  const user = await prisma.user.findUnique({
    where: { id },
  });

  if (!user) return null;

  return toUserDTO(user);
};

export const createUser = async (data: CreateUserDTO): Promise<UserDTO> => {
  const user = await prisma.user.create({
    data: {
      ...data,
      tecnologias: tecnologiasToDb(data.tecnologias),
    },
  });

  return toUserDTO(user);
};

export const deletedUser = async (id: number) => {
  const deletedUser = await prisma.user.delete({
    where: { id },
  });

  return toUserDTO(deletedUser);
};
