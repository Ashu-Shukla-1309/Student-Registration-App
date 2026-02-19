require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcrypt');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const saltRounds = 10;

app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'Front')));

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: process.env.DB_PASSWORD,
    database: 'student_db'
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected...");
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Front', 'index.html'));
});

app.get('/register', (req, res) => {
    res.redirect('/');
});

app.post('/register', async (req, res) => {
    const { fullName, rollNumber, email, password, address } = req.body;

    if (!fullName || !rollNumber || !email || !password || !address) {
        return res.status(400).send("All fields are required.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).send("Invalid email format.");
    }

    try {
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        
        const sql = "INSERT INTO students (full_name, roll_number, email, password, address) VALUES (?, ?, ?, ?, ?)";
        
        db.query(sql, [fullName, rollNumber, email, hashedPassword, address], (err, result) => {
            if (err) {
                if (err.code === 'ER_DUP_ENTRY') return res.status(400).send("Email or Roll Number already exists.");
                throw err;
            }
            res.send("<h1>Registration Successful!</h1><a href='/'>Go Back</a>");
        });
    } catch (error) {
        res.status(500).send("Internal Server Error.");
    }
});

app.get('/api/students', (req, res) => {
    const sql = "SELECT id, full_name, roll_number, email, address FROM students ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send("Database error.");
        res.json(results);
    });
});

app.get('/students', (req, res) => {
    res.sendFile(path.join(__dirname, 'Front', 'students.html'));
app.delete('/api/students/:id', (req, res) => {
    const studentId = req.params.id;
    const sql = "DELETE FROM students WHERE id = ?";
    
    db.query(sql, [studentId], (err, result) => {
        if (err) return res.status(500).send("Error deleting record.");
        res.send("Deleted successfully");
    });
});
});
app.listen(3000, () => console.log("Server running on http://localhost:3000"));