const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema(
  {
    description: { type: String, required: true },
    category: { type: String, required: true },
    image: { type: String,},
    currentPrice: { type: Number, required: true }, // replaces or maps to price
    oldPrice: { type: Number },
    discountPercentage: { type: Number, default: 0 },
    progressPercent: { type: Number, default: 0},
    stockLeft: { type: Number, required: true, default: 0 },
    totalStock: { type: Number, required: true, default: 0 },
    ratingStars: { type: String, default: '★★★★★' },
    ratingCount: { type: Number, default: 0 },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

const Offer = mongoose.model('offers', offerSchema);
module.exports = Offer;