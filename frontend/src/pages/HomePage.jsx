import { useEffect, useMemo, useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import EmployeeForm from "../components/EmployeeForm.jsx";
import EmployeeTable from "../components/EmployeeTable.jsx";
import { filterEmployees } from "../utils/employeeForm.js";
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from "../services/employeeService.js";

export default function HomePage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    let active = true;

    getEmployees()
      .then((data) => {
        if (active) {
          setEmployees(data);
          setLoadError("");
        }
      })
      .catch((error) => {
        if (active) {
          setLoadError(error.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  const visibleEmployees = useMemo(() => {
    return filterEmployees(employees, search);
  }, [employees, search]);

  const departmentCount = useMemo(
    () => new Set(employees.map((employee) => employee.department)).size,
    [employees],
  );

  function showSuccess(message) {
    setNotice(message);
    setActionError("");
  }

  async function handleRefresh() {
    setLoading(true);
    setLoadError("");

    try {
      setEmployees(await getEmployees());
    } catch (error) {
      setLoadError(error.message);
    } finally {
      setLoading(false);
    }
  }

  function openCreateForm() {
    setActionError("");
    setEditingEmployee(null);
    setShowForm(true);
  }

  function openEditForm(employee) {
    setActionError("");
    setEditingEmployee(employee);
    setShowForm(true);
  }

  async function handleSaveEmployee(employeeData) {
    setSaving(true);
    setActionError("");

    try {
      if (editingEmployee) {
        const updated = await updateEmployee(editingEmployee._id, employeeData);
        setEmployees((current) =>
          current.map((employee) =>
            employee._id === updated._id ? updated : employee,
          ),
        );
        showSuccess("Employee details updated.");
      } else {
        const created = await createEmployee(employeeData);
        setEmployees((current) => [created, ...current]);
        showSuccess("Employee added successfully.");
      }

      setShowForm(false);
      setEditingEmployee(null);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteEmployee() {
    if (!employeeToDelete) {
      return;
    }

    setDeletingId(employeeToDelete._id);
    setActionError("");

    try {
      await deleteEmployee(employeeToDelete._id);
      setEmployees((current) =>
        current.filter((employee) => employee._id !== employeeToDelete._id),
      );
      showSuccess("Employee deleted.");
      setEmployeeToDelete(null);
    } catch (error) {
      setActionError(error.message);
    } finally {
      setDeletingId("");
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="/" aria-label="PeopleDesk home">
          <span className="brand-mark" aria-hidden="true">
            P
          </span>
          <span>people<span className="brand-light">desk</span></span>
        </a>
        <div className="sidebar-section-label">WORKSPACE</div>
        <nav aria-label="Main navigation">
          <a className="nav-link nav-link-active" href="#employees">
            <span className="nav-icon" aria-hidden="true">
              ▦
            </span>
            Employees
          </a>
        </nav>
        <div className="sidebar-footer">
          <span className="sidebar-avatar" aria-hidden="true">HR</span>
          <span>
            <strong>People team</strong>
            <small>Workspace admin</small>
          </span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            Workspace <span aria-hidden="true">/</span>{" "}
            <strong>Employees</strong>
          </div>
          <span className="topbar-status">
            <span className="status-dot" aria-hidden="true" />
            Employee workspace
          </span>
        </header>

        <div className="dashboard-content">
          <section className="welcome-header">
            <div>
              <p className="eyebrow">PEOPLE OPERATIONS</p>
              <h1>Employees</h1>
              <p className="page-description">
                Manage your people, all in one place.
              </p>
            </div>
            <button
              className="button button-primary add-button"
              type="button"
              onClick={openCreateForm}
            >
              <span aria-hidden="true">+</span> Add employee
            </button>
          </section>

          <section className="stats-grid" aria-label="Employee overview">
            <article className="stat-card">
              <span className="stat-icon stat-icon-purple" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <span className="stat-label">Total employees</span>
              <strong className="stat-value">{employees.length}</strong>
              <span className="stat-caption">People in your workspace</span>
            </article>
            <article className="stat-card">
              <span className="stat-icon stat-icon-teal" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01M16 13v.01M16 16v.01M16 19v.01" />
                </svg>
              </span>
              <span className="stat-label">Departments</span>
              <strong className="stat-value">{departmentCount}</strong>
              <span className="stat-caption">Across the organization</span>
            </article>
            <article className="stat-card stat-card-note">
              <span className="stat-icon stat-icon-amber" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </span>
              <span className="stat-label">People directory</span>
              <strong className="stat-value stat-value-note">Up to date</strong>
              <span className="stat-caption">Your team information at a glance</span>
            </article>
          </section>

          <section className="directory-panel" id="employees">
            <div className="directory-heading">
              <div>
                <h2>All employees</h2>
                <p>View and manage everyone on your team.</p>
              </div>
              <span className="employee-count">
                {employees.length} {employees.length === 1 ? "employee" : "employees"}
              </span>
            </div>

            {actionError && (
              <div className="alert alert-error" role="alert">
                <span>{actionError}</span>
                <button
                  type="button"
                  aria-label="Dismiss error"
                  onClick={() => setActionError("")}
                >
                  ×
                </button>
              </div>
            )}

            <div className="table-toolbar">
              <label className="search-field">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <span className="visually-hidden">
                  Search by name, email, or department
                </span>
                <input
                  type="search"
                  placeholder="Search name, email, or department..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </label>
              <button
                className="button button-secondary refresh-button"
                type="button"
                onClick={handleRefresh}
                disabled={loading}
              >
                <span aria-hidden="true">↻</span> Refresh
              </button>
            </div>

            {loadError && (
              <div className="load-error" role="alert">
                <div>
                  <strong>Couldn’t load employees</strong>
                  <p>{loadError}</p>
                </div>
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={handleRefresh}
                  disabled={loading}
                >
                  Try again
                </button>
              </div>
            )}

            {loading ? (
              <div className="loading-state" role="status" aria-live="polite">
                <span className="spinner" aria-hidden="true" />
                Loading employees…
              </div>
            ) : !loadError ? (
              <EmployeeTable
                employees={visibleEmployees}
                onEdit={openEditForm}
                onDelete={setEmployeeToDelete}
                deletingId={deletingId}
              />
            ) : null}
          </section>
          <footer className="page-footer">
            <span>PeopleDesk</span>
            <span>Employee directory</span>
          </footer>
        </div>
      </main>

      {showForm && (
        <EmployeeForm
          employee={editingEmployee}
          saving={saving}
          error={actionError}
          onCancel={() => {
            if (!saving) {
              setShowForm(false);
              setEditingEmployee(null);
            }
          }}
          onSubmit={handleSaveEmployee}
        />
      )}

      <ConfirmDialog
        employee={employeeToDelete}
        deleting={Boolean(deletingId)}
        error={actionError}
        onCancel={() => {
          if (!deletingId) {
            setEmployeeToDelete(null);
          }
        }}
        onConfirm={handleDeleteEmployee}
      />

      {notice && (
        <div className="toast" role="status" aria-live="polite">
          <span className="toast-check" aria-hidden="true">✓</span>
          {notice}
          <button type="button" aria-label="Dismiss notification" onClick={() => setNotice("")}>
            ×
          </button>
        </div>
      )}
    </div>
  );
}
