import validatePaymentBody from "../validators/paymentSchema.js";
import processPayment from "../services/paymentService.js"


const handlePayment = async (req, res) => {
    try {
        const paymentData = req.body;
        const { error } = validatePaymentBody(paymentData);
        if (error) {
            return res.status(400).json({ error: error.details[0].message });
        }
        const result = await processPayment(paymentData);
        return res.status(200).json(result);
    } catch (error) {
        
        return res.status(500).json({ error: 'Error interno del servidor' });
    }

}

export default handlePayment;