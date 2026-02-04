const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'hostelmanagement',
    password: process.env.DB_PASSWORD
});

// Get all mess accounts
router.get('/', (req, res) => {
    const q = `
        SELECT m.*, s.name as student_name, s.roll_number 
        FROM mess_accounts m 
        JOIN students s ON m.student_id = s.id
    `;
    connection.query(q, (err, result) => {
        if (err) throw err;
        res.render('mess/index', { messAccounts: result });
    });
});

// Show form to create new mess account
router.get('/new', (req, res) => {
    const q = 'SELECT id, name, roll_number FROM students WHERE id NOT IN (SELECT student_id FROM mess_accounts)';
    connection.query(q, (err, students) => {
        if (err) throw err;
        res.render('mess/new', { students });
    });
});

// Create new mess account
router.post('/', (req, res) => {
    const { student_id, meal_plan, monthly_fee } = req.body;
    const q = 'INSERT INTO mess_accounts (student_id, meal_plan, monthly_fee, dues) VALUES (?, ?, ?, 0)';
    connection.query(q, [student_id, meal_plan, monthly_fee], (err, result) => {
        if (err) throw err;
        res.redirect('/mess');
    });
});

// Show specific mess account
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const accountQuery = `
        SELECT m.*, s.name as student_name, s.roll_number 
        FROM mess_accounts m 
        JOIN students s ON m.student_id = s.id 
        WHERE m.id = ?
    `;
    
    connection.query(accountQuery, [id], (err, accountResult) => {
        if (err) throw err;
        res.render('mess/show', { 
            messAccount: accountResult[0],
            
        });
        
    });
});

// Show edit form
router.get('/:id/edit', (req, res) => {
    const { id } = req.params;
    const q = `
        SELECT m.*, s.name as student_name, s.roll_number 
        FROM mess_accounts m 
        JOIN students s ON m.student_id = s.id 
        WHERE m.id = ?
    `;
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.render('mess/edit', { messAccount: result[0] });
    });
});

// Update mess account
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { bill_no, bill_amount, due_date, status, fine, bill_deposit_date } = req.body;

    const q = `
        UPDATE mess_accounts 
        SET bill_no = ?, bill_amount = ?, due_date = ?, status = ?, fine = ?, bill_deposit_date = ?
        WHERE id = ?`;

    connection.query(q, [bill_no, bill_amount, due_date, status, fine, bill_deposit_date || null, id], (err, result) => {
        if (err) throw err;
        res.redirect(`/mess/${id}`);
    });
});

// // Record payment
// router.post('/:id/payment', (req, res) => {
//     const { id } = req.params;
//     const { amount } = req.body;
//     const q = 'UPDATE mess_accounts SET dues = dues - ? WHERE id = ?';
//     connection.query(q, [amount, id], (err, result) => {
//         if (err) throw err;
//         res.redirect(`/mess/${id}`);
//     });
// });

// Delete mess account
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const q = 'DELETE FROM mess_accounts WHERE id = ?';
    connection.query(q, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/mess');
    });
});

module.exports = router;
