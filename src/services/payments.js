import pool from "../config/db.js";
import { BadRequestError, ConflictError, InternalServerError, NotFoundError } from "../utils/error.js";

class PaymentServices {
    async createPayment(req, next) {
        try {
            const { student_id, course_id, category_id, cost, type, status } = req.body
            const excistPayment = await pool.query('select * from payments where student_id=$1 and course_id=$2', [student_id, course_id])
            if(excistPayment.rows.length) {
                return next(new ConflictError(409, 'This student already bought this course!🤝'))
            }
            const excistStudent = await pool.query('select * from students where id=$1', [student_id])
            if(!excistStudent.rows.length) {
                return next(new NotFoundError(404, 'Student undefined with this id! 🔍'))
            }
            let excistCourse = await pool.query('select * from courses where id=$1', [course_id])
            if(!excistCourse.rows.length) {
                return next(new NotFoundError(404, 'Course undefined with this id! 🔍'))
            }
            excistCourse = excistCourse.rows[0]
            const excistCategory = await pool.query('select * from categories where id=$1', [category_id])
            if(!excistCategory.rows.length) {
                return next(new NotFoundError(404, 'Category undefined with this id! 🔍'))
            }
            if(excistCourse.category_id != category_id) {
                return next(new BadRequestError(400, 'Course is in other category! 📂'))
            }
            if(excistCourse.cost != cost) {
                return next(new BadRequestError(400, 'Course cost is ' + excistCourse.cost + ' 💵'))
            }
            await pool.query('insert into payments(student_id, course_id, category_id, cost, type, status) values($1, $2, $3, $4, $5, $6)', [student_id, course_id, category_id, cost, type, status])
            return {
                status: 201,
                message: 'Payment created!✅'
            }
        } catch (error) {
            if(error.code == 23514) {
                return next(new BadRequestError(400, `Payment types can be only 'Card', 'Payme', 'Click' 💳`))
            }
            else {
                return next(new InternalServerError(500, error))
            }
        }
    }

    async getPayments(req, next) {
        try {
            const payments = await pool.query('select p.id, s.photo, s.fullname, c.name as course, c2.name as category, p.cost, p.created_at, p.status from payments p inner join students s on p.student_id=s.id inner join courses c on p.course_id=c.id inner join categories c2 on p.category_id=c2.id')
            if(!payments.rows.length) {
                return next(new NotFoundError(404, 'Payments are empty! 🔍'))
            }
            return {
                status: 200,
                data: payments.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const paymentServices = new PaymentServices()
export default paymentServices