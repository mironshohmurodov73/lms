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