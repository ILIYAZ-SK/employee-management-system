import { formatDate } from "../utils/formatDate.js";

function getInitials(employee) {
  return `${employee.firstName?.[0] ?? ""}${employee.lastName?.[0] ?? ""}`.toUpperCase();
}

export default function EmployeeTable({
  employees,
  onEdit,
  onDelete,
  deletingId,
}) {
  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-mark" aria-hidden="true">
          EM
        </div>
        <h3>No employees found</h3>
        <p>Try a different search, or add an employee to get started.</p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="employee-table">
        <thead>
          <tr>
            <th scope="col">Employee</th>
            <th scope="col">Department</th>
            <th scope="col">Job title</th>
            <th scope="col">Date joined</th>
            <th scope="col">Status</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee._id}>
              <td data-label="Employee">
                <div className="employee-cell">
                  <span className="avatar" aria-hidden="true">
                    {getInitials(employee)}
                  </span>
                  <span className="employee-identity">
                    <strong>
                      {employee.firstName} {employee.lastName}
                    </strong>
                    <span>{employee.email}</span>
                  </span>
                </div>
              </td>
              <td data-label="Department">
                <span className="department-tag">{employee.department}</span>
              </td>
              <td data-label="Job title">{employee.position}</td>
              <td data-label="Date joined">
                {formatDate(employee.dateOfJoining)}
              </td>
              <td data-label="Status">
                <span
                  className={`employee-status employee-status-${(employee.status ?? "Active").toLowerCase()}`}
                >
                  {employee.status ?? "Active"}
                </span>
              </td>
              <td data-label="Actions">
                <div className="row-actions">
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => onEdit(employee)}
                    aria-label={`Edit ${employee.firstName} ${employee.lastName}`}
                  >
                    Edit
                  </button>
                  <button
                    className="text-button text-button-danger"
                    type="button"
                    onClick={() => onDelete(employee)}
                    disabled={deletingId === employee._id}
                    aria-label={`Delete ${employee.firstName} ${employee.lastName}`}
                  >
                    {deletingId === employee._id ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
