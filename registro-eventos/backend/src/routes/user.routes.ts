import { Router } from "express";
import * as userController from "../controllers/user.controller";

const router = Router();

router.get("/participantes", userController.getAll);
router.post("/participantes", userController.createUser);
router.delete("/participantes/:id", userController.deleteUser);

export default router;
