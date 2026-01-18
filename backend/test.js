const fs = require('fs');
console.log('Test script running');
fs.writeFileSync('test_output.txt', 'Hello from test.js');
