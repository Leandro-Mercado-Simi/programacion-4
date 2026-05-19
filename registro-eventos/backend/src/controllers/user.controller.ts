import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service";

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.findAllUsers();

    return res.status(200).send({
      response: "OK",
      error: false,
      message: users.length > 0 ? "Lista de usuarios" : "No hay usuarios registrados",
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const id_user = Number(id);

    if (isNaN(id_user)) {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "ID ingresado no válido",
      });
    }

    const user = await userService.findUserById(id_user);

    return res.status(200).send({
      response: "OK",
      error: false,
      message: "Usuario encontrado",
      data: user,
    });
  } catch (error: any) {
    if (error.message === "Usuario no encontrado") {
      return res.status(404).send({
        response: "ERROR",
        error: true,
        message: "Usuario no encontrado",
      });
    }
    next(error);
  }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { edad, ...rest } = req.body;
    const newUser = await userService.createNewUser({ ...rest, edad: Number(edad) });

    return res.status(201).send({
      response: "OK",
      error: false,
      message: "Usuario creado con éxito",
      data: newUser,
    });
  } catch (error: any) {
    if (error.message === "Faltan campos obligatorios") {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: error.message,
      });
    }
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const numberId = Number(id);

    if (isNaN(numberId)) {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "ID ingresado no válido",
      });
    }

    const updatedUser = await userService.updateUser(numberId, req.body);

    return res.status(200).send({
      response: "OK",
      error: false,
      message: "Usuario actualizado con éxito",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const id_user = Number(id);

    const deletedUser = await userService.deleteUser(id_user);

    if (deletedUser) {
      return res.status(200).send({
        response: "OK",
        error: false,
        message: "Usuario eliminado con éxito",
      });
    }
  } catch (error) {
    next(error);
  }
};
