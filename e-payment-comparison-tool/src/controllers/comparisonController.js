class ComparisonController {
    constructor(paymentService) {
        this.paymentService = paymentService;
    }

    comparePaymentMethods(req, res) {
        const { method1, method2 } = req.body;

        const paymentMethods = this.paymentService.getPaymentMethods();
        const method1Data = paymentMethods.find(method => method.name === method1);
        const method2Data = paymentMethods.find(method => method.name === method2);

        if (!method1Data || !method2Data) {
            return res.status(404).json({ error: 'Payment method not found' });
        }

        const comparisonResult = {
            method1: {
                name: method1Data.name,
                fees: method1Data.fees,
                transactionSpeed: method1Data.transactionSpeed,
                availability: method1Data.availability,
            },
            method2: {
                name: method2Data.name,
                fees: method2Data.fees,
                transactionSpeed: method2Data.transactionSpeed,
                availability: method2Data.availability,
            },
        };

        return res.json(comparisonResult);
    }

    getComparisonDetails(req, res) {
        const { methodName } = req.params;

        const paymentMethods = this.paymentService.getPaymentMethods();
        const methodData = paymentMethods.find(method => method.name === methodName);

        if (!methodData) {
            return res.status(404).json({ error: 'Payment method not found' });
        }

        return res.json(methodData);
    }
}

module.exports = ComparisonController;