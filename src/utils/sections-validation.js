import Joi from 'joi'
export const createSection = Joi.object({
    name: Joi.string().min(3).required(),
    id: Joi.number().positive().required()
})

export const updateSection = Joi.object({
    name: Joi.string().min(3),
    id: Joi.number().positive()
})