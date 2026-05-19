import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "Email y contraseña son obligatorios",
      });
    }

    const result = await authService.login({ username, password });

    return res.status(200).send({
      response: "OK",
      error: false,
      message: "Login exitoso",
      data: result,
    });
  } catch (error: any) {
    if (error.message === "Credenciales inválidas") {
      return res.status(401).send({
        response: "ERROR",
        error: true,
        message: "Credenciales inválidas",
      });
    }
    next(error);
  }
};
