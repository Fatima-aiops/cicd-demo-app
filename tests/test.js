const { addNumbers } = require('../src/script.js');

function assertEqual(actual, expected, description) {
    if (actual !== expected) {
        console.error(`FAIL: ${description}. Expected ${expected}, got ${actual}`);
        process.exitCode = 1;
    } else {
        console.log(`PASS: ${description}`);
    }
}

console.log('Running application tests...');
assertEqual(addNumbers(2, 3), 5, 'Addition of positive numbers');
assertEqual(addNumbers(-1, 1), 0, 'Addition of negative and positive numbers');
assertEqual(addNumbers(0, 0), 0, 'Addition of zeros');

if (process.exitCode) {
    console.error('Some tests failed.');
} else {
    console.log('All tests passed!');
}
