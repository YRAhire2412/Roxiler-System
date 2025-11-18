const express = require('express');
const router = express.Router();
const admin = require('../controllers/admin.controller');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

router.get('/dashboard', auth, role('admin'), admin.dashboard);
router.post('/users', auth, role('admin'), admin.createUser);
router.get('/users', auth, role('admin'), admin.listUsers);

module.exports = router;
