const http = require('http');

const data = JSON.stringify({
    courseCode: 'C1',
    score: 8,
    total: 10
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/quiz-results',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.on('data', (d) => {
        process.stdout.write(d);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(data);
req.end();
