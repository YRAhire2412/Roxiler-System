const express = require('express');
const router = express.Router();
const store = require('../controllers/store.controller');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

router.post('/', auth, role('admin'), store.createStore);
router.get('/', auth, store.listStores);
router.get('/:id', auth, store.getStoreDetails);

module.exports = router;
