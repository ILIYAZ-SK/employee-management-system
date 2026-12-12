import mongoose from "mongoose";
import { validateEmployeeInput } from "../utils/employeeInput.js";

function invalidInput(errors) {
  const error = new Error("Request validation failed");
  error.status = 400;
  error.details = errors;
  return error;
}

function invalidId(id) {
  const error = new Error(`Invalid employee id: ${id}`);
  error.status = 400;
  return error;
}

export function createEmployeeController(Employee) {
  return {
    async create(request, response, next) {
      try {
        const { data, errors } = validateEmployeeInput(request.body);

        if (!data) {
          throw invalidInput(errors);
        }

        const employee = await Employee.create(data);
        response.status(201).json(employee);
      } catch (error) {
        next(error);
      }
    },

    async list(_request, response, next) {
      try {
        const employees = await Employee.find().sort({ createdAt: -1 });
        response.json(employees);
      } catch (error) {
        next(error);
      }
    },

    async get(request, response, next) {
      try {
        if (!mongoose.isValidObjectId(request.params.id)) {
          throw invalidId(request.params.id);
        }

        const employee = await Employee.findById(request.params.id);

        if (!employee) {
          response.status(404).json({ message: "Employee not found" });
          return;
        }

        response.json(employee);
      } catch (error) {
        next(error);
      }
    },

    async update(request, response, next) {
      try {
        if (!mongoose.isValidObjectId(request.params.id)) {
          throw invalidId(request.params.id);
        }

        const { data, errors } = validateEmployeeInput(request.body);

        if (!data) {
          throw invalidInput(errors);
        }

        const employee = await Employee.findByIdAndUpdate(request.params.id, data, {
          new: true,
          runValidators: true,
        });

        if (!employee) {
          response.status(404).json({ message: "Employee not found" });
          return;
        }

        response.json(employee);
      } catch (error) {
        next(error);
      }
    },

    async remove(request, response, next) {
      try {
        if (!mongoose.isValidObjectId(request.params.id)) {
          throw invalidId(request.params.id);
        }

        const employee = await Employee.findByIdAndDelete(request.params.id);

        if (!employee) {
          response.status(404).json({ message: "Employee not found" });
          return;
        }

        response.status(204).end();
      } catch (error) {
        next(error);
      }
    },
  };
}
