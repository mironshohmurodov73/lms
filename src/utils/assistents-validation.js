import Joi from 'joi'

export const assistentSchema = Joi.object({
    fullname: Joi.string().min(3).required(),
    phone: Joi.string().pattern(/^998(33|50|55|77|88|90|91|93|94|95|97|98|99|20|71)\d{7}$/).required(),
    course_id: Joi.number().positive().required(),
    password: Joi.string().min(6).required()
})

export const assistentDataSchema = Joi.object({
    id: Joi.number().positive().required(),
    fullname: Joi.string().min(3),
    phone: Joi.string().pattern(/^998(33|50|55|77|88|90|91|93|94|95|97|98|99|20|71)\d{7}$/),
    course_id: Joi.number().positive(),
    password: Joi.string().min(6)
})