import Joi from 'joi'

export const registerSchema = Joi.object({
    fullname: Joi.string().min(6).required(),
    phone: Joi.string().pattern(/^998(33|50|55|77|88|90|91|93|94|95|97|98|99|20|71)\d{7}$/).required(),
    password: Joi.string().min(6).required()
})