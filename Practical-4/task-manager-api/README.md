# Practical 4: RESTful API with Node.js and Express

**Subject:** Advanced Web Development Frameworks  
**Topic:** Building a RESTful API with Node.js and Express, implementing full CRUD operations, custom logging, request validation, and centralized error handling middleware.

---

## 📁 Project Structure

```
task-manager-api/
├── middleware/
│   ├── logger.js               # Global request logging middleware
│   ├── validateContentType.js  # Header validation for POST/PUT
│   ├── validateTask.js         # Route parameter & body payload validator
│   └── errorHandler.js        # 404 handler and Global error handler
├── routes/
│   └── tasks.js                # Task CRUD route handlers (in-memory)
├── .gitignore                  # Git ignore configuration
├── package.json                # Project dependencies and scripts
├── README.md                   # Project documentation & test guide
└── server.js                   # Main Express application entry point
```

---

## 🚀 Setup & Execution

### 1. Install Dependencies
```bash
cd Practical-4/task-manager-api
npm install
```

### 2. Run the Server
```bash
# Start server in standard mode
npm start

# Start server with auto-reload (Node.js v18+)
npm run dev
```

The server runs at **http://localhost:5000**.

---

## 📡 API Endpoints Overview

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API status & available endpoints | `200` |
| `GET` | `/tasks` | Retrieve all tasks | `200` |
| `GET` | `/tasks/:id` | Retrieve single task by ID | `200`, `400`, `404` |
| `POST` | `/tasks` | Create a new task | `201`, `400` |
| `PUT` | `/tasks/:id` | Update an existing task | `200`, `400`, `404` |
| `DELETE`| `/tasks/:id` | Delete a task by ID | `200`, `400`, `404` |

---

## 🧪 Testing with PowerShell / cURL

### 1. Get All Tasks
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/tasks" -Method Get
```

### 2. Get Task by ID
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/tasks/1" -Method Get
```

### 3. Create a Task (POST)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/tasks" -Method Post -ContentType "application/json" -Body '{"title": "Study Node.js Middleware", "description": "Practice writing custom middleware"}'
```

### 4. Update a Task (PUT)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/tasks/1" -Method Put -ContentType "application/json" -Body '{"completed": true}'
```

### 5. Delete a Task (DELETE)
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/tasks/2" -Method Delete
```

---

## 🛡️ Middleware Pipeline Architecture

1. **Request Logger (`logger.js`)**: Applied globally. Logs request method, URL, and ISO timestamp.
2. **Content-Type Validator (`validateContentType.js`)**: Ensures `Content-Type: application/json` for `POST` and `PUT`. Returns `400 Bad Request` if header is missing.
3. **Task Parameter & Payload Validator (`validateTask.js`)**: Validates numeric IDs and non-empty `title` strings.
4. **404 Not Found Handler (`errorHandler.js`)**: Intercepts requests to undefined routes and returns structured JSON.
5. **Global Error Handler (`errorHandler.js`)**: Express 4-argument error middleware placed at the end of the pipeline to catch unhandled application errors and return structured `500` response.
