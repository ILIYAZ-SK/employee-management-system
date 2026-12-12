export default function ConfirmDialog({
  employee,
  deleting,
  error,
  onCancel,
  onConfirm,
}) {
  if (!employee) {
    return null;
  }

  return (
    <div className="dialog-backdrop" role="presentation">
      <section
        className="dialog confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
      >
        <div className="delete-icon" aria-hidden="true">
          !
        </div>
        <h2 id="delete-title">Delete employee?</h2>
        <p id="delete-description">
          This will permanently remove{" "}
          <strong>
            {employee.firstName} {employee.lastName}
          </strong>{" "}
          from your employee list.
        </p>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            className="button button-danger"
            type="button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete employee"}
          </button>
        </div>
      </section>
    </div>
  );
}
