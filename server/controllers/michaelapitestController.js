const Product = require('../models/Product');
const { generateToken } = require('../middleware/auth');

exports.getToken = (req, res) => {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: 'username required' });
    res.json({ token: generateToken({ username }) });
};


exports.getStats = async (req, res) => {
    try {
        const totalListings = await Product.countDocuments();
        const [bids] = await Product.aggregate([
            { $unwind: '$bids' },
            {
                $group: {
                    _id: null,
                    highestBid: { $max: '$bids.amount' },
                    bidCount: { $sum: 1 },
                    averageBid: { $avg: '$bids.amount' }
                }
            }
        ]);
        res.json({
            totalListings,
            highestBid: bids?.highestBid ?? 0,
            bidCount: bids?.bidCount ?? 0,
            averageBid: bids?.averageBid ?? 0
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getProductStats = async (req, res) => {
    try {
        const rows = await Product.aggregate([
            {
                $project: {
                    title: 1,
                    bidCount: { $size: '$bids' },
                    topBid: { $max: '$bids.amount' }
                }
            },
            { $sort: { topBid: -1 } }
        ]);
        res.json({ requestedBy: req.user.username, products: rows });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};