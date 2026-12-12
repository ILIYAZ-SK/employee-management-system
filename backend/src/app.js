import cors from "cors";
import express from "express";
import Employee from "./models/Employee.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { notFound } from "./middleware/notFound.js";
import { createEmployeeRoutes } from "./routes/employeeRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";

export function createApp({ employeeModel = Employee } = {}) {
  const app = express();

  app.use(
    cors({
      origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
    }),
  );
  app.use(express.json());
  app.use("/api/health", healthRoutes);
  app.use("/api/employees", createEmployeeRoutes(employeeModel));
  app.use(notFound);
  app.use(errorHandler);

  return app;
}

const app = createApp();

export default app;
