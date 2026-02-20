# 🎯 QUICK START GUIDE - Task Management API

## 🚀 Start the Server

```bash
npm run dev
```

Server will start on: **http://localhost:3000**

---

## ⚡ Quick Test (Copy & Paste)

### 1. Health Check
```bash
curl http://localhost:3000/health
```

### 2. Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My first task",
    "description": "Testing the API",
    "priority": "high",
    "dueDate": "2026-02-25"
  }'
```

### 3. Get All Tasks
```bash
curl http://localhost:3000/api/tasks
```

### 4. Get Tasks Sorted by Priority
```bash
curl 'http://localhost:3000/api/tasks?sortBy=priority'
```

### 5. Get Tasks Sorted by Due Date
```bash
curl 'http://localhost:3000/api/tasks?sortBy=dueDate'
```

---

## 📚 Documentation Files

1. **CURL_COMMANDS.md** - All API curl commands (COPY THIS!)
2. **API_DOCUMENTATION.md** - Complete API documentation
3. **IMPLEMENTATION_SUMMARY.md** - Full project summary
4. **TEST_COMMANDS.sh** - Executable test script
5. **README.md** - Setup instructions

---

## ✨ Key Features Implemented

✅ **Full CRUD** - Create, Read, Update, Delete tasks  
✅ **Sorting** - By priority & due date (`?sortBy=priority` or `?sortBy=dueDate`)  
✅ **Filtering** - By status & priority  
✅ **Validation** - Detailed error messages  
✅ **Sanitization** - XSS prevention, HTML stripping  
✅ **Logging** - Request logs: `[METHOD] /endpoint - Execution time: Xms`  
✅ **Due Dates** - ISO 8601 format, no past dates  
✅ **Priority** - Low, Medium, High  

---

## 🔥 Most Used Commands

```bash
# CREATE
curl -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d '{"title": "Task name", "priority": "high", "dueDate": "2026-02-25"}'

# GET ALL (sorted by priority)
curl 'http://localhost:3000/api/tasks?sortBy=priority'

# GET ALL (sorted by due date)
curl 'http://localhost:3000/api/tasks?sortBy=dueDate'

# UPDATE
curl -X PUT http://localhost:3000/api/tasks/{ID} -H "Content-Type: application/json" -d '{"status": "completed"}'

# DELETE
curl -X DELETE http://localhost:3000/api/tasks/{ID}
```

---

## 📊 Request Logs

Watch your terminal to see:
```
[GET] /api/tasks - Execution time: 5.23 ms
[POST] /api/tasks - Execution time: 12.45 ms
[PUT] /api/tasks/550e8400-e29b-41d4-a716-446655440000 - Execution time: 8.10 ms
```

---

## 🎓 Next Steps

1. ✅ Run `npm run dev` to start server
2. ✅ Open **CURL_COMMANDS.md** for all test commands
3. ✅ Test health check: `curl http://localhost:3000/health`
4. ✅ Create tasks and test sorting
5. ✅ Check **API_DOCUMENTATION.md** for complete API specs

---

**Ready to Test! 🚀**
