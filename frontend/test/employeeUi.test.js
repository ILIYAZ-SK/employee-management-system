import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterEmployees,
  getInitialEmployeeValues,
  getMissingEmployeeField,
} from "../src/utils/employeeForm.js";

const employee = {
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  department: "Engineering",
  position: "Analyst",
  dateOfJoining: "2024-01-15T00:00:00.000Z",
  status: "Active",
};

describe("employee form and directory helpers", () => {
  it("uses Active as the default status and restores saved employee values", () => {
    assert.equal(getInitialEmployeeValues(null).status, "Active");
    assert.deepEqual(getInitialEmployeeValues(employee), {
      ...employee,
      dateOfJoining: "2024-01-15",
    });
  });

  it("finds missing required form fields", () => {
    const values = getInitialEmployeeValues(null);
    values.firstName = "Ada";

    assert.equal(getMissingEmployeeField(values).name, "lastName");
    values.lastName = "Lovelace";
    values.email = "ada@example.com";
    values.department = "Engineering";
    values.position = "Analyst";
    values.dateOfJoining = "2024-01-15";

    assert.equal(getMissingEmployeeField(values), null);
  });

  it("filters employees by name, email, or department without case sensitivity", () => {
    assert.deepEqual(filterEmployees([employee], "ENGINEERING"), [employee]);
    assert.deepEqual(filterEmployees([employee], "ada@example"), [employee]);
    assert.deepEqual(filterEmployees([employee], "sales"), []);
  });
});
