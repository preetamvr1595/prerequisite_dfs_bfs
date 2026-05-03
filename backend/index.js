const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Serve Static Frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../new_withvq.html'));
});

// Helper to display current database state
function displayTable(tableName) {
    const sql = `SELECT * FROM ${tableName}`;
    db.all(sql, [], (err, rows) => {
        if (!err) {
            console.log(`\n[CURRENT ${tableName.toUpperCase()} TABLE]`);
            console.table(rows);
        }
    });
}

// API Endpoints

// Get all courses
app.get('/api/courses', (req, res) => {
    const sql = 'SELECT * FROM courses';
    console.log(`[SQL DATABASE] Executing: ${sql}`);
    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error('Error fetching courses:', err.message);
            res.status(500).json({ error: err.message });
            return;
        }
        console.table(rows);
        res.json(rows);
    });
});

// Add a new course
app.post('/api/courses', (req, res) => {
    const { code, name, prereqs } = req.body;
    const sql = `INSERT INTO courses (code, name, prereqs) VALUES (?, ?, ?)`;
    console.log(`[SQL DATABASE] Executing: ${sql} with values [${code}, ${name}, ${prereqs}]`);

    db.run(sql, [code, name, prereqs], function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                res.status(400).json({ error: 'Course code already exists' });
            } else {
                console.error('Error adding course:', err.message);
                res.status(500).json({ error: err.message });
            }
            return;
        }
        displayTable('courses');
        res.status(201).json({ id: this.lastID, code, name, prereqs });
    });
});

// Clear all courses
app.delete('/api/courses', (req, res) => {
    const sql = 'DELETE FROM courses';
    console.log(`[SQL DATABASE] Executing: ${sql}`);
    db.run(sql, [], (err) => {
        if (err) {
            console.error('Error clearing courses:', err.message);
            res.status(500).json({ error: err.message });
            return;
        }
        console.log('[INFO] All courses cleared from database.');
        res.json({ message: 'All courses cleared' });
    });
});

// Delete a specific course
app.delete('/api/courses/:code', (req, res) => {
    const code = req.params.code;
    const sql = 'DELETE FROM courses WHERE code = ?';
    console.log(`[SQL DATABASE] Executing: ${sql} for code: ${code}`);
    db.run(sql, [code], (err) => {
        if (err) {
            console.error('Error deleting course:', err.message);
            res.status(500).json({ error: err.message });
            return;
        }
        displayTable('courses');
        res.json({ message: `Course ${code} deleted` });
    });
});

app.get('/api/quiz-results', (req, res) => {
    const sql = 'SELECT * FROM quiz_results ORDER BY timestamp DESC';
    console.log(`[SQL DATABASE] Executing: ${sql}`);
    db.all(sql, [], (err, rows) => {
        if (err) {
            console.error('Error fetching quiz results:', err.message);
            res.status(500).json({ error: err.message });
            return;
        }
        console.table(rows);
        res.json(rows);
    });
});

app.post('/api/quiz-results', (req, res) => {
    const { courseCode, score, total } = req.body;
    const sql = `INSERT INTO quiz_results (course_code, score, total) VALUES (?, ?, ?)`;
    console.log(`[SQL DATABASE] Executing: ${sql} with values [${courseCode}, ${score}, ${total}]`);

    db.run(sql, [courseCode, score, total], function (err) {
        if (err) {
            console.error('Error saving quiz results:', err.message);
            res.status(500).json({ error: err.message });
            return;
        }
        displayTable('quiz_results');
        res.status(201).json({ id: this.lastID, courseCode, score, total });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Database activity will be logged here.');
});
