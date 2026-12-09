import pool from "../config/db.js"
import { ConflictError, ForbiddenError, InternalServerError, NotFoundError } from "../utils/error.js"
class SectionServices {
    async createSection(req, next) {
        try {
            const { course_id, name } = req.body || {}
            const teacherId = req.user.id
            const course = await pool.query('select * from courses where id=$1', [course_id])
            if(!course.rows.length) {
                return next (new NotFoundError(404, 'Course not found with this id!'))
            }
            if(course.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            const section = await pool.query('select * from sections where name=$1 and course_id=$2', [name, course_id])
            if(section.rows.length) {
                return next(new ConflictError(409, 'Section already founded!'))
            }
            await pool.query('insert into sections(course_id, name) values($1, $2)', [course_id, name])
            return {
                status: 201,
                message: 'Section created! ✅'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMySection(req, next) {
        try{
            const teacherId = req.user.id
            const section = await pool.query('select s.id, c.name as course, s.name from sections s inner join courses c on s.course_id = c.id where c.teacher_id=$1', [teacherId])
            if(!section.rows.length) {
                return next(new NotFoundError(404, 'Sections not found!'))
            }
            return {
                status: 200,
                data: section.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getSections(req, next) {
        try {
            const section = await pool.query('select s.id, s.course_id, t.fullname as teacher, c.name as section_course, s.name from sections s inner join courses c on s.course_id = c.id inner join teachers t on t.id = c.teacher_id')
            if(!section.rows.length) {
                return next(new NotFoundError(404, 'Sections empty!'))
            }
            return {
                status: 200,
                data: section.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteSection(req, next) {
        try {
            const { id } = req.body
            const teacherId = req.user.id
            const permission = await pool.query('select s.id, s.course_id, c.teacher_id, s.name from sections s inner join courses c on s.course_id = c.id where s.id =$1', [id])
            if(!permission.rows.length) {
                return next(new NotFoundError(404, 'Section not found!'))
            }
            if(permission.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            await pool.query('delete from sections where id=$1', [id])
            return {
                status: 200,
                message: 'Section deleted! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateSection(req, next) {
        try {
            const { id, name } = req.body
            const teacherId = req.user.id
            const permission = await pool.query('select s.id, s.course_id, c.teacher_id, s.name from sections s inner join courses c on s.course_id = c.id where s.id =$1', [id])
            if(!permission.rows.length) {
                return next(new NotFoundError(404, 'Section not found!'))
            }
            if(permission.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            await pool.query('update sections set name=$1 where id=$2', [name, id])
            return {
                status: 200,
                message: 'Section Updated! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const sectionServices = new SectionServices()
export default sectionServices