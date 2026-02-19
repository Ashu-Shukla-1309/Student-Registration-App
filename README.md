# Student Registration System

A full-stack web application for student enrollment using Node.js and MySQL.

## Features
- **Frontend**: Responsive HTML/CSS form.
- **Backend**: Node.js with Express.js.
- **Security**: Password hashing using `bcrypt`.
- **Database**: MySQL for persistent storage.
- **Management**: View and Delete student records via a dedicated dashboard.

## Tech Stack
- **Languages**: HTML5, CSS3, JavaScript (Node.js)
- **Database**: MySQL
- **Libraries**: Express, mysql2, bcrypt, dotenv, body-parser

## Setup Instructions
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file and add your `DB_PASSWORD`.
4. Import the following schema into your MySQL:
   ```sql
   CREATE DATABASE student_db;
   USE student_db;
   CREATE TABLE students (
       id INT AUTO_INCREMENT PRIMARY KEY,
       full_name VARCHAR(100) NOT NULL,
       roll_number VARCHAR(20) NOT NULL UNIQUE,
       email VARCHAR(100) NOT NULL UNIQUE,
       password VARCHAR(255) NOT NULL,
       address TEXT NOT NULL,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
5.Run node server.js to start the application.
