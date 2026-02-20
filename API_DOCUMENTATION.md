# Task Management API - Complete Documentation

## Base URL
```
http://localhost:3000
```

---

## 🔍 **Health Check**

### Get Health Status
```http
GET /health
```

**Response:**
```json
{
  "status": "ok"
}
```

---

## 📋 **Tasks API**

### 1. Get All Tasks
```http
GET /api/tasks
```

**Query Parameters:**
- `sortBy` (optional): `priority` | `dueDate`

**Examples:**
```bash
# Get all tasks (unsorted)
curl http://localhost:3000/api/tasks

# Get all tasks sorted by priority (high -> medium -> low)
curl http://localhost:3000/api/tasks?sortBy=priority

# Get all tasks sorted by due date (earliest first)
curl http://localhost:3000/api/tasks?sortBy=dueDate
```

**Response:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-02-25T00:00:00.000Z",
    "createdAt": "2026-02-20T10:30:00.000Z",
    "updatedAt": "2026-02-20T10:30:00.000Z"
  }
]
```

---

### 2. Get Task by ID
```http
GET /api/tasks/:id
```

**Example:**
```bash
curl http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000
```

**Response:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-02-25T00:00:00.000Z",
  "createdAt": "2026-02-20T10:30:00.000Z",
  "updatedAt": "2026-02-20T10:30:00.000Z"
}
```

**Error Response (404):**
```json
{
  "error": {
    "message": "Task with ID xyz not found",
    "statusCode": 404
  }
}
```

---

### 3. Create Task
```http
POST /api/tasks
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "priority": "high",
  "dueDate": "2026-02-25"
}
```

**Field Details:**
- `title` (required): String, 3-100 characters, alphanumeric + basic punctuation
- `description` (optional): String, max 500 characters
- `status` (optional): `pending` | `in-progress` | `completed` (default: `pending`)
- `priority` (optional): `low` | `medium` | `high` (default: `medium`)
- `dueDate` (optional): ISO 8601 date string (YYYY-MM-DD), cannot be in the past

**Example:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive README",
    "priority": "high",
    "dueDate": "2026-02-25"
  }'
```

**Response (201):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-02-25T00:00:00.000Z",
  "createdAt": "2026-02-20T10:30:00.000Z",
  "updatedAt": "2026-02-20T10:30:00.000Z"
}
```

**Validation Error (400):**
```json
{
  "error": {
    "message": "Validation failed: Title must be at least 3 characters long (current: 2)",
    "statusCode": 400
  }
}
```

---

### 4. Update Task
```http
PUT /api/tasks/:id
Content-Type: application/json
```

**Request Body (all fields optional, at least one required):**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "status": "in-progress",
  "priority": "medium",
  "dueDate": "2026-03-01"
}
```

**Example:**
```bash
curl -X PUT http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in-progress",
    "priority": "medium"
  }'
```

**Response (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Complete project documentation",
  "description": "Write comprehensive README",
  "status": "in-progress",
  "priority": "medium",
  "dueDate": "2026-02-25T00:00:00.000Z",
  "createdAt": "2026-02-20T10:30:00.000Z",
  "updatedAt": "2026-02-20T11:00:00.000Z"
}
```

---

### 5. Update Task Status Only
```http
PATCH /api/tasks/:id/status
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "completed"
}
```

**Example:**
```bash
curl -X PATCH http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

---

### 6. Delete Task
```http
DELETE /api/tasks/:id
```

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/tasks/550e8400-e29b-41d4-a716-446655440000
```

**Response (200):**
```json
{
  "message": "Task deleted successfully",
  "id": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

### 7. Filter Tasks by Status
```http
GET /api/tasks/filter/status/:status
```

**Parameters:**
- `:status`: `pending` | `in-progress` | `completed`

**Example:**
```bash
curl http://localhost:3000/api/tasks/filter/status/pending
```

---

### 8. Filter Tasks by Priority
```http
GET /api/tasks/filter/priority/:priority
```

**Parameters:**
- `:priority`: `low` | `medium` | `high`

**Example:**
```bash
curl http://localhost:3000/api/tasks/filter/priority/high
```

---

## 🛡️ **Validation Rules**

### Title
- ✅ Required
- ✅ Min length: 3 characters
- ✅ Max length: 100 characters
- ✅ Allowed: Letters, numbers, spaces, and basic punctuation (- _ . , ! ? : ; ( ))
- ✅ Auto-sanitized: HTML tags removed, whitespace normalized

### Description
- ✅ Optional
- ✅ Max length: 500 characters
- ✅ Auto-sanitized: HTML/script tags removed, whitespace normalized

### Status
- ✅ Must be: `pending`, `in-progress`, or `completed`
- ✅ Default: `pending`

### Priority
- ✅ Must be: `low`, `medium`, or `high`
- ✅ Default: `medium`

### Due Date
- ✅ Optional
- ✅ Format: ISO 8601 (YYYY-MM-DD)
- ✅ Cannot be in the past
- ✅ Examples: `2026-02-25`, `2026-12-31`

---

## 📊 **Features**

### 1. Request Logging
All requests are logged in the format:
```
[GET] /api/tasks - Execution time: 5.23 ms
[POST] /api/tasks - Execution time: 12.45 ms
```

### 2. Advanced Validation
- Detailed error messages with context
- Character count in length errors
- Suggested valid values for enums

### 3. Request Sanitization
- XSS prevention (script/iframe removal)
- HTML tag stripping
- Whitespace normalization
- Special character escaping

### 4. Sorting
- Sort by priority: High → Medium → Low
- Sort by due date: Earliest → Latest (tasks without dates last)

### 5. Error Handling
- Consistent error response format
- Proper HTTP status codes
- Detailed validation messages

---

## 🧪 **Testing Examples**

### Create a High Priority Task with Due Date
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Fix critical bug",
    "description": "Security vulnerability in auth module",
    "priority": "high",
    "dueDate": "2026-02-21"
  }'
```

### Get All Tasks Sorted by Priority
```bash
curl http://localhost:3000/api/tasks?sortBy=priority
```

### Get All Tasks Sorted by Due Date
```bash
curl http://localhost:3000/api/tasks?sortBy=dueDate
```

### Update Task with New Due Date
```bash
curl -X PUT http://localhost:3000/api/tasks/{task-id} \
  -H "Content-Type: application/json" \
  -d '{
    "dueDate": "2026-03-01",
    "status": "in-progress"
  }'
```

### Test Validation Error
```bash
# Title too short
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "AB"}'

# Invalid priority
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Valid Title", "priority": "urgent"}'

# Past due date
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Valid Title", "dueDate": "2020-01-01"}'
```

---

## 📝 **Status Codes**

- `200` - Success (GET, PUT, PATCH, DELETE)
- `201` - Created (POST)
- `400` - Validation Error / Bad Request
- `404` - Not Found
- `500` - Internal Server Error

---

## 🚀 **Quick Start**

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev

# Test health check
curl http://localhost:3000/health
```

Server runs on: **http://localhost:3000**
