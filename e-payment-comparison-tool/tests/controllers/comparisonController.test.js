const request = require('supertest');
const app = require('../../src/app');
const ComparisonController = require('../../src/controllers/comparisonController');

describe('ComparisonController', () => {
    let comparisonController;

    beforeAll(() => {
        comparisonController = new ComparisonController();
    });

    describe('comparePaymentMethods', () => {
        it('should return comparison data for valid payment methods', async () => {
            const response = await request(app)
                .get('/api/compare')
                .query({ methods: ['UPI', 'Credit Card'] });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('comparison');
            expect(response.body.comparison).toBeInstanceOf(Array);
            expect(response.body.comparison.length).toBeGreaterThan(0);
        });

        it('should return 400 for invalid payment methods', async () => {
            const response = await request(app)
                .get('/api/compare')
                .query({ methods: ['InvalidMethod'] });

            expect(response.status).toBe(400);
            expect(response.body).toHaveProperty('error');
        });
    });

    describe('getComparisonDetails', () => {
        it('should return detailed comparison for a specific method', async () => {
            const response = await request(app)
                .get('/api/compare/details')
                .query({ method: 'UPI' });

            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty('details');
            expect(response.body.details).toHaveProperty('name', 'UPI');
        });

        it('should return 404 for non-existent method details', async () => {
            const response = await request(app)
                .get('/api/compare/details')
                .query({ method: 'NonExistentMethod' });

            expect(response.status).toBe(404);
            expect(response.body).toHaveProperty('error');
        });
    });
});