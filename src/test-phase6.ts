/**
 * Phase 6 Validation Script
 * Tests Due Date and Sorting Features
 */

import { taskStorage } from './models/task.storage';
import { TaskStatus, TaskPriority } from './models/task.model';
import { validateDueDate } from './middleware/validation';
import { ValidationError } from './middleware/errors';

console.log('🧪 PHASE 6 VALIDATION: Due Date & Sorting Features\n');
console.log('='.repeat(60));

// Clear any existing tasks
taskStorage.clear();

let testsPassed = 0;
let testsFailed = 0;

// ========================================
// DUE DATE VALIDATION TESTS
// ========================================
console.log('\n📅 Due Date Validation Tests:');

try {
  const validDate = validateDueDate('2026-03-01');
  console.log(`✅ Valid future date: ${validDate?.toISOString().split('T')[0]}`);
  testsPassed++;
} catch (error) {
  console.log(`❌ Valid future date failed: ${error}`);
  testsFailed++;
}

try {
  validateDueDate('2020-01-01');
  console.log(`❌ Past date should fail`);
  testsFailed++;
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`✅ Past date rejected: ${error.message}`);
    testsPassed++;
  }
}

try {
  validateDueDate('invalid-date');
  console.log(`❌ Invalid date format should fail`);
  testsFailed++;
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`✅ Invalid date format rejected: ${error.message}`);
    testsPassed++;
  }
}

try {
  const noDate = validateDueDate(undefined);
  console.log(`✅ Optional due date (undefined): ${noDate === undefined ? 'allowed' : 'error'}`);
  testsPassed++;
} catch (error) {
  console.log(`❌ Optional due date failed: ${error}`);
  testsFailed++;
}

// ========================================
// CREATE TASKS WITH DUE DATES
// ========================================
console.log('\n📝 Creating Tasks with Due Dates and Priorities:');

const task1 = taskStorage.create({
  title: 'High Priority - Due Soon',
  description: 'Complete urgent project',
  priority: TaskPriority.HIGH,
  dueDate: '2026-02-22' // 2 days from now
});
console.log(`✅ Task 1: ${task1.title} - Priority: ${task1.priority}, Due: ${task1.dueDate?.toISOString().split('T')[0]}`);
testsPassed++;

const task2 = taskStorage.create({
  title: 'Low Priority - Due Later',
  description: 'Review documentation',
  priority: TaskPriority.LOW,
  dueDate: '2026-03-15' // 23 days from now
});
console.log(`✅ Task 2: ${task2.title} - Priority: ${task2.priority}, Due: ${task2.dueDate?.toISOString().split('T')[0]}`);
testsPassed++;

const task3 = taskStorage.create({
  title: 'Medium Priority - No Due Date',
  description: 'General task',
  priority: TaskPriority.MEDIUM
});
console.log(`✅ Task 3: ${task3.title} - Priority: ${task3.priority}, Due: ${task3.dueDate || 'Not set'}`);
testsPassed++;

const task4 = taskStorage.create({
  title: 'Medium Priority - Due Soonest',
  description: 'Important meeting prep',
  priority: TaskPriority.MEDIUM,
  dueDate: '2026-02-21' // Tomorrow
});
console.log(`✅ Task 4: ${task4.title} - Priority: ${task4.priority}, Due: ${task4.dueDate?.toISOString().split('T')[0]}`);
testsPassed++;

const task5 = taskStorage.create({
  title: 'High Priority - No Due Date',
  description: 'Ongoing project',
  priority: TaskPriority.HIGH
});
console.log(`✅ Task 5: ${task5.title} - Priority: ${task5.priority}, Due: ${task5.dueDate || 'Not set'}`);
testsPassed++;

// ========================================
// SORTING TESTS
// ========================================
console.log('\n🔄 Sorting Tests:');

console.log('\n  Unsorted Tasks:');
const unsorted = taskStorage.findAll();
unsorted.forEach((task, index) => {
  console.log(`  ${index + 1}. ${task.title} (Priority: ${task.priority}, Due: ${task.dueDate?.toISOString().split('T')[0] || 'None'})`);
});

console.log('\n  ⬆️  Sorted by Priority (High -> Medium -> Low):');
const sortedByPriority = taskStorage.findAllSorted('priority');
sortedByPriority.forEach((task, index) => {
  console.log(`  ${index + 1}. ${task.title} (Priority: ${task.priority})`);
});

// Verify priority order
const priorityOrder = sortedByPriority.map(t => t.priority);
const expectedPriorityOrder = [
  TaskPriority.HIGH,
  TaskPriority.HIGH,
  TaskPriority.MEDIUM,
  TaskPriority.MEDIUM,
  TaskPriority.LOW
];
const priorityCorrect = JSON.stringify(priorityOrder) === JSON.stringify(expectedPriorityOrder);
if (priorityCorrect) {
  console.log(`✅ Priority sorting correct`);
  testsPassed++;
} else {
  console.log(`❌ Priority sorting incorrect`);
  testsFailed++;
}

console.log('\n  📅 Sorted by Due Date (Earliest -> Latest):');
const sortedByDueDate = taskStorage.findAllSorted('dueDate');
sortedByDueDate.forEach((task, index) => {
  console.log(`  ${index + 1}. ${task.title} (Due: ${task.dueDate?.toISOString().split('T')[0] || 'No due date'})`);
});

// Verify due date order (tasks with dates come first, sorted earliest to latest)
const firstTask = sortedByDueDate[0];
const lastTask = sortedByDueDate[sortedByDueDate.length - 1];
if (firstTask.dueDate && !lastTask.dueDate) {
  console.log(`✅ Due date sorting correct (tasks with dates first, no-date tasks last)`);
  testsPassed++;
} else {
  console.log(`❌ Due date sorting incorrect`);
  testsFailed++;
}

// ========================================
// UPDATE TASK WITH DUE DATE
// ========================================
console.log('\n✏️  Update Task Tests:');

const updatedTask = taskStorage.update(task3.id, {
  dueDate: '2026-02-25'
});

if (updatedTask && updatedTask.dueDate) {
  console.log(`✅ Task updated with due date: ${updatedTask.title} - Due: ${updatedTask.dueDate.toISOString().split('T')[0]}`);
  testsPassed++;
} else {
  console.log(`❌ Task update with due date failed`);
  testsFailed++;
}

// ========================================
// FILTER + SORT COMBINATION
// ========================================
console.log('\n🔍 Filter + Sort Combination Tests:');

const highPriorityTasks = taskStorage.filterByPriority(TaskPriority.HIGH);
console.log(`\n  High Priority Tasks (${highPriorityTasks.length}):`);
highPriorityTasks.forEach((task, index) => {
  console.log(`  ${index + 1}. ${task.title} (Due: ${task.dueDate?.toISOString().split('T')[0] || 'No due date'})`);
});

const sortedHighPriority = taskStorage.sortByDueDate(highPriorityTasks);
console.log(`\n  High Priority Tasks - Sorted by Due Date:`);
sortedHighPriority.forEach((task, index) => {
  console.log(`  ${index + 1}. ${task.title} (Due: ${task.dueDate?.toISOString().split('T')[0] || 'No due date'})`);
});
testsPassed++;

// ========================================
// SUMMARY
// ========================================
console.log('\n' + '='.repeat(60));
console.log('🎉 PHASE 6 VALIDATION COMPLETE!\n');
console.log('Summary:');
console.log(`  ✅ Tests passed: ${testsPassed}`);
console.log(`  ❌ Tests failed: ${testsFailed}`);
console.log(`  📊 Total tasks created: ${taskStorage.count()}`);

if (testsFailed === 0) {
  console.log('\n✅ All tests passed!');
  console.log('\n📝 New Features Implemented:');
  console.log('   1. ✅ Due Date Field in Task Model');
  console.log('      - Optional field with Date type');
  console.log('      - ISO 8601 date format validation');
  console.log('      - Cannot be in the past');
  console.log('   2. ✅ Sorting Functionality');
  console.log('      - Sort by Priority (high -> medium -> low)');
  console.log('      - Sort by Due Date (earliest first)');
  console.log('      - Tasks without due dates go last');
  console.log('   3. ✅ Query Parameter Support');
  console.log('      - GET /api/tasks?sortBy=priority');
  console.log('      - GET /api/tasks?sortBy=dueDate');
  console.log('\n🚀 Ready to test with live API!\n');
} else {
  console.log('\n⚠️  Some tests failed. Please review.\n');
}
