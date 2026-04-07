import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as userRepo from "../repositories/user.repository";

const SECRET = process.env.SECRET as string;

export const login = async (usuario: string, clave: string) => {
  const users = await userRepo.getAllUsers();

  const user = users.find((user) => user.usuario === usuario);

  if (!user) {
    throw new Error("Usuario no encontrado");
  }

  const isValid = await bcrypt.compare(clave, user.clave);

  if (!isValid) {
    throw new Error("Las credenciales ingresadas no son válidas");
  }

  const token = jwt.sign({ id: user.id, usuario: user.usuario }, SECRET, { expiresIn: "1h" });

  return {
    token,
    user,
  };
};
