# MERN Employee Management System

A beginner-friendly starter for an employee management application using MongoDB, Express.js, React, and Node.js.

## Project structure

```text
employee-management-system/
├── backend/
│   ├── src/
│   │   ├── config/        # Database connection
│   │   ├── controllers/   # Request handlers
│   │   ├── middleware/    # Express middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   ├── app.js         # Express application
│   │   └── server.js      # Server startup
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

The root `.gitignore` excludes dependency folders, local environment files, and build output.

## How the application works

The React app in the browser sends requests to the Express API. The API runs
on Node.js, checks the request, and uses the Mongoose employee model to read
or save records in MongoDB. For example, adding an employee sends the form
data from React to the API, which validates it before storing it.

## Requirements

- Node.js 20.19.0 or newer
- npm
- A running MongoDB instance, or a MongoDB connection string

## Run the backend

From the repository root, open a terminal in `backend`:

```sh
cd backend
npm install
```

Create a local `.env` file by copying `.env.example`:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux, use `cp .env.example .env` instead. Set `MONGODB_URI` in `.env` to your MongoDB connection string. The example uses a local database named `employee_management`. `FRONTEND_ORIGIN` defaults to `http://localhost:5173`.

Start the API in development mode:

```sh
npm run dev
```

The server listens on port `5000` by default and connects to MongoDB before accepting requests. The health endpoint is `http://localhost:5000/api/health`.

## Employee API

All employee endpoints are under `/api/employees`. Employee JSON uses these
required fields: `firstName`, `lastName`, `email`, `department`, `position`,
and `dateOfJoining`. The optional `status` field can be `Active` or `Inactive`
and defaults to `Active`. String values are trimmed, email addresses are
case-insensitive, and `dateOfJoining` must be a valid date.

| Method | Endpoint | Success response |
| --- | --- | --- |
| `POST` | `/api/employees` | `201 Created` with the created employee |
| `GET` | `/api/employees` | `200 OK` with an array of employees |
| `GET` | `/api/employees/:id` | `200 OK` with the matching employee |
| `PUT` | `/api/employees/:id` | `200 OK` with the updated employee; all fields are required |
| `DELETE` | `/api/employees/:id` | `204 No Content` |

Example create or update request:

```json
{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "email": "ada@example.com",
  "department": "Engineering",
  "position": "Analyst",
  "dateOfJoining": "2024-01-15",
  "status": "Active"
}
```

Validation errors and malformed JSON return `400 Bad Request` with a
`message`; validation errors also include a `details` object keyed by field.
Malformed employee IDs return `400`. A valid ID with no matching employee
returns `404 Not Found`. Duplicate email addresses return `409 Conflict`.
Unexpected server errors return `500` without exposing internal details.

## Run the frontend

In another terminal:

```sh
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173`).
The frontend health service uses `http://localhost:5000/api` by default; set
`VITE_API_BASE_URL` in a frontend `.env` file to point it at another API URL.

## Verify the projects

Build the frontend:

```sh
cd frontend
npm run build
```

Run the backend and frontend tests from the repository root:

```sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
```

The backend tests use an in-memory model and the frontend tests check employee
form defaults, required fields, and directory search. These tests do not need
a running MongoDB instance.
