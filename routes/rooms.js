const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'hostelmanagement',
    password: process.env.DB_PASSWORD
});

// Get all rooms
router.get('/', (req, res) => {
    const q = `
        SELECT r.*, h.name as hostel_name
        FROM rooms r 
        LEFT JOIN hostels h ON r.hostel_id = h.id
    `;
    connection.query(q, (err, result) => {
        if (err) throw err;
        res.render('rooms/index', { rooms: result });
    });
});

// Show form to create new room
router.get('/new', (req, res) => {
    const q = 'SELECT id, name FROM hostels';
    connection.query(q, (err, hostels) => {
        if (err) throw err;
        res.render('rooms/new', { hostels });
    });
});

// Create new room
// Create new room
router.post('/', (req, res) => {
    const { room_number, hostel_id, capacity, furniture_complete } = req.body;
    const q = 'INSERT INTO rooms (room_number, hostel_id, capacity, furniture_complete) VALUES (?, ?, ?, ?)';
    connection.query(q, [room_number, hostel_id, capacity, furniture_complete ? true : false], (err, result) => {
        if (err) throw err;
        res.redirect('/rooms');
    });
});

// Show specific room
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const roomQuery = `
        SELECT r.*, h.name as hostel_name 
        FROM rooms r 
        LEFT JOIN hostels h ON r.hostel_id = h.id 
        WHERE r.id = ?
    `;
    const studentsQuery = 'SELECT * FROM students WHERE room_id = ?';
    
    connection.query(roomQuery, [id], (err, roomResult) => {
        if (err) throw err;
        connection.query(studentsQuery, [id], (err, studentsResult) => {
            if (err) throw err;
            res.render('rooms/show', { 
                room: roomResult[0],
                students: studentsResult
            });
        });
    });
});

// Show edit form
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    const roomQuery = 'SELECT * FROM rooms WHERE id = ?';
    const hostelsQuery = 'SELECT id, name FROM hostels';
    
    connection.query(roomQuery, [id], (err, roomResult) => {
        if (err) throw err;
        connection.query(hostelsQuery, (err, hostelsResult) => {
            if (err) throw err;
            res.render('rooms/edit', { 
                room: roomResult[0],
                hostels: hostelsResult
            });
        });
    });
});

// Update room
// Update room
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { room_number, hostel_id, capacity, furniture_complete } = req.body;
    const q = 'UPDATE rooms SET room_number = ?, hostel_id = ?, capacity = ?, furniture_complete = ? WHERE id = ?';
    connection.query(q, [room_number, hostel_id, capacity, furniture_complete ? true : false, id], (err, result) => {
        if (err) throw err;
        res.redirect(`/rooms/${id}`);
    });
});

// Delete room
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'DELETE FROM rooms WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/rooms');
    });
});

module.exports = router;