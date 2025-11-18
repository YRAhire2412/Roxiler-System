const { User, Store, Rating } = require('../models');
const { v4: uuidv4 } = require('uuid');

exports.dashboard = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};

exports.createUser = async (req, res) => {
  try {
    const { name, email, address, password, role } = req.body;
    const bcrypt = require('bcryptjs');
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ id: uuidv4(), name, email, address, password: hash, role });
    res.json({ message: 'User created', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};

exports.listUsers = async (req, res) => {
  try {
    const { page=1, limit=20, sort='name', order='ASC', name, email, address, role } = req.query;
    const where = {};
    const { Op } = require('sequelize');
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };
    if (role) where.role = role;

    const users = await User.findAndCountAll({ where, order: [[sort, order]], limit: parseInt(limit), offset: (page - 1) * limit, attributes: ['id','name','email','address','role'] });
    res.json({ total: users.count, rows: users.rows });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
