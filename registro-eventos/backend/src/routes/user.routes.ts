import { Router } from "express";
import * as userController from "../controllers/user.controller";

const router = Router();

router.get("/participantes", userController.getAll);
router.get("/participantes/:id", userController.getUserById);
router.post("/participantes", userController.createUser);
router.patch("/participantes/:id", userController.updateUser);
router.delete("/participantes/:id", userController.deleteUser);

export default router;
