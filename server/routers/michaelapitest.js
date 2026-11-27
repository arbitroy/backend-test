const router = require('express').Router();
const { verifyToken } = require('../middleware/auth');
const c = require('../controllers/michaelapitestController');

router.post('/token', c.getToken);
router.get('/stats', c.getStats);
router.get('/stats/products', verifyToken, c.getProductStats);

module.exports = router;