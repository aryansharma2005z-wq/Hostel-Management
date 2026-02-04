const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'hostelmanagement',
    password: process.env.DB_PASSWORD
});

// Get all hostels
router.get('/', (req, res) => {
    const q = 'SELECT * FROM hostels';
    connection.query(q, (err, result) => {
        if (err) throw err;
        res.render('hostels/index', { hostels: result });
    });
});

// Show form to create new hostel
router.get('/new', (req, res) => {
    res.render('hostels/new');
});

// Create new hostel
router.post('/', (req, res) => {
    const { name, location, capacity } = req.body;
    const q = 'INSERT INTO hostels (name, location, capacity) VALUES (?, ?, ?)';
    connection.query(q, [name, location, capacity], (err, result) => {
        if (err) throw err;
        res.redirect('/hostels');
    });
});

// Show specific hostel
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'SELECT * FROM hostels WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.render('hostels/show', { hostel: result[0] });
    });
});

// Show edit form
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    const q = 'SELECT * FROM hostels WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.render('hostels/edit', { hostel: result[0] });
    });
});

// Update hostel
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, location, capacity } = req.body;
    const q = 'UPDATE hostels SET name = ?, location = ?, capacity = ? WHERE id = ?';
    connection.query(q, [name, location, capacity, id], (err, result) => {
        if (err) throw err;
        res.redirect(`/hostels/${id}`);
    });
});

// Delete hostel
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'DELETE FROM hostels WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/hostels');
    });
});

module.exports = router;
