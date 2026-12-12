import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { createApp } from "../src/app.js";

const validEmployee = {
  firstName: "Ada",
  lastName: "Lovelace",
  email: "ada@example.com",
  department: "Engineering",
  position: "Analyst",
  dateOfJoining: "2024-01-15",
};

function createInMemoryEmployeeModel() {
  const employees = new Map();
  let nextId = 1;
  let failNextFind = false;

  return {
    async create(data) {
      if ([...employees.values()].some((employee) => employee.email === data.email)) {
        const error = new Error("Duplicate email");
        error.code = 11000;
        error.keyPattern = { email: 1 };
        throw error;
      }

      const employee = {
        ...data,
        _id: String(nextId++).padStart(24, "0"),
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      employees.set(employee._id, employee);
      return employee;
    },

    find() {
      return {
        sort: async () => [...employees.values()],
      };
    },

    async findById(id) {
      if (failNextFind) {
        failNextFind = false;
        throw new Error("Database unavailable");
      }

      return employees.get(id) ?? null;
    },

    async findByIdAndUpdate(id, data) {
      if (!employees.has(id)) {
        return null;
      }

      const employee = {
        ...employees.get(id),
        ...data,
        updatedAt: new Date(),
      };
      employees.set(id, employee);
      return employee;
    },

    async findByIdAndDelete(id) {
      const employee = employees.get(id) ?? null;
      employees.delete(id);
      return employee;
    },

    failNextFind() {
      failNextFind = true;
    },
  };
}

let server;
let baseUrl;
let employeeModel;

beforeEach(async () => {
  employeeModel = createInMemoryEmployeeModel();
  server = createApp({ employeeModel }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api/employees`;
});

afterEach(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

async function request(path = "", options = {}) {
  return fetch(`${baseUrl}${path}`, options);
}

function jsonBody(body) {
  return {
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  };
}

describe("Employee API", () => {
  it("creates, lists, reads, updates, and deletes an employee", async () => {
    const createResponse = await request("", {
      method: "POST",
      ...jsonBody({ ...validEmployee, email: " ADA@example.com " }),
    });
    assert.equal(createResponse.status, 201);
    const created = await createResponse.json();
    assert.equal(created.email, "ada@example.com");
    assert.equal(created.firstName, "Ada");
    assert.equal(created.status, "Active");

    const listResponse = await request();
    assert.equal(listResponse.status, 200);
    assert.deepEqual(await listResponse.json(), [created]);

    const getResponse = await request(`/${created._id}`);
    assert.equal(getResponse.status, 200);
    assert.equal((await getResponse.json())._id, created._id);

    const updatedEmployee = {
      ...validEmployee,
      position: "Senior Analyst",
      status: "Inactive",
    };
    const updateResponse = await request(`/${created._id}`, {
      method: "PUT",
      ...jsonBody(updatedEmployee),
    });
    assert.equal(updateResponse.status, 200);
    const updated = await updateResponse.json();
    assert.equal(updated.position, "Senior Analyst");
    assert.equal(updated.status, "Inactive");

    const deleteResponse = await request(`/${created._id}`, {
      method: "DELETE",
    });
    assert.equal(deleteResponse.status, 204);
    assert.equal(await deleteResponse.text(), "");
    assert.equal((await request(`/${created._id}`)).status, 404);
  });

  it("rejects missing fields and invalid email or date with field details", async () => {
    const response = await request("", {
      method: "POST",
      ...jsonBody({ ...validEmployee, email: "not-an-email", dateOfJoining: "nope" }),
    });

    assert.equal(response.status, 400);
    const body = await response.json();
    assert.equal(body.message, "Request validation failed");
    assert.ok(body.details.email);
    assert.ok(body.details.dateOfJoining);
  });

  it("rejects unsupported employment statuses", async () => {
    const response = await request("", {
      method: "POST",
      ...jsonBody({ ...validEmployee, status: "On leave" }),
    });

    assert.equal(response.status, 400);
    assert.ok((await response.json()).details.status);
  });

  it("rejects unknown fields and malformed JSON", async () => {
    const extraFieldResponse = await request("", {
      method: "POST",
      ...jsonBody({ ...validEmployee, isAdmin: true }),
    });
    assert.equal(extraFieldResponse.status, 400);
    assert.ok((await extraFieldResponse.json()).details.isAdmin);

    const malformedJsonResponse = await request("", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{",
    });
    assert.equal(malformedJsonResponse.status, 400);
    assert.equal(
      (await malformedJsonResponse.json()).message,
      "Request body must contain valid JSON",
    );
  });

  it("reports invalid ids and missing employees consistently", async () => {
    const invalidIdResponse = await request("/not-an-id");
    assert.equal(invalidIdResponse.status, 400);

    const missingId = "abcdefabcdefabcdefabcdef";
    assert.equal((await request(`/${missingId}`)).status, 404);
    assert.equal(
      (await request(`/${missingId}`, { method: "PUT", ...jsonBody(validEmployee) }))
        .status,
      404,
    );
    assert.equal((await request(`/${missingId}`, { method: "DELETE" })).status, 404);
  });

  it("returns a conflict for a duplicate email", async () => {
    await request("", { method: "POST", ...jsonBody(validEmployee) });
    const duplicateResponse = await request("", {
      method: "POST",
      ...jsonBody(validEmployee),
    });

    assert.equal(duplicateResponse.status, 409);
    assert.deepEqual(await duplicateResponse.json(), {
      message: "An employee with this email already exists",
      field: "email",
    });
  });

  it("does not expose unexpected internal error messages", async () => {
    const createdResponse = await request("", {
      method: "POST",
      ...jsonBody(validEmployee),
    });
    const created = await createdResponse.json();
    employeeModel.failNextFind();

    const response = await request(`/${created._id}`);
    assert.equal(response.status, 500);
    assert.deepEqual(await response.json(), { message: "Internal server error" });
  });
});
