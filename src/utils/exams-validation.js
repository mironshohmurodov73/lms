import Joi from 'joi'

export const examSchema = Joi.object({
    lesson_id: Joi.number().positive().required(),
    question: Joi.string().min(10).required(),
    variant_a: Joi.string().required(),
    variant_b: Joi.string().required(),
    variant_c: Joi.string().required(),
    variant_d: Joi.string().required(),
    correct_answer: Joi.string().uppercase().valid('A', 'B', 'C', 'D').required()
})

export const updateExamSchema = Joi.object({
    id: Joi.number().positive().required(),
    question: Joi.string().min(10),
    variant_a: Joi.string(),
    variant_b: Joi.string(),
    variant_c: Joi.string(),
    variant_d: Joi.string(),
    correct_answer: Joi.string().uppercase().valid('A', 'B', 'C', 'D').required()
})

export const examIdSchema =  Joi.object({
    id: Joi.number().positive().required()
})