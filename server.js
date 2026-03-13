import express from "express";
import cors from "cors";

import userRouter from "./routes/users.js";
import studentRoutes from "./routes/students.js";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.use("/api/users", userRouter);
app.use("/api/students", studentRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Hello from express server"
  });
});

app.listen(port, () => console.log("Server is running on port", port));