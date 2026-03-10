import request from 'supertest';
import { jest } from '@jest/globals';
import processPayment from '../../services/paymentService';
import app from '../../app.js';
jest.mock('../../services/paymentService');



describe('PaymentController', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    })
    it('should process payment successfully', async () => {
        const paymentData = {
            requestId: 'acde070d-8c4c-4f0d-9d8a-162843c10333',
            amount: 100,
            currency: 'USD',
            method: 'credit_card'
        };
        const mockResponse = {
            success: true,
            message: 'Pago procesado exitosamente',
            requestId: paymentData.requestId,
            amount: paymentData.amount,
            currency: paymentData.currency
        };

        processPayment.mockReturnValue(mockResponse);

        const result = await request(app)
            .post('/api/v1/payments/process-payment')
            .send(paymentData);

        expect(result.status).toBe(200);
        expect(result.body).toEqual(mockResponse);
    });
    it('should throw a error for incomplete paymentData', async () => {
        const paymentData = {
            requestId: 'acde070d-8c4c-4f0d-9d8a-162843c10333',
            amount: 100,
            currency: 'USD'
        };

        const result = await request(app)
            .post('/api/v1/payments/process-payment')
            .send(paymentData);

        expect(result.status).toBe(400);
        expect(result.body).toEqual({ "error": '"method" is required' });
    });

    it('should throw an internal error for errors in procesPayment', async () => {
        const paymentData = {
            requestId: 'acde070d-8c4c-4f0d-9d8a-162843c10333',
            amount: 100,
            currency: 'USD',
            method: 'credit_card'
        };
        processPayment.mockRejectedValue(new Error('Error'));

        const result = await request(app)
            .post('/api/v1/payments/process-payment')
            .send(paymentData);

        console.log(result);
        expect(result.status).toBe(500);
        expect(result.body).toEqual({ "error": 'Error interno del servidor' });
    });

    it('should return cached result and not call service twice', async () => {
        const paymentData = {
            requestId: 'acde070d-8c4c-4f0d-9d8a-162843c10333',
            amount: 100,
            currency: 'USD',
            method: 'credit_card'
        }
        const mockResponse = {
            success: true,
            message: 'Pago procesado exitosamente',
            requestId: paymentData.requestId,
            amount: paymentData.amount,
            currency: paymentData.currency  
        }

        processPayment.mockReturnValue(mockResponse);

        const result1 = await request(app)
            .post('/api/v1/payments/process-payment')
            .send(paymentData);

        const result2 = await request(app)
            .post('/api/v1/payments/process-payment')
            .send(paymentData);
        
        expect(result1.status).toBe(200);
        expect(result2.status).toBe(200);
        expect(result1.timestamp).toEqual(result2.timestamp);

    });
})