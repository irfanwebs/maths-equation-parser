import { parseExpression } from './parser';

interface TestCase {
  input: string;
  expected: boolean | null;
  description: string;
}

const testCases: TestCase[] = [
  // Provided examples
  { input: '1 + 2 = 3', expected: true, description: 'Simple addition equals' },
  { input: '6 = 10 / 2 + 1', expected: true, description: 'Division and addition with equals' },
  { input: '12 + 3 != 4 / 2 + 5', expected: true, description: 'Complex expression with not equals (true)' },
  { input: '2 + 3 * 2 = 10', expected: false, description: 'Precedence test with equals (false)' },
  { input: '2 * 3 + 4 != 10', expected: false, description: 'Precedence test with not equals (false)' },
  
  // Additional test cases
  { input: '5 * 2 = 10', expected: true, description: 'Simple multiplication equals' },
  { input: '8 / 4 != 3', expected: true, description: 'Division not equals' },
  { input: '1 + 1 = 2', expected: true, description: 'Basic addition' },
  { input: '10 - 5 = 5', expected: true, description: 'Basic subtraction' },
  { input: '3 * 4 = 12', expected: true, description: 'Basic multiplication' },
  { input: '15 / 3 = 5', expected: true, description: 'Basic division' },
  { input: '2 + 3 * 4 = 14', expected: true, description: 'Order of operations test' },
  { input: '(2 + 3) * 4 = 20', expected: true, description: 'Parentheses test' },
];

export function runTests(): void {
  console.log('Running parser tests...\n');
  
  let passed = 0;
  let failed = 0;
  
  testCases.forEach((testCase, index) => {
    const result = parseExpression(testCase.input);
    
    if (result.success && result.result === testCase.expected) {
      console.log(`✅ Test ${index + 1}: ${testCase.description} - PASSED`);
      console.log(`   Input: "${testCase.input}" => ${result.result}`);
      passed++;
    } else if (!result.success && testCase.expected === null) {
      console.log(`✅ Test ${index + 1}: ${testCase.description} - PASSED (Expected error)`);
      console.log(`   Input: "${testCase.input}" => Error: ${result.error}`);
      passed++;
    } else {
      console.log(`❌ Test ${index + 1}: ${testCase.description} - FAILED`);
      console.log(`   Input: "${testCase.input}"`);
      console.log(`   Expected: ${testCase.expected}`);
      console.log(`   Got: ${result.success ? result.result : `Error: ${result.error}`}`);
      failed++;
    }
    console.log('');
  });
  
  console.log(`\nTest Results: ${passed} passed, ${failed} failed out of ${testCases.length} total tests`);
  
  if (failed === 0) {
    console.log('🎉 All tests passed!');
  } else {
    console.log('⚠️  Some tests failed. Please check the implementation.');
  }
}

// Export for use in browser console
(window as any).runTests = runTests;