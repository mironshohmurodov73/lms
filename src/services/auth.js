import pool from '../config/db.js'
import argon from 'argon2'
import JWT from 'jsonwebtoken'
import { InternalServerError, NotFoundError } from '../utils/error.js'
class AuthService{
    async login(req, next) {
        try {
            const { phone, password } = req.body
            let excistUser = await pool.query('select * from admins where phone=$1', [phone])
            if(!excistUser.rows.length) {
                excistUser = await pool.query('select * from teachers where phone=$1', [phone])

                if(!excistUser.rows.length) {
                    return next(new NotFoundError(404, 'Phone or Password went wrong!'))
                }
            }

            if(! await argon.verify(excistUser.rows[0].password, password)) {
                return next(new NotFoundError(404, 'Phone or Password went wrong!'))
            } 
            let user = excistUser.rows[0]
            return {
                status: 200,
                message: 'Welcome Back!',
                role: user.role,
                accessToken: JWT.sign({id: user.id, phone: user.phone, role: user.role}, process.env.SECRET_KEY, {expiresIn: '30m'}),
                refreshToken: JWT.sign({id: user.id, phone: user.phone, role: user.role}, process.env.SECRET_KEY, {expiresIn: '24h'})
            }
        } catch (error) {
            next(new InternalServerError(500, 'Internal Server Error!'))
        }
    }
}

const authService = new AuthService()
export default authService