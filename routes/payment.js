import express from 'express';
import handlePayment  from '../controllers/paymentController.js';
const router = express.Router();

router.post('/process-payment',handlePayment)

export default router;