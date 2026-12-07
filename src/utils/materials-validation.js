import Joi from 'joi'

export const materialSchema = Joi.object({
    lesson_id: Joi.number().positive().required(),
    description: Joi.string().min(4),
})

export const updateMaterialSchema = Joi.object({
    id: Joi.number().positive().required(),
    description: Joi.string().min(4),   
})

export const materialIdSchema =  Joi.object({
    id: Joi.number().positive().required()
})