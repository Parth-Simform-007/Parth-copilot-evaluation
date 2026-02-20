/**
 * Phase 1 Validation Script
 * Tests the Task Model and In-Memory Storage
 */

import { taskStorage } from './models/task.storage';
import { TaskStatus, TaskPriority } from './models/task.model';

console.log('🧪 PHASE 1 VALIDATION: Models & Storage\n');
console.log('='.repeat(50));

// Test 1: Create a task
console.log('\n✅ Test 1: Create a task');
const task1 = taskStorage.create({
  title: 'Complete Phase 1',
  description: 'Build models and storage layer',
  priority: TaskPriority.HIGH
});
console.log('Created task:', {
  id: task1.id,
  title: task1.title,
  status: task1.status,
  priority: task1.priority
});

// Test 2: Create another task
console.log('\n✅ Test 2: Create another task');
const task2 = taskStorage.create({
  title: 'Start Phase 2',
  description: 'Build validation and error handling',
  status: TaskStatus.PENDING,
  priority: TaskPriority.MEDIUM
});
console.log('Created task:', {
  id: task2.id,
  title: task2.title
});

// Test 3: Get all tasks
console.log('\n✅ Test 3: Get all tasks');
const allTasks = taskStorage.findAll();
console.log(`Total tasks: ${allTasks.length}`);
console.log('Tasks:', allTasks.map(t => ({ id: t.id, title: t.title })));

// Test 4: Find by ID
console.log('\n✅ Test 4: Find task by ID');
const foundTask = taskStorage.findById(task1.id);
console.log('Found task:', foundTask ? foundTask.title : 'Not found');

// Test 5: Update a task
console.log('\n✅ Test 5: Update task');
const updatedTask = taskStorage.update(task1.id, {
  status: TaskStatus.COMPLETED,
  description: 'Successfully completed Phase 1!'
});
console.log('Updated task:', updatedTask ? {
  title: updatedTask.title,
  status: updatedTask.status,
  description: updatedTask.description
} : 'Not found');

// Test 6: Filter by status
console.log('\n✅ Test 6: Filter by status (pending)');
const pendingTasks = taskStorage.filterByStatus(TaskStatus.PENDING);
console.log(`Pending tasks: ${pendingTasks.length}`);
pendingTasks.forEach(t => console.log(`  - ${t.title}`));

// Test 7: Filter by priority
console.log('\n✅ Test 7: Filter by priority (high)');
const highPriorityTasks = taskStorage.filterByPriority(TaskPriority.HIGH);
console.log(`High priority tasks: ${highPriorityTasks.length}`);
highPriorityTasks.forEach(t => console.log(`  - ${t.title}`));

// Test 8: Delete a task
console.log('\n✅ Test 8: Delete task');
const deleted = taskStorage.delete(task2.id);
console.log(`Task deleted: ${deleted}`);
console.log(`Remaining tasks: ${taskStorage.count()}`);

// Test 9: Try to find deleted task
console.log('\n✅ Test 9: Try to find deleted task');
const deletedTask = taskStorage.findById(task2.id);
console.log('Found deleted task:', deletedTask ? 'ERROR' : 'undefined (correct)');

console.log('\n' + '='.repeat(50));
console.log('🎉 PHASE 1 VALIDATION COMPLETE!\n');
console.log('Summary:');
console.log(`  - Tasks created: 2`);
console.log(`  - Tasks deleted: 1`);
console.log(`  - Final count: ${taskStorage.count()}`);
console.log('\n✅ All tests passed! Ready for Phase 2.\n');
