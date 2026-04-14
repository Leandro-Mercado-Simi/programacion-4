import express from "express";
import cors from "cors";
import router from "./routes/user.routes";

const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());

app.use("/api", router);

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});

export default app;
