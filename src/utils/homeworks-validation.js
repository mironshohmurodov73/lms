import Joi from 'joi'

export const homeworkSchema = Joi.object({
    lesson_id: Joi.number().positive().required(),
    task: Joi.string().min(4).required()
})

export const updateHomeworkSchema = Joi.object({
    id: Joi.number().positive().required(),
    task: Joi.string().min(4)
})

export const homeworkIdSchema =  Joi.object({
    id: Joi.number().positive().required()
})