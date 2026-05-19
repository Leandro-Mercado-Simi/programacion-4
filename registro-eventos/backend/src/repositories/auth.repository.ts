import prisma from "../prisma/client";
import { UsuarioDB } from "@prisma/client";

export const findByUsername = async (username: string): Promise<UsuarioDB | null> => {
  return await prisma.usuarioDB.findUnique({
    where: { username },
  });
};
