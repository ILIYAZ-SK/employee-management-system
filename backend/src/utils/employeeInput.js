const employeeFields = [
  "firstName",
  "lastName",
  "email",
  "department",
  "position",
  "dateOfJoining",
  "status",
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const employeeStatuses = ["Active", "Inactive"];

export function validateEmployeeInput(body) {
  const errors = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { data: null, errors: { body: "A JSON object is required" } };
  }

  for (const key of Object.keys(body)) {
    if (!employeeFields.includes(key)) {
      errors[key] = "Unknown field";
    }
  }

  const data = {};

  for (const field of employeeFields) {
    const value = body[field];

    if (field === "status" && value === undefined) {
      data.status = "Active";
      continue;
    }

    if (typeof value !== "string" || value.trim() === "") {
      errors[field] = "A non-empty string is required";
      continue;
    }

    const normalized = value.trim();

    if (field === "status") {
      if (!employeeStatuses.includes(normalized)) {
        errors.status = "Status must be Active or Inactive";
      } else {
        data.status = normalized;
      }
    } else if (field === "email") {
      if (!emailPattern.test(normalized)) {
        errors.email = "A valid email address is required";
      } else {
        data.email = normalized.toLowerCase();
      }
    } else if (field === "dateOfJoining") {
      const date = new Date(normalized);

      if (Number.isNaN(date.getTime())) {
        errors.dateOfJoining = "A valid date is required";
      } else {
        data.dateOfJoining = date;
      }
    } else {
      data[field] = normalized;
    }
  }

  return {
    data: Object.keys(errors).length === 0 ? data : null,
    errors,
  };
}
