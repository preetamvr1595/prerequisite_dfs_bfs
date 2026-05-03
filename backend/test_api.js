const http = require('http');

const postData = JSON.stringify({
    code: 'CS50',
    name: 'Intro to AI',
    prereqs: 'C1'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/courses',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': postData.length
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

req.write(postData);
req.end();

// Fetch after 1 second
setTimeout(() => {
    http.get('http://localhost:5000/api/courses', (res) => {
        res.on('data', (d) => {
            process.stdout.write(d);
        });
    });
}, 1000);
