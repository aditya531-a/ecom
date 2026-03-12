const express = require('express');
const paymentData = require('../data/paymentMethods.json');

const setPaymentRoutes = (app) => {
    const router = express.Router();

    // GET all payment methods
    router.get('/payment-methods', (req, res) => {
        res.json({ success: true, data: paymentData.paymentMethods });
    });

    // GET a single payment method by id
    router.get('/payment-methods/:id', (req, res) => {
        const method = paymentData.paymentMethods.find(m => m.id === req.params.id);
        if (!method) {
            return res.status(404).json({ success: false, message: 'Payment method not found' });
        }
        res.json({ success: true, data: method });
    });

    app.use('/api', router);
};

module.exports = { setPaymentRoutes };