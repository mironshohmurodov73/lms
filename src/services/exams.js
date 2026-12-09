import pool from "../config/db.js";
import { ForbiddenError, InternalServerError, NotFoundError } from "../utils/error.js";

class ExamServices {
    async createExam(req, next) {
        try {
            const { lesson_id, question, variant_a, variant_b, variant_c, variant_d, correct_answer} = req.body
            const teacherId = req.user.id
            const excistLesson = await pool.query('select * from lessons where id=$1', [lesson_id])
            if(!excistLesson.rows.length) {
                return next(new NotFoundError(404, 'Lesson not found with this id! 🔍'))
            }
            const permission = await pool.query(`
                select * from lessons l
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id=c.id
                where c.teacher_id=$1 and l.id=$2    
            `,[teacherId, lesson_id])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot post exam in others lesson! ✖️'))
            }
            await pool.query('insert into exams(lesson_id, question, variant_a, variant_b, variant_c, variant_d, correct_answer) values($1, $2, $3, $4, $5, $6, $7)', [lesson_id, question, variant_a, variant_b, variant_c, variant_d, correct_answer])
            return {
                status: 201,
                message: 'Exam created! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
    
    async getAllExams(req, next) {
        try {
            const exams = await pool.query('select e.id, e.question, e.variant_a, e.variant_b, e.variant_c, e.variant_d, e.correct_answer, l.name as lesson, s.name as section, c.name as course, t.fullname as teacher from exams e inner join lessons l on e.lesson_id=l.id inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id inner join teachers t on c.teacher_id=t.id')
            if(!exams.rows.length) {
                return {
                    status: 200,
                    message: 'Exams are empty! 🤷‍♂️'
                }
            }
            return {
                status: 200,
                data: exams.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMyExams(req, next) {
        try {
            const teacherId = req.user.id
            const exams = await pool.query('select e.id, e.question, e.variant_a, e.variant_b, e.variant_c, e.variant_d, e.correct_answer from exams e inner join lessons l on e.lesson_id=l.id inner join sections s on l.section_id=s.id inner join courses c on s.course_id=c.id where c.teacher_id=$1', [teacherId])
            if(!exams.rows.length) {
                return next(new NotFoundError(404, 'This teacher do not have exams! 🤷‍♂️'))
            }
            return {
                status: 200,
                data: exams.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))            
        }
    }

    async updateExam(req, next) {
        try {
            const {id, question, variant_a, variant_b, variant_c, variant_d, correct_answer} = req.body
            const teacherId = req.user.id
            const excistExam = await pool.query('select * from exams where id=$1', [id])
            if(!excistExam.rows.length) {
                return next(new NotFoundError(404, 'Exam not found with this id! 🔍'))
            }
            const permission = await pool.query(`
                select * from exams e 
                inner join lessons l on e.lesson_id=l.id
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id = c.id
                where c.teacher_id=$1 and e.id=$2            
            `, [teacherId, id])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot update others exam!'))
            }
            await pool.query(`
                update exams set 
                    question=coalesce($1, question),
                    variant_a=coalesce($2, variant_a),
                    variant_b=coalesce($3, variant_b),            
                    variant_c=coalesce($4, variant_c),            
                    variant_d=coalesce($5, variant_d),
                    correct_answer=coalesce($6, correct_answer)
                where id=$7            
            `, [question, variant_a, variant_b, variant_c, variant_d, correct_answer, id])
            return {
                status: 200,
                message: 'Exam updated! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteExam(req, next) {
        try {
            const { id } = req.body
            const teacherId = req.user.id
            const excistExam = await pool.query('select * from exams where id=$1', [id])
            if(!excistExam.rows.length) {
                return next(new NotFoundError(404, 'Exam not found with this id! 🔍'))
            }
            const permission = await pool.query(`
                select * from exams e 
                inner join lessons l on e.lesson_id=l.id
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id = c.id
                where c.teacher_id=$1 and e.id=$2            
            `, [teacherId, id])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot delete others exam! ✖️'))
            }
            await pool.query('delete from exams where id=$1', [id])
            return {
                status: 200,
                message: 'Exam deleted! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const examServices = new ExamServices()
export default examServices