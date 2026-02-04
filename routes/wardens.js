const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'hostelmanagement',
    password: process.env.DB_PASSWORD
});

// Get all wardens
router.get('/', (req, res) => {
    const q = 'SELECT w.*, h.name as hostel_name FROM wardens w LEFT JOIN hostels h ON w.hostel_id = h.id';
    connection.query(q, (err, result) => {
        if (err) throw err;
        res.render('wardens/index', { wardens: result });
    });
});

// Show form to create new warden
router.get('/new', (req, res) => {
    const q = 'SELECT id, name FROM hostels';
    connection.query(q, (err, hostels) => {
        if (err) throw err;
        res.render('wardens/new', { hostels });
    });
});

// Create new warden
router.post('/', (req, res) => {
    const { name, contact, email, hostel_id } = req.body;
    const q = 'INSERT INTO wardens (name, contact, email, hostel_id) VALUES (?, ?, ?, ?)';
    connection.query(q, [name, contact, email, hostel_id], (err, result) => {
        if (err) throw err;
        res.redirect('/wardens');
    });
});

// Show specific warden
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'SELECT w.*, h.name as hostel_name FROM wardens w LEFT JOIN hostels h ON w.hostel_id = h.id WHERE w.id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.render('wardens/show', { warden: result[0] });
    });
});

// Show edit form
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    const wardenQuery = 'SELECT * FROM wardens WHERE id = ?';
    const hostelsQuery = 'SELECT id, name FROM hostels';
    
    connection.query(wardenQuery, [id], (err, wardenResult) => {
        if (err) throw err;
        connection.query(hostelsQuery, (err, hostelsResult) => {
            if (err) throw err;
            res.render('wardens/edit', { 
                warden: wardenResult[0],
                hostels: hostelsResult
            });
        });
    });
});

// Update warden
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, contact, email, hostel_id } = req.body;
    const q = 'UPDATE wardens SET name = ?, contact = ?, email = ?, hostel_id = ? WHERE id = ?';
    connection.query(q, [name, contact, email, hostel_id, id], (err, result) => {
        if (err) throw err;
        res.redirect(`/wardens/${id}`);
    });
});

// Delete warden
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'DELETE FROM wardens WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/wardens');
    });
});

module.exports = router;
