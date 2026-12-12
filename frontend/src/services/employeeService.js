const apiBaseUrl = (
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/api"
).replace(/\/+$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const detail = payload?.details
      ? Object.values(payload.details).join(" ")
      : "";
    throw new Error(
      [payload?.message || `Request failed with status ${response.status}`, detail]
        .filter(Boolean)
        .join(": "),
    );
  }

  return payload;
}

export async function getEmployees() {
  const employees = await request("/employees");

  if (!Array.isArray(employees)) {
    throw new Error("The employee API returned an invalid response");
  }

  return employees;
}

export function createEmployee(employee) {
  return request("/employees", {
    method: "POST",
    body: JSON.stringify(employee),
  });
}

export function updateEmployee(id, employee) {
  return request(`/employees/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(employee),
  });
}

export function deleteEmployee(id) {
  return request(`/employees/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
