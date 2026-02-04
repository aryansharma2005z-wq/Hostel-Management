const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'hostelmanagement',
    password: process.env.DB_PASSWORD
});

// Get all students
router.get('/', (req, res) => {
    const q = `
        SELECT s.*, r.room_number, h.name as hostel_name 
        FROM students s 
        LEFT JOIN rooms r ON s.room_id = r.id 
        LEFT JOIN hostels h ON r.hostel_id = h.id
    `;
    connection.query(q, (err, result) => {
        if (err) throw err;
        res.render('students/index', { students: result });
    });
});

// Show form to create new student
router.get('/new', (req, res) => {
    const q = `
        SELECT r.id, r.room_number, h.name as hostel_name 
        FROM rooms r 
        JOIN hostels h ON r.hostel_id = h.id
    `;
    connection.query(q, (err, rooms) => {
        if (err) throw err;
        res.render('students/new', { rooms });
    });
});

// Create new student
router.post('/', (req, res) => {
    const { name, roll_number, contact, email, room_id } = req.body;
    const q = 'INSERT INTO students (name, roll_number, contact, email, room_id) VALUES (?, ?, ?, ?, ?)';
    connection.query(q, [name, roll_number, contact, email, room_id], (err, result) => {
        if (err) throw err;
        res.redirect('/students');
    });
});

// Show specific student
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const q = `
        SELECT s.*, r.room_number, h.name as hostel_name 
        FROM students s 
        LEFT JOIN rooms r ON s.room_id = r.id 
        LEFT JOIN hostels h ON r.hostel_id = h.id 
        WHERE s.id = ?
    `;
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.render('students/show', { student: result[0] });
    });
});

// Show edit form
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    const studentQuery = `
        SELECT s.*, r.room_number 
        FROM students s 
        LEFT JOIN rooms r ON s.room_id = r.id 
        WHERE s.id = ?
    `;
    const roomsQuery = `
        SELECT r.id, r.room_number, h.name as hostel_name 
        FROM rooms r 
        JOIN hostels h ON r.hostel_id = h.id 
        WHERE r.capacity > r.occupied OR r.id = (
            SELECT room_id FROM students WHERE id = ?
        )
    `;
    
    connection.query(studentQuery, [id], (err, studentResult) => {
        if (err) throw err;
        connection.query(roomsQuery, [id], (err, roomsResult) => {
            if (err) throw err;
            res.render('students/edit', { 
                student: studentResult[0],
                rooms: roomsResult
            });
        });
    });
});

// Update student
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, roll_number, contact, email, room_id } = req.body;
    const updateStudent = 'UPDATE students SET name = ?, roll_number = ?, contact = ?, email = ?, room_id = ? WHERE id = ?';
    connection.query(updateStudent, [name, roll_number, contact, email, room_id, id], (err, result) => {
        if (err) throw err;
        res.redirect(`/students/${id}`);
    });
});

// Delete student
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const deleteStudent = 'DELETE FROM students WHERE id = ?';
    connection.query(deleteStudent, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/students');
    });
});

module.exports = router;
