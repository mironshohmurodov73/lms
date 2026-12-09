import pool from '../config/db.js'
import argon from 'argon2'
import path from 'path'
import { ConflictError, BadRequestError ,ForbiddenError, InternalServerError, NotFoundError } from '../utils/error.js'
class AdminService{
    async getAllAdmins(req, next) {
        try {
            let admins = await pool.query('select id, photo, fullname, phone, role, created_at, status from admins')
            if(!admins.rows.length){
                return next(new NotFoundError(404, 'Admins are empty! 🤷‍♂️'))
            }
            return {
                status: 200,
                data: admins.rows
            }
        } catch (error) {
           return next(new InternalServerError(500, error))
        }
    }

    async createAdmin(req, next) {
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
            await pool.query('insert into admins(fullname, phone, password) values($1, $2, $3)', [fullname, phone, hashPassword])
            return {
                status: 201,
                message: 'Admin created! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteAdmin(req, next) {
        try {
            const { id } = req.params
            const adminId = req.user.id
            if(id != adminId) {
                return next(new ForbiddenError(403,'Forbidden! ✖️'))
            }
            await pool.query('delete from admins where id=$1', [id])
            return {
                status: 200,
                message: 'Admin deleted! ✅'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateAdmin(req, next) {
        try {
            const { id } = req.params
            const { fullname, phone, password } = req.body || {}
            const { photo } = req.files || {}
            const adminId = req.user.id
            if(id != adminId) {
                return next(new ForbiddenError(403, 'Forbidden! ✖️'))
            }
            let photoName
            if (photo) {
                photoName = Date.now() + path.extname(photo.name)
                photo.mv(path.join(process.cwd(), 'src', 'uploads', 'images', photoName), (err) => {
                    if(err) {
                        console.log(err)
                    }
                })
            }
            let hashPassword
            if (password) {
                hashPassword = await argon.hash(password)
            }
            await pool.query(`
                update admins set
                fullname=coalesce($1, fullname),
                phone=coalesce($2, phone),
                password=coalesce($3, password),
                photo=coalesce($4, photo)
                where id=$5
            `, [fullname, phone, hashPassword, photoName, adminId])
            return {
                status: 200,
                message: 'Admin updated! ✅'
            }
        } catch (error) {
            if(error.code == 23505) {
                return next(new BadRequestError(400, 'Phone already registered!'))
            } else {
                return next(new InternalServerError(500, error))
            }
        }
    }
}

const adminService = new AdminService()

export default adminService