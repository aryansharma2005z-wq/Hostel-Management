require('dotenv').config();
const express = require('express');
const app = express();
const path = require("path");
const methodOverride = require('method-override');
const expressLayouts = require('express-ejs-layouts');

let port = 8080;

// Database connection
const mysql = require("mysql2");
const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'hostelmanagement',
    password:process.env.DB_PASSWORD
});

// Connect to database
connection.connect((err) => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to database');
});

// Middleware setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.use(expressLayouts);
app.set('layout', 'layouts/main');
app.use(express.static(path.join(__dirname, "/public")));
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(methodOverride('_method'));

// Import routes
const routes = require('./routes');

// Use routes
app.use('/', routes);

// Home route
app.get('/', (req, res) => {
    res.render('index');
});

// Start server
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});