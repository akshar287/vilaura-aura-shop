const fetch = require('node-fetch'); // actually node 18+ has fetch, or we use http
// Using http module to avoid dependencies if node-fetch isn't installed
const http = require('http');

const data = JSON.stringify({
    email: 'test_debug_' + Date.now() + '@example.com',
    password: 'password123',
    firstName: 'Debug',
    lastName: 'User'
});

const options = {
    hostname: 'localhost',
    port: 5001,
    path: '/api/users/signup',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log('BODY:', body);
    });
});

req.on('error', (e) => {
    console.error('problem with request:', e.message);
});

req.write(data);
req.end();
