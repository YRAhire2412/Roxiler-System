const express = require('express');
const router = express.Router();
const rating = require('../controllers/rating.controller');
const auth = require('../middlewares/auth');

router.post('/', auth, rating.submitRating);
router.get('/store/:id/raters', auth, rating.getRatersForStore);

module.exports = router;
