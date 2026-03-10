import Joi from "joi";

const paymentSchema = Joi.object({
    requestId: Joi.string().uuid().required(),
    amount: Joi.number().positive().required(),
    currency: Joi.string().length(3).uppercase().required(),
    method: Joi.string().valid('credit_card', 'debit_card', 'paypal').required(),
})

const validatePaymentBody = (data) =>{
    return paymentSchema.validate(data);
}

export default validatePaymentBody;