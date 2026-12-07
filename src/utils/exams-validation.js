import Joi from 'joi'

export const examSchema = Joi.object({
    lesson_id: Joi.number().positive().required(),
    question: Joi.string().min(10).required(),
    variant_a: Joi.string().min(6).required(),
    variant_b: Joi.string().min(6).required(),
    variant_c: Joi.string().min(6).required(),
    variant_d: Joi.string().min(6).required(),
    correct_answer: Joi.string().min(1).max(1).required()
})

export const updateExamSchema = Joi.object({
    id: Joi.number().positive().required(),
    question: Joi.string().min(10),
    variant_a: Joi.string().min(6),
    variant_b: Joi.string().min(6),
    variant_c: Joi.string().min(6),
    variant_d: Joi.string().min(6),
    correct_answer: Joi.string().min(1).max(1)
})

export const examIdSchema =  Joi.object({
    id: Joi.number().positive().required()
})