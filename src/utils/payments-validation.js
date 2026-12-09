import Joi from 'joi'

export const paymentSchema = Joi.object({
    student_id: Joi.number().positive().required(),
    course_id: Joi.number().positive().required(),
    category_id: Joi.number().positive().required(),
    cost: Joi.number().positive().required(),
    type: Joi.string().required(),
})