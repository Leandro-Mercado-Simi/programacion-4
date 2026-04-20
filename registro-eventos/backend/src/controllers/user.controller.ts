import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service";

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userService.findAllUsers();

    if (users.length > 0) {
      return res.status(200).send({
        response: "OK",
        error: false,
        message: "Lista de usuarios",
        data: users,
      });
    } else {
      return res.status(404).send({
        response: "ERROR",
        error: true,
        message: "No se han encontrado usuarios",
      });
    }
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

    if (user) {
      return res.status(200).send({
        response: "OK",
        error: false,
        message: "Usuario encontrado",
        data: user,
      });
    } else {
      return res.status(404).send({
        response: "ERROR",
        error: true,
        message: "Usuario no encontrado",
      });
    }
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { edad, ...rest } = req.body;
    const newUser = await userService.createNewUser({ ...rest, edad: Number(edad) });
    if (newUser) {
      return res.status(201).send({
        response: "OK",
        error: false,
        message: "Usuario creado con éxito",
        data: newUser,
      });
    } else {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "No se pudo crear el usuario",
      });
    }
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const numberId = Number(id);

    const updatedUser = await userService.updateUser(numberId, req.body);

    if (updatedUser) {
      return res.status(200).send({
        response: "OK",
        error: false,
        message: "Usuario actualizado con éxito",
        data: updateUser,
      });
    } else {
      return res.status(404).send({
        response: "ERROR",
        error: true,
        message: "Usuario no encontrado, no se pudo actualizar el usuario",
      });
    }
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
    } else {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "No ue posible eliminar los datos del usuario",
      });
    }
  } catch (error) {
    next(error);
  }
};
