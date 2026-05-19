import express from "express";
import cors from "cors";
import router from "./routes/user.routes";
import authRouter from "./routes/auth.routes";

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());

app.use("/api", router);
app.use("/api/auth", authRouter);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});

export default app;
