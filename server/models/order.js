const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema(
    {
        customer: {type: String, required: true},
        phone: {type: String, required: true},
        senderName: {type: String, required: true},
        items: [
            {
                name: {type: String, required: true},
                quantity: {type: Number, required: true},
                price: {type: Number, required: true}
            }
        ],
        totalAmount: {type: Number, required: true},
        fulfillmentMethod: {type: String, enum: ['Pickup', 'Delivery', 'Pending', 'Fulfilled'], default: 'Pending'},
    },
    {timestamps: true}
);

const Order = mongoose.model('order', orderSchema);
module.exports = Order;