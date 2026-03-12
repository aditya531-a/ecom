class PaymentController {
    constructor(paymentService) {
        this.paymentService = paymentService;
    }

    async getPaymentMethods(req, res) {
        try {
            const paymentMethods = await this.paymentService.fetchPaymentMethods();
            res.status(200).json(paymentMethods);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching payment methods', error });
        }
    }

    async getPaymentMethodDetails(req, res) {
        const { id } = req.params;
        try {
            const paymentMethod = await this.paymentService.fetchPaymentMethodDetails(id);
            if (!paymentMethod) {
                return res.status(404).json({ message: 'Payment method not found' });
            }
            res.status(200).json(paymentMethod);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching payment method details', error });
        }
    }
}

export default PaymentController;