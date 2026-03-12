exports.PaymentService = class PaymentService {
    constructor(paymentData) {
        this.paymentData = paymentData;
    }

    getPaymentMethods() {
        return this.paymentData;
    }

    getPaymentMethodByName(name) {
        return this.paymentData.find(method => method.name.toLowerCase() === name.toLowerCase());
    }

    comparePaymentMethods(method1, method2) {
        const methodData1 = this.getPaymentMethodByName(method1);
        const methodData2 = this.getPaymentMethodByName(method2);

        if (!methodData1 || !methodData2) {
            throw new Error('One or both payment methods not found');
        }

        return {
            method1: {
                name: methodData1.name,
                fees: methodData1.fees,
                transactionSpeed: methodData1.transactionSpeed,
                availability: methodData1.availability
            },
            method2: {
                name: methodData2.name,
                fees: methodData2.fees,
                transactionSpeed: methodData2.transactionSpeed,
                availability: methodData2.availability
            }
        };
    }
};