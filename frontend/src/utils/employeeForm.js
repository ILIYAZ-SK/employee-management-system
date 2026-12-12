export const employeeFormFields = [
  { name: "firstName", label: "First name", type: "text" },
  { name: "lastName", label: "Last name", type: "text" },
  { name: "email", label: "Work email", type: "email" },
  { name: "department", label: "Department", type: "text" },
  { name: "position", label: "Job title", type: "text" },
  { name: "dateOfJoining", label: "Date joined", type: "date" },
  { name: "status", label: "Employment status", type: "select" },
];

export function getInitialEmployeeValues(employee) {
  if (!employee) {
    return Object.fromEntries(
      employeeFormFields.map(({ name }) => [name, name === "status" ? "Active" : ""]),
    );
  }

  return {
    firstName: employee.firstName ?? "",
    lastName: employee.lastName ?? "",
    email: employee.email ?? "",
    department: employee.department ?? "",
    position: employee.position ?? "",
    dateOfJoining: employee.dateOfJoining
      ? employee.dateOfJoining.slice(0, 10)
      : "",
    status: employee.status ?? "Active",
  };
}

export function getMissingEmployeeField(values) {
  return employeeFormFields.find(({ name }) => !values[name].trim()) ?? null;
}

export function filterEmployees(employees, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return employees;
  }

  return employees.filter((employee) =>
    `${employee.firstName} ${employee.lastName} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(normalizedQuery),
  );
}
