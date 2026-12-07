import pool from '../config/db.js'
import path from 'path'
import fs from 'fs'
import { ConflictError, ForbiddenError, InternalServerError, NotFoundError } from '../utils/error.js'
class HomeworkServices {
    async createHomework(req, next) {
        try {
            const { lesson_id, task } = req.body
            const { file } = req.files || {}
            const teacherId = req.user.id
            let filename
            const excistHomework = await pool.query('select * from homeworks where lesson_id=$1', [lesson_id])
            if(excistHomework.rows.length) {
                return next(new ConflictError(409, 'Homework already found in this lesson!'))
            }
            const permission = await pool.query(`
                select * from lessons l     
                inner join sections s on l.section_id = s.id
                inner join courses c on s.course_id = c.id
                where l.id=$1 and c.teacher_id=$2  
            `, [lesson_id, teacherId])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot add homework to others lesson!'))
            }
            if(file) {
                filename = Date.now() + path.extname(file.name)
                file.mv(path.join(process.cwd(), 'src', 'uploads', 'homeworks', filename), err => {
                    if (err) {
                        console.log(err)
                    }
                })
            }
            await pool.query('insert into homeworks(lesson_id, task, file) values($1, $2, $3)', [lesson_id , task, filename])
            
            return {
                status: 201,
                message: 'Homework created!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getHomeworksAll(req, next) {
        try{
            const homework = await pool.query('select h.id, h.task, h.file, l.name as lesson, s.name as section, c.name as course, t.fullname as teacher from homeworks h inner join lessons l on h.lesson_id=l.id inner join sections s on l.section_id=s.id inner join courses c on s.course_id = c.id inner join teachers t on c.teacher_id = t.id')
            if(!homework.rows.length){
                return {
                    status: 200,
                    message: 'Homeworks are empty!'
                }
            }
            return {
                status:200,
                data: homework.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMyHomework(req, next) {
        try {
            const teacherId = req.user.id
            const permission = await pool.query('select h.id, h.task, h.file, l.name as lesson, s.name as section from homeworks h inner join lessons l on h.lesson_id=l.id inner join sections s on l.section_id=s.id inner join courses c on s.course_id = c.id inner join teachers t on c.teacher_id = t.id where c.teacher_id=$1', [teacherId])
            if(!permission.rows.length) {
                return next(new NotFoundError(404, 'Homework not found with this teacher!'))
            }
            return {
                status: 200,
                data: permission.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateHomework(req, next) {
        try {
            const { id, task } = req.body 
            const { file } = req.files || {}
            const teacherId = req.user.id
            let filename
            let link
            const excistHomework = await pool.query('select * from homeworks where id=$1', [id])
            if(!excistHomework.rows.length) {
                return next(new NotFoundError(404, 'Homework not found with this id!'))
            }
            const permission = await pool.query(`
                select * from homeworks h 
                inner join lessons l on h.lesson_id=l.id
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id=c.id
                inner join teachers t on c.teacher_id=t.id
                where h.id=$1 and c.teacher_id=$2
            `, [id, teacherId])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot update others homeworks!'))
            }
            if(file) {
                filename = Date.now() + path.extname(file.name)
                link = '/uploads/homeworks/' + filename
                file.mv(path.join(process.cwd(), 'src', 'uploads', 'homeworks', filename), err => {
                if(err) {
                    console.log(err)
                }
            })
            }
            await pool.query('update homeworks set task=coalesce($1, task), file=coalesce($2, file) where id=$3', [task, link, id])
            
            return {
                status: 200,
                message: 'Homework updated!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteHomework(req, next) {
        try {
            const { id } = req.body
            const teacherId = req.user.id
            const excistHomework = await pool.query('select * from homeworks where id=$1', [id])
            if(!excistHomework.rows.length) {
                return next(new NotFoundError(404, 'Homework not found with this id!'))
            }
            const permission = await pool.query(`
                select * from homeworks h 
                inner join lessons l on h.lesson_id=l.id
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id=c.id
                inner join teachers t on c.teacher_id=t.id
                where h.id=$1 and c.teacher_id=$2
            `, [id, teacherId])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot delete others homeworks!'))
            }
            await pool.query('delete from homeworks where id=$1' , [id])
            return {
                status: 200,
                message: 'Homework deleted!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        } 
    }
}

const homeworkServices = new HomeworkServices()
export default homeworkServices