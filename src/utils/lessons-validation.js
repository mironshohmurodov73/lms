import Joi from 'joi'

export const lessonSchema = Joi.object({
    section_id: Joi.number().positive().required(),
    name: Joi.string().min(3).required(),
    description: Joi.string(),
})

export const lessonUpdateSchema = Joi.object({
    id: Joi.number().positive().required(),
    name: Joi.string().min(3),
    description: Joi.string()
})