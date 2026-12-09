import Joi from 'joi'
export const courseSchema = Joi.object({
    name: Joi.string().min(6).required(),
    description: Joi.string().required(),
    level: Joi.string().required(),
    cost: Joi.number().positive().required(),
    category_id: Joi.number().positive().required()
})

export const courseDataSchema = Joi.object({
    name: Joi.string().min(6),
    description: Joi.string(),
    level: Joi.string(),
    cost: Joi.number().positive(),
    category_id: Joi.number().positive()
})

export const buyTokenCourse = Joi.object({
    course_id: Joi.number().positive().required(),
    cost: Joi.number().positive().required()
})

export const buyCourse = Joi.object({
    course_id: Joi.number().positive().required(),
    cost: Joi.number().positive().required(),
    fullname: Joi.string().min(6).required(),
    phone: Joi.string().pattern(/^998(33|50|55|77|88|90|91|93|94|95|97|98|99|20|71)\d{7}$/).required(),
    password: Joi.string().min(6).required()
})

export const idSchema = Joi.object({
    category_id: Joi.number().positive()
})

export const courseIdSchema = Joi.object({
    course_id: Joi.number().positive().required()
})