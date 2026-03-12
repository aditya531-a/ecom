const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const { setPaymentRoutes } = require('./routes/paymentRoutes');
const { setComparisonRoutes } = require('./routes/comparisonRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '..', 'public')));

// Page routes (EJS rendered)
const paymentData = require('./data/paymentMethods.json');

app.get('/', (req, res) => {
    res.render('index', { paymentMethods: paymentData.paymentMethods });
});

app.get('/compare', (req, res) => {
    res.render('compare', { paymentMethods: paymentData.paymentMethods });
});

app.get('/details/:id', (req, res) => {
    const method = paymentData.paymentMethods.find(m => m.id === req.params.id);
    if (!method) return res.status(404).render('index', { paymentMethods: paymentData.paymentMethods });
    res.render('details', { paymentMethod: method, allMethods: paymentData.paymentMethods });
});

// API routes
setPaymentRoutes(app);
setComparisonRoutes(app);

// Error handling middleware
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});