const { Store, Rating } = require('../models');
const { v4: uuidv4 } = require('uuid');
const { Op, fn, col } = require('sequelize');

exports.createStore = async (req, res) => {
  try {
    const { name, email, address, owner_user_id } = req.body;
    const store = await Store.create({ id: uuidv4(), name, email, address, owner_user_id });
    res.json({ message: 'Store created', store });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};

exports.listStores = async (req, res) => {
  try {
    const { page=1, limit=20, sort='name', order='ASC', name, address } = req.query;
    const where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const userId = req.user?.id || null;

    const stores = await Store.findAndCountAll({ where, order: [[sort, order]], limit: parseInt(limit), offset: (page-1)*limit });

    const storeIds = stores.rows.map(s => s.id);
    const avgs = {};
    if (storeIds.length) {
      const avgRows = await Rating.findAll({ attributes: ['store_id', [fn('AVG', col('rating')), 'avg_rating']], where: { store_id: storeIds }, group: ['store_id'] });
      avgRows.forEach(r => { avgs[r.store_id] = parseFloat(r.get('avg_rating')); });
    }

    const userRatings = {};
    if (userId && storeIds.length) {
      const urs = await Rating.findAll({ where: { store_id: storeIds, user_id: userId } });
      urs.forEach(u => { userRatings[u.store_id] = u.rating; });
    }

    const rows = stores.rows.map(s => ({ id: s.id, name: s.name, email: s.email, address: s.address, average_rating: avgs[s.id] || 0, user_rating: userRatings[s.id] || null }));
    res.json({ total: stores.count, rows });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};

exports.getStoreDetails = async (req, res) => {
  try {
    const id = req.params.id;
    const store = await Store.findByPk(id);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const avg = await Rating.findAll({ where: { store_id: id }, attributes: [[fn('AVG', col('rating')), 'avg_rating'], [fn('COUNT', col('id')), 'count']] });
    const average_rating = avg && avg[0] ? parseFloat(avg[0].get('avg_rating')) || 0 : 0;
    res.json({ store: { id: store.id, name: store.name, email: store.email, address: store.address, average_rating } });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
