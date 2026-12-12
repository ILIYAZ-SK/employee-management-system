import { useState } from "react";
import {
  employeeFormFields,
  getInitialEmployeeValues,
  getMissingEmployeeField,
} from "../utils/employeeForm.js";

export default function EmployeeForm({
  employee,
  saving,
  error,
  onCancel,
  onSubmit,
}) {
  const [values, setValues] = useState(() => getInitialEmployeeValues(employee));
  const [validationMessage, setValidationMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setValidationMessage("");

    const missingField = getMissingEmployeeField(values);

    if (missingField) {
      setValidationMessage(`${missingField.label} is required.`);
      return;
    }

    await onSubmit({
      ...values,
      email: values.email.trim().toLowerCase(),
    });
  }

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onCancel}>
      <section
        className="dialog employee-form-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="employee-form-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">{employee ? "UPDATE RECORD" : "NEW RECORD"}</p>
            <h2 id="employee-form-title">
              {employee ? "Edit employee" : "Add employee"}
            </h2>
          </div>
          <button
            className="icon-button"
            type="button"
            aria-label="Close form"
            onClick={onCancel}
            disabled={saving}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            {employeeFormFields.map(({ name, label, type }) => (
              <label className="form-field" key={name}>
                <span>{label}</span>
                {type === "select" ? (
                  <select
                    name={name}
                    value={values[name]}
                    onChange={handleChange}
                    required
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                ) : (
                  <input
                    autoComplete={
                      name === "firstName"
                        ? "given-name"
                        : name === "lastName"
                          ? "family-name"
                          : name === "email"
                            ? "email"
                            : "off"
                    }
                    type={type}
                    name={name}
                    value={values[name]}
                    onChange={handleChange}
                    required
                  />
                )}
              </label>
            ))}
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          {validationMessage && (
            <p className="form-error" role="alert">
              {validationMessage}
            </p>
          )}

          <div className="dialog-actions">
            <button
              className="button button-secondary"
              type="button"
              onClick={onCancel}
              disabled={saving}
            >
              Cancel
            </button>
            <button className="button button-primary" type="submit" disabled={saving}>
              {saving ? "Saving…" : employee ? "Save changes" : "Add employee"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
