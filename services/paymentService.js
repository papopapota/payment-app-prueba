const processedPayments = new Map();

const processPayment = (paymentData) => {
    const { requestId, amount, currency, paymentMethod } = paymentData;
    if (processedPayments.has(requestId)) {
        return processedPayments.get(requestId);
    }
    // Aquí iría la lógica para procesar el pago, como validar los datos, interactuar con una pasarela de pago, etc.
    // Por ahora, simplemente devolvemos un objeto de éxito simulado.
    
    processedPayments.set(requestId, { amount, currency, paymentMethod, status: 'processed' });

    return {
        success: true,
        message: 'Pago procesado exitosamente',
        requestId,
        amount,
        currency,
        timestamp: new Date().toISOString()
    };
}



export default processPayment ;