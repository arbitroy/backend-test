const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    startingPrice: { type: Number, default: 0 },
    bids: [{
        amount: Number,
        bidder: String,
        placedAt: { type: Date, default: Date.now }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);