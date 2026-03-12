const express = require('express');
const paymentData = require('../data/paymentMethods.json');

const setComparisonRoutes = (app) => {
    const router = express.Router();

    // GET compare — accepts ?methods=upi,credit-card
    router.get('/compare', (req, res) => {
        const methodIds = req.query.methods ? req.query.methods.split(',') : [];

        if (methodIds.length < 2) {
            return res.status(400).json({
                success: false,
                message: 'Please provide at least 2 payment method IDs to compare (e.g., ?methods=upi,credit-card)'
            });
        }

        const results = paymentData.paymentMethods.filter(m => methodIds.includes(m.id));

        if (results.length < 2) {
            return res.status(404).json({
                success: false,
                message: 'One or more payment methods not found'
            });
        }

        res.json({ success: true, data: results });
    });

    // POST compare — accepts { methods: ["upi", "credit-card"] }
    router.post('/compare', (req, res) => {
        const methodIds = req.body.methods || [];

        if (methodIds.length < 2) {
            return res.status(400).json({
                success: false,
                message: 'Please provide at least 2 payment method IDs to compare'
            });
        }

        const results = paymentData.paymentMethods.filter(m => methodIds.includes(m.id));

        if (results.length < 2) {
            return res.status(404).json({
                success: false,
                message: 'One or more payment methods not found'
            });
        }

        res.json({ success: true, data: results });
    });

    app.use('/api/comparison', router);
};

module.exports = { setComparisonRoutes };