# Task Management API - Quick Test Commands

## 🚀 Server Info
- **Base URL**: `http://localhost:3000`
- **Status**: Make sure server is running with `npm run dev`

---

## 1️⃣ HEALTH CHECK

```bash
curl http://localhost:3000/health
```

---

## 2️⃣ CREATE TASKS

### Create Task 1 - High Priority with Due Date
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Fix critical security bug",
    "description": "Patch authentication vulnerability",
    "priority": "high",
    "dueDate": "2026-02-22"
  }'
```

### Create Task 2 - Medium Priority
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Write API documentation",
    "description": "Complete REST API docs",
    "priority": "medium",
    "status": "in-progress",
    "dueDate": "2026-02-25"
  }'
```

### Create Task 3 - Low Priority, No Due Date
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Refactor old code",
    "description": "Clean up legacy modules",
    "priority": "low"
  }'
```

### Create Task 4 - High Priority, Due Soon
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Deploy to production",
    "description": "Release version 2.0",
    "priority": "high",
    "dueDate": "2026-02-21"
  }'
```

---

## 3️⃣ GET ALL TASKS

### Get all tasks (unsorted)
```bash
curl http://localhost:3000/api/tasks
```

### Get all tasks sorted by priority
```bash
curl 'http://localhost:3000/api/tasks?sortBy=priority'
```

### Get all tasks sorted by due date
```bash
curl 'http://localhost:3000/api/tasks?sortBy=dueDate'
```

---

## 4️⃣ GET SINGLE TASK

**Replace `{TASK_ID}` with actual task ID**

```bash
curl http://localhost:3000/api/tasks/{TASK_ID}
```

---

## 5️⃣ UPDATE TASK (PUT)

### Update status and priority
```bash
curl -X PUT http://localhost:3000/api/tasks/{TASK_ID} \
  -H "Content-Type: application/json" \
  -d '{
    "status": "completed",
    "priority": "medium"
  }'
```

### Update due date
```bash
curl -X PUT http://localhost:3000/api/tasks/{TASK_ID} \
  -H "Content-Type: application/json" \
  -d '{
    "dueDate": "2026-03-01"
  }'
```

### Update title and description
```bash
curl -X PUT http://localhost:3000/api/tasks/{TASK_ID} \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated task title",
    "description": "Updated description with more details"
  }'
```

---

## 6️⃣ UPDATE TASK STATUS ONLY (PATCH)

### Mark as completed
```bash
curl -X PATCH http://localhost:3000/api/tasks/{TASK_ID}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

### Mark as in-progress
```bash
curl -X PATCH http://localhost:3000/api/tasks/{TASK_ID}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "in-progress"}'
```

---

## 7️⃣ FILTER TASKS

### Filter by status
```bash
# Pending tasks
curl http://localhost:3000/api/tasks/filter/status/pending

# In-progress tasks
curl http://localhost:3000/api/tasks/filter/status/in-progress

# Completed tasks
curl http://localhost:3000/api/tasks/filter/status/completed
```

### Filter by priority
```bash
# High priority
curl http://localhost:3000/api/tasks/filter/priority/high

# Medium priority
curl http://localhost:3000/api/tasks/filter/priority/medium

# Low priority
curl http://localhost:3000/api/tasks/filter/priority/low
```

---

## 8️⃣ DELETE TASK

```bash
curl -X DELETE http://localhost:3000/api/tasks/{TASK_ID}
```

---

## 9️⃣ VALIDATION ERROR TESTS

### Title too short (should fail)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "AB"}'
```

### Invalid status (should fail)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid title",
    "status": "invalid-status"
  }'
```

### Invalid priority (should fail)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid title",
    "priority": "urgent"
  }'
```

### Due date in the past (should fail)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid title",
    "dueDate": "2020-01-01"
  }'
```

### Invalid due date format (should fail)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Valid title",
    "dueDate": "invalid-date"
  }'
```

### XSS attempt - HTML/Script tags (should be sanitized)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Task with <script>alert(1)</script> tags",
    "description": "Description with <b>HTML</b> tags"
  }'
```

---

## 🔟 COMPLETE WORKFLOW EXAMPLE

```bash
# Step 1: Create a task
RESPONSE=$(curl -s -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project",
    "priority": "high",
    "dueDate": "2026-02-28"
  }')

# Extract task ID (requires jq)
TASK_ID=$(echo $RESPONSE | jq -r '.id')
echo "Created task with ID: $TASK_ID"

# Step 2: Get the task
curl http://localhost:3000/api/tasks/$TASK_ID

# Step 3: Update the task
curl -X PUT http://localhost:3000/api/tasks/$TASK_ID \
  -H "Content-Type: application/json" \
  -d '{"status": "in-progress"}'

# Step 4: Mark as completed
curl -X PATCH http://localhost:3000/api/tasks/$TASK_ID/status \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'

# Step 5: Delete the task
curl -X DELETE http://localhost:3000/api/tasks/$TASK_ID
```

---

## 📊 PRETTY OUTPUT (with jq)

Add `| jq .` to any curl command for formatted JSON output:

```bash
# Example
curl http://localhost:3000/api/tasks | jq .
curl http://localhost:3000/api/tasks?sortBy=priority | jq .
```

---

## 🔍 QUICK TESTING TIPS

1. **Install jq** for better JSON viewing:
   ```bash
   sudo apt install jq  # Ubuntu/Debian
   brew install jq      # macOS
   ```

2. **View request logs**: Watch the terminal where `npm run dev` is running to see:
   ```
   [GET] /api/tasks - Execution time: 5.23 ms
   [POST] /api/tasks - Execution time: 12.45 ms
   ```

3. **Save task IDs**: When creating tasks, save the ID from response for later operations

4. **Test in order**: 
   - Health check → Create tasks → Get tasks → Update → Delete

---

## ✅ Expected Responses

### Success Response (Create/Update)
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "title": "Task title",
  "description": "Task description",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-02-25T00:00:00.000Z",
  "createdAt": "2026-02-20T10:30:00.000Z",
  "updatedAt": "2026-02-20T10:30:00.000Z"
}
```

### Error Response
```json
{
  "error": {
    "message": "Validation failed: Title must be at least 3 characters long (current: 2)",
    "statusCode": 400
  }
}
```

---

**Happy Testing! 🚀**
