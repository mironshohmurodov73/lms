import { adminScheme } from "../utils/admins-validation.js";
import { checkFile } from "../utils/admins-validation.js";
import { teacherScheme } from "../utils/teachers-validation.js";
import { assistentDataSchema, assistentSchema } from "../utils/assistents-validation.js";
import { categorySchema } from "../utils/categories.js";
import { buyCourse, buyTokenCourse, idSchema, courseDataSchema, courseSchema, courseIdSchema } from "../utils/courses-validation.js";
import pool from "../config/db.js";
import { createSection, updateSection } from "../utils/sections-validation.js";
import { lessonSchema, lessonUpdateSchema } from "../utils/lessons-validation.js";
import { loginSchema } from "../utils/login-validation.js";
import { materialIdSchema, materialSchema, updateMaterialSchema } from "../utils/materials-validation.js";
import { homeworkIdSchema, homeworkSchema, updateHomeworkSchema } from "../utils/homeworks-validation.js";
import { examIdSchema, examSchema, updateExamSchema } from "../utils/exams-validation.js";
import { registerSchema } from "../utils/register-validation.js";
import { studentIdSchema } from "../utils/students-validation.js";
import { BadRequestError, InternalServerError } from "../utils/error.js";
import JWT from 'jsonwebtoken'
import { paymentSchema } from "../utils/payments-validation.js";
export default {
    createAdmin: (req, res, next) => {
        const { error } = adminScheme.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        next()
    },

    checkId: (tableName) => {
        return async (req, res, next) => {
            const { id } = req.params
            const excistData = await pool.query(`select * from ${tableName} where id=$1`, [id])
            if(!excistData.rows.length) {
                return res.status(404).json({
                    status: 404,
                    message: `${tableName} undefined with this id!`
                })
            }

            next()
        }
    },

    checkData: async (req, res, next) => {
        let { fullname, phone, password } = req.body || {}
        const { photo } = req.files || {}
        if (!fullname && !phone && !password && !photo) {
            return res.status(400).json({
                status: 400,
                message: 'Nothing shared!'
            })
        }
        const fullnameError = adminScheme.extract('fullname').validate(fullname).error
        const phoneError = adminScheme.extract('phone').validate(phone).error
        const passwordError = adminScheme.extract('password').validate(password).error
        if (fullname && fullnameError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Fullname' + fullnameError.message
            })
        }

        if (phone && phoneError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Phone' + phoneError.message
             })
        }

        if (password && passwordError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Password' + passwordError.message
            })
        }
        
        if(photo && !checkFile(photo)) {
            return res.status(415).json({
                status: 415,
                message: 'Unsupported media type!'
            })
        }        
        next()
    },

    createTeacher: (req, res, next) => {
        const { error } = teacherScheme.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        
        next()
    },

    checkTeacherData: (req, res, next) => {
        const {fullname, phone, password, experience, 
            job, site, description, facebook, telegram, 
            linkedIn, instagram, gitHub } = req.body || {}
        const { photo} = req.files || {}
        if (!fullname && !phone && !password && !photo && !experience && !job && !site && !description && !facebook && !telegram && !linkedIn && !instagram && !gitHub) {
            return res.status(400).json({
                status: 400,
                message: 'Nothing shared!'
            })
        }
        const fullnameError = teacherScheme.extract('fullname').validate(fullname).error
        const phoneError = teacherScheme.extract('phone').validate(phone).error
        const passwordError = teacherScheme.extract('password').validate(password).error
        const experienceError = teacherScheme.extract('experience').validate(experience).error
        const jobError = teacherScheme.extract('job').validate(job).error
        const siteError = teacherScheme.extract('site').validate(site).error
        const descriptionError = teacherScheme.extract('description').validate(description).error
        const facebookError = teacherScheme.extract('facebook').validate(facebook).error
        const telegramError = teacherScheme.extract('telegram').validate(telegram).error
        const linkedInError = teacherScheme.extract('linkedIn').validate(linkedIn).error
        const instagramError = teacherScheme.extract('instagram').validate(instagram).error
        const gitHubError = teacherScheme.extract('gitHub').validate(gitHub).error
        
         if (fullname && fullnameError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Fullname' + fullnameError.message
            })
        }

        if (phone && phoneError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Phone' + phoneError.message
             })
        }

        if (password && passwordError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Password' + passwordError.message
            })
        }
        
        if (experience && experienceError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Experience' + experienceError.message
            })
        }

        if (job && jobError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Job' + jobError.message
            })
        }

        if (site && siteError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Site' + siteError.message
            })
        }

        if (description && descriptionError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Description' + descriptionError.message
            })
        }

        if (facebook && facebookError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Facebook' + facebookError.message
            })
        }

        if (telegram && telegramError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Telegram' + telegramError.message
            })
        }

        if (linkedIn && linkedInError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Linked In' + linkedInError.message
            })
        }

        if (instagram && instagramError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Instagram' + instagramError.message
            })
        }

        if (gitHub && gitHubError) {
            return res.status(400).json({ 
                status: 400,
                message: 'Git Hub' + gitHubError.message
            })
        }

        if(photo && !checkFile(photo)) {
            return res.status(415).json({
                status: 415,
                message: 'Unsupported media type!'
            })
        } 

        next()
    },

    createAssistent: (req, res, next) => {
        const { error } = assistentSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        

        next()
    },

    checkCategory: (req, res, next) => {
        const { error } = categorySchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }

        next()
    },

    checkCourses: (req, res, next) => {
        const { banner } = req.files || {}
        const { error } = courseSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        if (!banner) {
            return res.status(400).json({
                status: 400,
                message: 'Banner required!'
            })
        }
        if(banner && !checkFile(banner)) {
            return res.status(415).json({
                status: 415,
                message: 'Unsupported media type!'
            })
        } 

        next()
    },

    checkCategoryId: (req, res, next) => {
        const { category_id } = req.query || {}
        if(category_id) {
            const { error } = idSchema.validate(req.body)
            if(error) {
                return res.status(400).json({
                    status: 400,
                    message: error.message
                })
            }
            next()
        }else {
            next()
        }
    },

    checkCourseId: (req, res, next) => {
        const { error } = courseIdSchema.validate(req.query)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
    },

    checkCoursesData: (req, res, next) =>{ 
        const { banner } = req.files || {}
        const { error } = courseDataSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        if(banner && !checkFile(banner)) {
            return res.status(415).json({
                status: 415,
                message: 'Unsupported media type!'
            })
        }
        
        next()
    },

    checkAssistentData: (req, res, next) => {
        const { photo } = req.files || {}
        const { error } = assistentDataSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        if(photo && !checkFile(photo)) {
            return res.status(415).json({
                status: 415,
                message: 'Unsupported media type!'
            })
        }
        next()
    },

    createSection: (req, res, next) => {
        const { error } = createSection.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkSection: (req, res, next) => {
        const { error } = updateSection.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    createLesson: (req, res, next) => {
        const { error } = lessonSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        } 
        next()
    },

    checkLesson: (req, res, next) => {
        const { error } = lessonUpdateSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkLogin: (req, res, next) => {
        const { error } = loginSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },
    
    createMaterial: (req, res, next) => {
        const { error } = materialSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkMaterial: (req, res, next) => {
        const { error } = updateMaterialSchema.validate(req.body)
        if( error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkIdMaterial: (req, res, next) => {
        const { error } = materialIdSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    createHomework: (req, res, next) => {
        const { error } = homeworkSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkHomework: (req, res, next) => {
        const { error } = updateHomeworkSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkIdHomework: (req, res, next) => {
        const { error } = homeworkIdSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        } 
        next()
    },

    createExam: (req, res, next) => {
        const { error } = examSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkExam: (req, res, next) => {
        const { error } = updateExamSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkIdExam: (req, res, next) => {
        const { error } = examIdSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    register: (req, res, next) => {
        const { error } = registerSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    checkStudentId: (req, res, next) => {
        const { error } = studentIdSchema.validate(req.body)
        if(error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    },

    buyCourses: (req, res, next) => {
        const { token } = req.headers
        if(token) {
            try {
                const user = JWT.verify(token, process.env.SECRET_KEY)
                req.user = user
            } catch (error) {
                if(error.name == 'JsonWebTokenError') {
                    return next(new BadRequestError(400, error))
                } else if (error.name == 'TokenExpiredError') {
                    return next(new BadRequestError(400, 'Token Expired!'))
                }
                else {
                    return next(new InternalServerError(500, error))
                }
            }


            const { error } = buyTokenCourse.validate(req.body)

            if (error) {
                return res.status(400).json({
                    status: 400,
                    message: error.message
                })
            }

            next()
            
        } else {
            const { error } = buyCourse.validate(req.body)
            if(error) {
                return res.status(400).json({
                    status: 400,
                    message: error.message
                })
            }
            next()
        }
    },

    createPayment: (req, res, next) => {
        const { error } = paymentSchema.validate(req.body)
        if (error) {
            return res.status(400).json({
                status: 400,
                message: error.message
            })
        }
        next()
    }
}

