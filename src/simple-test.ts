import { parseExpression } from './parser';

console.log('Testing parser...');

const testCases = [
  '1+2=3',      // No spaces
  '1 + 2 = 3',  // With spaces
  '6 = 10 / 2 + 1',
  '2 + 3 * 2 = 10'
];

testCases.forEach(testCase => {
  try {
    const result = parseExpression(testCase);
    console.log(`✅ Input: "${testCase}"`);
    console.log(`   Result: ${result.success ? result.result : `Error: ${result.error}`}`);
  } catch (error) {
    console.log(`❌ Input: "${testCase}"`);
    console.log(`   Error: ${error}`);
  }
  console.log('---');
});

// Make it available in console
(window as any).parseExpression = parseExpression;
(window as any).testParser = () => {
  testCases.forEach(testCase => {
    const result = parseExpression(testCase);
    console.log(`Input: "${testCase}" => ${result.success ? result.result : result.error}`);
  });
};