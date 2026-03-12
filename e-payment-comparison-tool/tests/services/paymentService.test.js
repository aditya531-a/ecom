const paymentService = require('../../src/services/paymentService');

describe('PaymentService', () => {
    let service;

    beforeEach(() => {
        service = new paymentService();
    });

    test('should fetch payment methods', async () => {
        const methods = await service.getPaymentMethods();
        expect(methods).toBeDefined();
        expect(Array.isArray(methods)).toBe(true);
    });

    test('should fetch payment method details', async () => {
        const methodDetails = await service.getPaymentMethodDetails('UPI');
        expect(methodDetails).toBeDefined();
        expect(methodDetails.name).toBe('UPI');
    });

    test('should handle non-existent payment method', async () => {
        await expect(service.getPaymentMethodDetails('NonExistent')).rejects.toThrow('Payment method not found');
    });

    test('should compare payment methods', async () => {
        const comparison = await service.comparePaymentMethods(['UPI', 'Credit Card']);
        expect(comparison).toBeDefined();
        expect(comparison.length).toBe(2);
    });
});