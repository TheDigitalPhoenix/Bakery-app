const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema(
    {
        userId: {type: String, default: 'guest'},
        productId: {type: mongoose.Schema.Types.ObjectId, ref: 'Product'},
        name: { type: String },
        price: { type: Number, required: true, default: 100},
        quantity: {type: Number, required: true, default: 1},
        img: { type: String }
    },
    {timestamps: true}
);

const Cart = mongoose.model('cart', cartSchema);
module.exports = Cart;