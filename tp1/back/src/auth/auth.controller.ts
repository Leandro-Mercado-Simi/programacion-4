import { Request, Response, NextFunction } from "express";
import * as authService from "./auth.service";

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { usuario, clave } = req.body;

    if (!usuario || !clave) {
      return res.status(400).send({
        response: "ERROR",
        error: true,
        message: "Ingreso inválido, usuario y/o clave incorrectos",
      });
    }

    const result = await authService.login(usuario, clave);

    return res.status(200).send({
      response: "OK",
      error: false,
      message: `Ingreso válido. Usuario: ${usuario}`,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
