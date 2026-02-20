#!/bin/bash
# ========================================
# Task Management API - Test Commands
# Quick reference for all API endpoints
# ========================================

BASE_URL="http://localhost:3000"

echo "🧪 Task Management API - Test Commands"
echo "========================================"
echo ""

# ========================================
# 1. HEALTH CHECK
# ========================================
echo "1️⃣  HEALTH CHECK"
echo "curl $BASE_URL/health"
echo ""

# ========================================
# 2. CREATE TASKS
# ========================================
echo "2️⃣  CREATE TASKS"
echo ""

echo "# Create Task 1 - High Priority with Due Date"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Fix critical security bug\",
    \"description\": \"Patch authentication vulnerability\",
    \"priority\": \"high\",
    \"dueDate\": \"2026-02-22\"
  }'"
echo ""

echo "# Create Task 2 - Medium Priority"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Write API documentation\",
    \"description\": \"Complete REST API docs\",
    \"priority\": \"medium\",
    \"status\": \"in-progress\",
    \"dueDate\": \"2026-02-25\"
  }'"
echo ""

echo "# Create Task 3 - Low Priority, No Due Date"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Refactor old code\",
    \"description\": \"Clean up legacy modules\",
    \"priority\": \"low\"
  }'"
echo ""

echo "# Create Task 4 - High Priority, Due Soon"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Deploy to production\",
    \"description\": \"Release version 2.0\",
    \"priority\": \"high\",
    \"dueDate\": \"2026-02-21\"
  }'"
echo ""

# ========================================
# 3. GET ALL TASKS
# ========================================
echo "3️⃣  GET ALL TASKS"
echo ""

echo "# Get all tasks (unsorted)"
echo "curl $BASE_URL/api/tasks"
echo ""

echo "# Get all tasks sorted by priority"
echo "curl '$BASE_URL/api/tasks?sortBy=priority'"
echo ""

echo "# Get all tasks sorted by due date"
echo "curl '$BASE_URL/api/tasks?sortBy=dueDate'"
echo ""

# ========================================
# 4. GET SINGLE TASK
# ========================================
echo "4️⃣  GET SINGLE TASK BY ID"
echo ""
echo "# Replace {TASK_ID} with actual task ID from create response"
echo "curl $BASE_URL/api/tasks/{TASK_ID}"
echo ""

# ========================================
# 5. UPDATE TASK
# ========================================
echo "5️⃣  UPDATE TASK"
echo ""

echo "# Update task - change status and priority"
echo "curl -X PUT $BASE_URL/api/tasks/{TASK_ID} \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"status\": \"completed\",
    \"priority\": \"medium\"
  }'"
echo ""

echo "# Update task - change due date"
echo "curl -X PUT $BASE_URL/api/tasks/{TASK_ID} \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"dueDate\": \"2026-03-01\"
  }'"
echo ""

echo "# Update task - change title and description"
echo "curl -X PUT $BASE_URL/api/tasks/{TASK_ID} \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Updated task title\",
    \"description\": \"Updated description with more details\"
  }'"
echo ""

# ========================================
# 6. UPDATE TASK STATUS ONLY
# ========================================
echo "6️⃣  UPDATE TASK STATUS ONLY (PATCH)"
echo ""

echo "# Mark task as completed"
echo "curl -X PATCH $BASE_URL/api/tasks/{TASK_ID}/status \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"status\": \"completed\"}'"
echo ""

echo "# Mark task as in-progress"
echo "curl -X PATCH $BASE_URL/api/tasks/{TASK_ID}/status \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"status\": \"in-progress\"}'"
echo ""

# ========================================
# 7. FILTER TASKS
# ========================================
echo "7️⃣  FILTER TASKS"
echo ""

echo "# Filter by status - pending"
echo "curl $BASE_URL/api/tasks/filter/status/pending"
echo ""

echo "# Filter by status - in-progress"
echo "curl $BASE_URL/api/tasks/filter/status/in-progress"
echo ""

echo "# Filter by status - completed"
echo "curl $BASE_URL/api/tasks/filter/status/completed"
echo ""

echo "# Filter by priority - high"
echo "curl $BASE_URL/api/tasks/filter/priority/high"
echo ""

echo "# Filter by priority - medium"
echo "curl $BASE_URL/api/tasks/filter/priority/medium"
echo ""

echo "# Filter by priority - low"
echo "curl $BASE_URL/api/tasks/filter/priority/low"
echo ""

# ========================================
# 8. DELETE TASK
# ========================================
echo "8️⃣  DELETE TASK"
echo ""
echo "curl -X DELETE $BASE_URL/api/tasks/{TASK_ID}"
echo ""

# ========================================
# 9. VALIDATION TESTS
# ========================================
echo "9️⃣  VALIDATION ERROR TESTS"
echo ""

echo "# Test: Title too short (should fail)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"title\": \"AB\"}'"
echo ""

echo "# Test: Title too long (should fail)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"title\": \"$(printf 'A%.0s' {1..101})\"}'"
echo ""

echo "# Test: Invalid status (should fail)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Valid title\",
    \"status\": \"invalid-status\"
  }'"
echo ""

echo "# Test: Invalid priority (should fail)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Valid title\",
    \"priority\": \"urgent\"
  }'"
echo ""

echo "# Test: Due date in the past (should fail)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Valid title\",
    \"dueDate\": \"2020-01-01\"
  }'"
echo ""

echo "# Test: Invalid due date format (should fail)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Valid title\",
    \"dueDate\": \"invalid-date\"
  }'"
echo ""

echo "# Test: XSS attempt - HTML/Script tags (should be sanitized)"
echo "curl -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Task with <script>alert(1)</script> tags\",
    \"description\": \"Description with <b>HTML</b> tags\"
  }'"
echo ""

# ========================================
# 10. COMBINED OPERATIONS
# ========================================
echo "🔟 COMBINED OPERATIONS WORKFLOW"
echo ""

echo "# Step 1: Create a task and save the ID"
echo "TASK_ID=\$(curl -s -X POST $BASE_URL/api/tasks \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{
    \"title\": \"Complete project\",
    \"priority\": \"high\",
    \"dueDate\": \"2026-02-28\"
  }' | jq -r '.id')"
echo ""

echo "# Step 2: Get the task"
echo "curl $BASE_URL/api/tasks/\$TASK_ID"
echo ""

echo "# Step 3: Update the task"
echo "curl -X PUT $BASE_URL/api/tasks/\$TASK_ID \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"status\": \"in-progress\"}'"
echo ""

echo "# Step 4: Mark as completed"
echo "curl -X PATCH $BASE_URL/api/tasks/\$TASK_ID/status \\"
echo "  -H 'Content-Type: application/json' \\"
echo "  -d '{\"status\": \"completed\"}'"
echo ""

echo "# Step 5: Delete the task"
echo "curl -X DELETE $BASE_URL/api/tasks/\$TASK_ID"
echo ""

echo "========================================"
echo "✅ All test commands listed above!"
echo "📝 Replace {TASK_ID} with actual IDs from responses"
echo "🚀 Server should be running on $BASE_URL"
echo "========================================"
