const Property = require('../models/Property');

const PropertyRepository = {
  async create(data) {
    return Property.create(data);
  },

  async findById(id) {
    return Property.findById(id);
  },

  async findPublicFeed(filter, { skip, limit, sort }) {
    const [items, total] = await Promise.all([
      Property.find(filter)
        .populate('owner', 'username email avatarUrl')
        .sort(sort)
        .skip(skip)
        .limit(limit),
      Property.countDocuments(filter),
    ]);
    return { items, total };
  },

  async findByOwner(ownerId) {
    return Property.find({ owner: ownerId }).sort({ createdAt: -1 });
  },

  async updateById(id, updates) {
    return Property.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
  },

  async deleteById(id) {
    return Property.findByIdAndDelete(id);
  },
};

module.exports = PropertyRepository;
