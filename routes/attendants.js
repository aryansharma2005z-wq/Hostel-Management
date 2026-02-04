const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'hostelmanagement',
    password: process.env.DB_PASSWORD
});

// Get all attendants
router.get('/', (req, res) => {
    const q = 'SELECT a.*, h.name as hostel_name FROM attendants a LEFT JOIN hostels h ON a.hostel_id = h.id';
    connection.query(q, (err, result) => {
        if (err) throw err;
        res.render('attendants/index', { attendants: result });
    });
});

// Show form to create new attendant
router.get('/new', (req, res) => {
    const q = 'SELECT id, name FROM hostels';
    connection.query(q, (err, hostels) => {
        if (err) throw err;
        res.render('attendants/new', { hostels });
    });
});

// Create new attendant
router.post('/', (req, res) => {
    const { name, contact, employee_id,email, hostel_id, shift } = req.body;
    const q = 'INSERT INTO attendants (name, contact, employee_id,email, hostel_id, shift) VALUES (?, ?, ?, ?, ?)';
    connection.query(q, [name, contact, employee_id , email, hostel_id, shift], (err, result) => {
        if (err) throw err;
        res.redirect('/attendants');
    });
});

// Show specific attendant
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'SELECT a.*, h.name as hostel_name FROM attendants a LEFT JOIN hostels h ON a.hostel_id = h.id WHERE a.id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.render('attendants/show', { attendant: result[0] });
    });
});

// Show edit form
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    const attendantQuery = 'SELECT * FROM attendants WHERE id = ?';
    const hostelsQuery = 'SELECT id, name FROM hostels';
    
    connection.query(attendantQuery, [id], (err, attendantResult) => {
        if (err) throw err;
        connection.query(hostelsQuery, (err, hostelsResult) => {
            if (err) throw err;
            res.render('attendants/edit', { 
                attendant: attendantResult[0],
                hostels: hostelsResult
            });
        });
    });
});

// Update attendant
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, contact, employee_id,email, hostel_id, shift } = req.body;
    const q = 'UPDATE attendants SET name = ?, contact = ?, employee_id=?,email=?, hostel_id = ?, shift = ? WHERE id = ?';
    connection.query(q, [name, contact, employee_id,email, hostel_id, shift, id], (err, result) => {
        if (err) throw err;
        res.redirect(`/attendants/${id}`);
    });
});

// Delete attendant
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'DELETE FROM attendants WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/attendants');
    });
});

module.exports = router;
