import pool from '../config/db.js'
import argon from 'argon2'
import JWT from 'jsonwebtoken'
import { ConflictError, InternalServerError, NotFoundError } from '../utils/error.js'
class AuthService{
    async login(req, next) {
        try {
            const { phone, password } = req.body
            let excistUser = await pool.query('select * from admins where phone=$1', [phone])
            if(!excistUser.rows.length) {
                excistUser = await pool.query('select * from teachers where phone=$1', [phone])

                if(!excistUser.rows.length) {
                    excistUser = await pool.query('select * from assistents where phone=$1', [phone])

                    if(!excistUser.rows.length) {
                        excistUser = await pool.query('select * from students where phone=$1', [phone])

                        if(!excistUser.rows.length) {
                            return next(new NotFoundError(404, 'Phone or Password went wrong!'))
                        }

                        excistUser.rows[0].role = 'student'
                    }
                }
            }

            if(! await argon.verify(excistUser.rows[0].password, password)) {
                return next(new NotFoundError(404, 'Phone or Password went wrong!'))
            } 
            let user = excistUser.rows[0]
            return {
                status: 200,
                message: 'Welcome Back! 👋',
                role: user.role,
                accessToken: JWT.sign({id: user.id, phone: user.phone, role: user.role}, process.env.SECRET_KEY, {expiresIn: '30m'}),
                refreshToken: JWT.sign({id: user.id, phone: user.phone, role: user.role}, process.env.SECRET_KEY, {expiresIn: '24h'})
            }
        } catch (error) {
            next(new InternalServerError(500, 'Internal Server Error!'))
        }
    }

    async register(req, next) {
        try {
            const { fullname, phone, password } = req.body
            let excistAdmin = await pool.query('select * from admins where phone=$1', [phone])
            if (excistAdmin.rows.length) {
                return next(new ConflictError(409, 'User already founded with this phone! ✖️'))
            }
            let excistTeacher = await pool.query('select * from teachers where phone=$1', [phone])
            if (excistTeacher.rows.length) {
                return next(new ConflictError(409, 'User already founded with this phone! ✖️'))
            }
            let excistAssistent = await pool.query('select * from assistents where phone=$1', [phone])
            if (excistAssistent.rows.length) {
                return next(new ConflictError(409, 'User already founded with this phone! ✖️'))
            }
            let excistStudent = await pool.query('select * from students where phone=$1', [phone])
            if(excistStudent.rows.length) {
                return next(new ConflictError(409, 'User already founded with this phone! ✖️'))
            }
            const hashPassword = await argon.hash(password)
            let studentId = await pool.query('insert into students(fullname, phone, password) values($1, $2, $3) returning id', [fullname, phone, hashPassword])
            studentId = studentId.rows[0].id 
            return {
                status: 201,
                message: 'User successfully registered!✅',
                accessToken: JWT.sign({id: studentId, phone: phone, role: 'student'}, process.env.SECRET_KEY, {expiresIn: '30m'}),
                refreshToken: JWT.sign({id: studentId, phone: phone, role: 'student'}, process.env.SECRET_KEY, {expiresIn: '24h'})
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const authService = new AuthService()
export default authService