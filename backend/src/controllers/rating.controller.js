const { Rating } = require('../models');
const { v4: uuidv4 } = require('uuid');

exports.submitRating = async (req, res) => {
  try {
    const { store_id, rating, comment } = req.body;
    const user_id = req.user.id;
    if (!store_id || !rating) return res.status(400).json({ message: 'store_id and rating required' });

    const existing = await Rating.findOne({ where: { user_id, store_id } });
    if (existing) {
      existing.rating = rating;
      if (comment !== undefined) existing.comment = comment;
      await existing.save();
      return res.json({ message: 'Rating updated', rating: existing });
    }

    const created = await Rating.create({ id: uuidv4(), user_id, store_id, rating, comment });
    return res.json({ message: 'Rating created', rating: created });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};

exports.getRatersForStore = async (req, res) => {
  try {
    const storeId = req.params.id;
    const rows = await Rating.findAll({ where: { store_id: storeId }, include: [{ model: require('../models').User, attributes: ['id','name','email','address'] }], order: [['created_at','DESC']] });
    res.json(rows);
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }); }
};
