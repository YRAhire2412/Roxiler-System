const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/auth.controller');
const { signup, login } = require('../validators/user.validator');

function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
  };
}

router.post('/signup', validate(signup), authCtrl.signup);
router.post('/login', validate(login), authCtrl.login);

module.exports = router;
