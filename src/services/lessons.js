import pool from "../config/db.js"
import { ConflictError, ForbiddenError, InternalServerError, NotFoundError, UnsupportedMediaTypeError } from "../utils/error.js"
import path from 'path'
class LessonServices {
    async createLesson(req, next) {
        try {
            const { section_id, name, description } = req.body
            const { file } = req.files
            const teacherId = req.user.id
            const section = await pool.query('select * from sections where id=$1', [section_id])
            if(!section.rows.length) {
                return next(new NotFoundError(404, 'Section not found with this id!'))
            }
            const teacher = await pool.query('select * from sections s inner join courses c on s.course_id = c.id where s.id=$1', [section_id])
            if(teacher.rows[0].teacher_id != teacherId) { 
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            const excistLesson = await pool.query('select * from lessons where section_id=$1 and name=$2', [section_id, name])
            if(excistLesson.rows.length) {
                return next(new ConflictError(409, 'Lesson already excisted!'))
            }
            const allowType = ['.mp4', '.mov']
            if(!allowType.includes(path.extname(file.name))) {
                return next(new UnsupportedMediaTypeError(415, 'Invalid file!'))
            }
            let filename = Date.now() + path.extname(file.name)    
            let link = '/uploads/videos/' + filename
            await pool.query('insert into lessons(section_id, name, description, file) values($1, $2, $3, $4)', [section_id, name, description, link])
            file.mv(path.join(process.cwd(), 'src', 'uploads', 'videos', filename), err => {
                if(err) {
                    console.log(err)
                }
            })
            return {
                status: 201,
                message: 'Lesson created!'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMyLesson(req, next) {
        try {
            const teacherId = req.user.id
            const lesson = await pool.query(`
                select l.id, l.name, s.name as section, l.description, l.file, t.fullname as teacher from lessons l 
                inner join sections s on s.id = l.section_id
                inner join courses c on s.course_id = c.id
                inner join teachers t on c.teacher_id = t.id
                where c.teacher_id = $1
            `, [teacherId])
            if(!lesson.rows.length) { 
                return next(new NotFoundError(404, 'Lesson not found with this teacher!'))
            }
            return {
                status: 200,
                data: lesson.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getAllLessons(req, next) {
        try {
            const lesson = await pool.query(`
                select l.id, l.name, s.name as section, c.name as course, l.description, l.file, t.fullname as teacher from lessons l 
                inner join sections s on s.id = l.section_id
                inner join courses c on s.course_id = c.id
                inner join teachers t on c.teacher_id = t.id    
            `)
            if(!lesson.rows.length) {
                return next(new NotFoundError(404, 'Lesson Empty!'))
            }
            return {
                status: 200,
                data: lesson.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateLesson(req, next) {
        try {
            const { id, name, description } = req.body || {}
            const teacherId = req.user.id
            const lesson = await pool.query('select * from lessons where id=$1', [id])
            if(!lesson.rows.length) {
                return next(new NotFoundError(404, 'Lesson not found with this id!'))
            }
            const teacher = await pool.query(`
                select c.teacher_id as teacher_id from lessons l 
                inner join sections s on l.section_id = s.id 
                inner join courses c on s.course_id = c.id
                inner join teachers t on t.id = c.teacher_id
                where l.id = $1
            `, [id])
            if(teacher.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            await pool.query('update lessons set name=coalesce($1, name), description=coalesce($2, description) where id=$3', [name, description, id])
            return {
                status: 200,
                message: 'Lesson updated!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteLesson(req, next) {
        try {
            const { id } = req.body
            const teacherId = req.user.id
            const lesson = await pool.query('select * from lessons where id=$1', [id])
            if(!lesson.rows.length) {
                return next(new NotFoundError(404, 'Lesson not found with this id!'))
            }
            const teacher = await pool.query(`
                select c.teacher_id as teacher_id from lessons l 
                inner join sections s on l.section_id = s.id 
                inner join courses c on s.course_id = c.id
                inner join teachers t on t.id = c.teacher_id
                where l.id = $1
            `, [id])
            if(teacher.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            await pool.query('delete from lessons where id=$1', [id])
            return {
                status: 200,
                message: 'Lesson deleted!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const lessonServices = new LessonServices()
export default lessonServices