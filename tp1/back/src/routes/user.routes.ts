import { Router } from "express";
import * as userController from "../controllers/user.controller";

const router = Router();

router.get("/all", userController.getAllUsers);
router.get("/detail/id/:id", userController.getUserById);
router.post("/create", userController.createUser);
router.put("/update/:id", userController.updateUser);
router.delete("/delete/:id", userController.deleteUser);
router.patch("/block/:id", userController.updateLock);

export default router;
