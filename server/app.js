const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ ok: true }));

// mount your router here later:
app.use('/api/michaelapitest', require('./routers/michaelapitest'));

module.exports = app;