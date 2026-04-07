import { Request, Response, NextFunction, response } from "express";
import * as userService from "../services/user.service";

export const getAllUsers = async (req: Request, res: Response, next: NextFunction) => {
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
    const newUser = await userService.createNewUser(req.body);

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
      });
    } else {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "La información del usuario no pudo ser actualizada",
      });
    }
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const numberId = Number(id);

    const deletedUser = await userService.deleteUser(numberId);

    if (deletedUser) {
      return res.status(200).send({
        response: "OK",
        error: false,
        message: "Datos de usuario borrados con éxito",
      });
    } else {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: `No fue posible borrar los datos del usuario con id ${numberId}`,
      });
    }
  } catch (error) {
    next(error);
  }
};

export const updateLock = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = Number(req.params.id);
    const { bloqueado } = req.body;

    if (isNaN(id)) {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "ID inválido",
      });
    }

    if (bloqueado !== "Y" && bloqueado !== "N") {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "Estado inválido",
      });
    }

    const user = await userService.updateUserLock(id, bloqueado);

    if (user) {
      return res.status(200).send({
        response: "OK",
        error: false,
        message:
          bloqueado === "Y" ? "Usuario bloqueado con éxito" : "Usuario desbloqueado con éxito",
        data: user,
      });
    }
  } catch (error) {
    next(error);
  }
};
