import pool from '../config/db.js'
import { BadRequestError, ForbiddenError, InternalServerError, NotFoundError } from '../utils/error.js'
class StudentServices{
    async getAllStudents(req, next) {
        try {
            const students = await pool.query(`
                select s.id, s.photo, s.fullname, s.phone, s.role, 
                    json_agg(
                        json_build_object(
                            'course_id', c.id,
                            'course_name', c.name
                        )
                    ) as courses, s.created_at, s.status  
                from students s inner join payments p on p.student_id=s.id 
                inner join courses c on p.course_id=c.id
                group by s.id`)
            if(!students.rows.length) {
                return next(new NotFoundError(404, 'Students not founded!🔍'))
            }
            return {
                status: 200,
                data: students.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteStudent(req, next) {
        try {
            const { student_id } = req.body 
            const student = await pool.query('select * from students where id=$1', [student_id])
            if(!student.rows.length) {
                return next(new NotFoundError(404, 'Student not found with this id! 🤷‍♂️'))
            }
            await pool.query(`delete from students where id=$1`, [student_id])
            return {
                status: 200,
                message: "Student deleted! ✅"
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getOneStudent(req, next) {
        try {
            const { student_id } = req.body
            const student = await pool.query('select s.photo, s.fullname, s.role, s.created_at, count(p.id) as payments, count(p.course_id) as course from students s left join payments p on p.student_id=s.id where s.id=$1 group by s.id', [student_id])
            if(!student.rows.length) {
                return next(new NotFoundError(404, 'Student not found with this id! 🤷‍♂️'))
            }
            return {
                status: 200,
                data: student.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMyCourses(req, next) {
        try {
            const studentId = req.user.id
            const course = await pool.query(`select c.id, c.banner, c.name, json_build_object('fullname', t.fullname, 'photo', t.photo) as teacher from payments p inner join courses c on p.course_id=c.id inner join teachers t on c.teacher_id = t.id where p.student_id=$1`, [studentId])
            if(!course.rows.length) {
                return next(new NotFoundError(404, 'You do not have any course 😞'))
            }
            return {
                status: 200,
                data: course.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getCourse(req, next) {
        try {
            const { course_id } = req.body
            if(!course_id) {
                return next(new BadRequestError(400, 'course_id is required! ❌'))
            }
            const studentId = req.user.id
            let course = await pool.query(`
                select
                    c.name,
                    coalesce(
                    (
                        select json_agg(
                            json_build_object(
                                'id', s2.id,
                                'name', s2.name,
                                'lessons', coalesce((
                                    select json_agg(
                                        json_build_object(
                                            'id', l.id,
                                            'name', l.name,
                                            'file', l.file,
                                            'materials', coalesce((
                                                select json_agg(
                                                    json_build_object(
                                                        'description', m.description,
                                                        'file', m.file
                                                    )
                                                )
                                                from materials m
                                                where m.lesson_id = l.id
                                            ), '[]'),
                                            'homeworks', coalesce((
                                                select json_agg(
                                                    json_build_object(
                                                        'task', h.task,
                                                        'file', h.file
                                                    )
                                                ) from homeworks h where h.lesson_id=l.id
                                            ), '[]'),
                                            'exams', coalesce((
                                                select json_agg(
                                                    json_build_object(
                                                        'question', e.question,
                                                        'variant_a', e.variant_a,
                                                        'variant_b', e.variant_b,
                                                        'variant_c', e.variant_c,
                                                        'variant_d', e.variant_d
                                                    )
                                                ) from exams e where e.lesson_id=l.id
                                            ), '[]')
                                        )
                                    )
                                    from lessons l
                                    where l.section_id = s2.id
                                ), '[]')
                            )
                        )
                        from sections s2
                        where s2.course_id = c.id
                    ), '[]') as sections

                from courses c
                inner join payments p on p.course_id = c.id
                inner join students s on p.student_id = s.id

                where c.id = $1 and s.id = $2`, 
            [course_id, studentId])
            if(!course.rows.length) {
                return next(new ForbiddenError(403, 'You cannot see others courses! ✖️'))
            }
            return {
                status: 200,
                data: course.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const studentServices = new StudentServices()
export default studentServices