import Joi from 'joi'

export const studentIdSchema = Joi.object({
    student_id: Joi.number().positive().required()
})