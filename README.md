# MERN Employee Management System

A full-stack Employee Management System built using MongoDB, Express.js, React.js, and Node.js (MERN). The application allows users to manage employee records through a simple and responsive interface.

## Features

- Add new employee records.
- View all employees in an employee directory.
- Edit existing employee details.
- Delete employee records.
- Search employees by name and department.
- Manage employee status (Active / Inactive).
- Validate employee input.
- Store employee information in MongoDB Atlas.

## Technology Stack

| Technology | Purpose |
|---|---|
| MongoDB Atlas | Database |
| Express.js | Backend framework |
| React.js | Frontend library |
| Node.js | Runtime environment |
| Mongoose | MongoDB object modeling |
| Vite | Frontend development and build tool |

## Project Structure

```text
employee-management-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── test/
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
│   ├── test/
│   ├── index.html
│   └── package.json
└── README.md
```

## Application Setup

### Prerequisites

- Node.js 20.19.0 or newer
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/ILIYAZ-SK/employee-management-system.git
cd employee-management-system
```

### 2. Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file by copying `.env.example`:

```powershell
Copy-Item .env.example .env
```

Set your MongoDB connection string in the `.env` file:

```env
MONGODB_URI=your_mongodb_connection_string
```

Do not upload your actual `.env` file or database credentials to GitHub.

Start the backend:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in your terminal. By default:

`http://localhost:5173`

## REST API Documentation

Base URL: `http://localhost:5000/api`

### Employee Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/employees` | Create an employee |
| GET | `/employees` | Retrieve all employees |
| GET | `/employees/:id` | Retrieve an employee by ID |
| PUT | `/employees/:id` | Update an employee |
| DELETE | `/employees/:id` | Delete an employee |
| GET | `/health` | Check backend health |

### Example Employee Request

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

### Response Status Codes

- `200` – Successful request
- `201` – Employee created
- `204` – Employee deleted
- `400` – Invalid request or validation error
- `404` – Employee not found
- `409` – Duplicate email
- `500` – Internal server error

## Testing

Run backend tests:

```bash
npm test --prefix backend
```

Run frontend tests:

```bash
npm test --prefix frontend
```

Build the frontend:

```bash
npm run build --prefix frontend
```

## Security

- Environment variables are stored locally in `.env`.
- `.env` files are excluded through `.gitignore`.
- `.env.example` provides a configuration template.
- Database credentials should never be committed to the repository.

## Author

GitHub: https://github.com/ILIYAZ-SK

## Application Screenshots

### 1. Employee Dashboard
![Employee Dashboard](screenshots/dashboard.png)

### 2. Add Employee
![Add Employee](screenshots/add-employee.png)

### 3. Employee Directory
![Employee Directory](screenshots/employee-list.png)

### 4. Edit Employee
![Edit Employee](screenshots/edit-employee.png)