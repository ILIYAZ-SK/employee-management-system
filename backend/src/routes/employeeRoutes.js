import { Router } from "express";
import { createEmployeeController } from "../controllers/employeeController.js";

export function createEmployeeRoutes(Employee) {
  const router = Router();
  const controller = createEmployeeController(Employee);

  router
    .route("/")
    .post(controller.create)
    .get(controller.list);

  router
    .route("/:id")
    .get(controller.get)
    .put(controller.update)
    .delete(controller.remove);

  return router;
}
