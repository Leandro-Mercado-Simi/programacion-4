import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import userRouter from "./routes/user.routes";
import authRouter from "./routes/auth.routes";

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

dotenv.config();

app.use(express.json());

app.use("/users", userRouter);
app.use("/auth", authRouter);

app.use((err: ErrorEvent, req: Request, res: Response, next: NextFunction) => {
  res.status(500).send({
    error: true,
    message: err.message,
  });
});

export default app;
