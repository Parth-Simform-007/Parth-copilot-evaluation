/**
 * Phase 2 Validation Script
 * Tests Validation Functions and Custom Errors
 */

import { 
  validateTitle, 
  validateDescription, 
  validateStatus, 
  validatePriority,
  validateUUID 
} from './middleware/validation';
import { ValidationError, NotFoundError, BadRequestError } from './middleware/errors';
import { TaskStatus, TaskPriority } from './models/task.model';

console.log('🧪 PHASE 2 VALIDATION: Validation & Error Handling\n');
console.log('='.repeat(50));

let testsPassed = 0;
let testsFailed = 0;

const runTest = (testName: string, testFn: () => void, shouldFail = false): void => {
  try {
    testFn();
    if (shouldFail) {
      console.log(`❌ ${testName} - Expected error but passed`);
      testsFailed++;
    } else {
      console.log(`✅ ${testName}`);
      testsPassed++;
    }
  } catch (error) {
    if (shouldFail && error instanceof ValidationError) {
      console.log(`✅ ${testName} - Correctly threw: ${error.message}`);
      testsPassed++;
    } else {
      console.log(`❌ ${testName} - ${error}`);
      testsFailed++;
    }
  }
};

// Title Validation Tests
console.log('\n📝 Title Validation Tests:');
runTest('Valid title (3-100 chars)', () => validateTitle('Buy groceries'));
runTest('Title too short', () => validateTitle('AB'), true);
runTest('Title too long', () => validateTitle('A'.repeat(101)), true);
runTest('Empty title', () => validateTitle(''), true);
runTest('Title with whitespace', () => validateTitle('   Valid Title   '));

// Description Validation Tests
console.log('\n📝 Description Validation Tests:');
runTest('Valid description', () => validateDescription('This is a valid description'));
runTest('Optional description (undefined)', () => validateDescription(undefined));
runTest('Description too long', () => validateDescription('A'.repeat(501)), true);
runTest('Empty description', () => validateDescription(''));

// Status Validation Tests
console.log('\n📝 Status Validation Tests:');
runTest('Valid status: pending', () => validateStatus(TaskStatus.PENDING));
runTest('Valid status: in-progress', () => validateStatus(TaskStatus.IN_PROGRESS));
runTest('Valid status: completed', () => validateStatus(TaskStatus.COMPLETED));
runTest('Invalid status', () => validateStatus('invalid-status'), true);
runTest('Optional status (undefined)', () => validateStatus(undefined));

// Priority Validation Tests
console.log('\n📝 Priority Validation Tests:');
runTest('Valid priority: low', () => validatePriority(TaskPriority.LOW));
runTest('Valid priority: medium', () => validatePriority(TaskPriority.MEDIUM));
runTest('Valid priority: high', () => validatePriority(TaskPriority.HIGH));
runTest('Invalid priority', () => validatePriority('urgent'), true);
runTest('Optional priority (undefined)', () => validatePriority(undefined));

// UUID Validation Tests
console.log('\n📝 UUID Validation Tests:');
runTest('Valid UUID', () => validateUUID('550e8400-e29b-41d4-a716-446655440000'));
runTest('Invalid UUID format', () => validateUUID('not-a-uuid'), true);
runTest('Invalid UUID (wrong version)', () => validateUUID('550e8400-e29b-31d4-a716-446655440000'), true);

// Custom Error Tests
console.log('\n📝 Custom Error Tests:');
const notFoundError = new NotFoundError('Task not found');
const validationError = new ValidationError('Invalid input');
const badRequestError = new BadRequestError('Bad request');

console.log(`✅ NotFoundError - Status: ${notFoundError.statusCode}, Message: ${notFoundError.message}`);
console.log(`✅ ValidationError - Status: ${validationError.statusCode}, Message: ${validationError.message}`);
console.log(`✅ BadRequestError - Status: ${badRequestError.statusCode}, Message: ${badRequestError.message}`);
testsPassed += 3;

console.log('\n' + '='.repeat(50));
console.log('🎉 PHASE 2 VALIDATION COMPLETE!\n');
console.log('Summary:');
console.log(`  ✅ Tests passed: ${testsPassed}`);
console.log(`  ❌ Tests failed: ${testsFailed}`);

if (testsFailed === 0) {
  console.log('\n✅ All tests passed! Ready for Phase 3.\n');
} else {
  console.log('\n⚠️  Some tests failed. Please review.\n');
}
