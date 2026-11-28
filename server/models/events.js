const mongoose = require('mongoose')

const eventOrderSchema = new mongoose.Schema(
    {
        customerName: {type: String, required: true, trim: true},
        eventType: {type: String, required: true, enum: ['Wedding', 'Birthday', 'Anniversary', 'Corporate Event', 'Other']},
        eventDate: {type: Date, required: true},
        phone: {type: String, required: true},
        email: {type: String, required: true, lowercase: true},
        guestSize: {type: String, trim: true},
        additionalDetails: {type: String, trim: true},
        status: {type: String, default: 'Pending', enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled']},
    },
    {timestamps: true}
);

const EventOrder = mongoose.model('event', eventOrderSchema);
module.exports = EventOrder;