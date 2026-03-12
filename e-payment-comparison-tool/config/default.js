module.exports = {
    app: {
        port: process.env.PORT || 3000,
        env: process.env.NODE_ENV || 'development',
    },
    payment: {
        apiKey: process.env.PAYMENT_API_KEY || 'your_api_key_here',
        timeout: process.env.PAYMENT_TIMEOUT || 5000,
    },
    database: {
        uri: process.env.DATABASE_URI || 'mongodb://localhost:27017/e-payment-comparison',
    },
    logging: {
        level: process.env.LOG_LEVEL || 'info',
    },
};