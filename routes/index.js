const express = require('express');
const router = express.Router();

// Import route modules
const hostelRoutes = require('./hostels');
const wardenRoutes = require('./wardens');
const studentRoutes = require('./students');
const attendantRoutes = require('./attendants');
const roomRoutes = require('./rooms');
const messRoutes = require('./mess');

// Use route modules
router.use('/hostels', hostelRoutes);
router.use('/wardens', wardenRoutes);
router.use('/students', studentRoutes);
router.use('/attendants', attendantRoutes);
router.use('/rooms', roomRoutes);
router.use('/mess', messRoutes);

module.exports = router;
