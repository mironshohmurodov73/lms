import pool from "../config/db.js"
import argon from 'argon2'
import path from 'path'
import { BadRequestError, ConflictError, InternalServerError, NotFoundError } from "../utils/error.js"
class AssistentServices {
    async createAssistent(req, next) {
        try {
            const { fullname, phone, course_id, password} = req.body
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
            const excistCourse = await pool.query('select * from courses where id=$1', [course_id])
            if(!excistCourse.rows.length) {
                return next(new NotFoundError(404, 'Course not found with this id!'))
            }
            const hashPassword = await argon.hash(password)
            await pool.query('insert into assistents(fullname, phone, course_id, password) values($1, $2, $3, $4)', [fullname, phone, course_id, hashPassword])
            return {
                status: 201,
                message: 'Assistent created! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getAssistents(req, next) {
        try {
            let assistents = await pool.query('select a.id, a.fullname, a.phone, a.photo, a.course_id , a.status, a.created_at from assistents a')
            if (!assistents.rows.length) {
                return next(new NotFoundError(404, 'Assistents empty! 🤷‍♂️'))
            }
            return {    
                status: 200,
                data: assistents.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteAssistent(req, next) {
        try {
            const { id } = req.body 
            const assistent = await pool.query('select * from assistents where id=$1', [id])
            if(!assistent.rows.length) {
                return next(new NotFoundError(404, 'Assistent not found with this id! 🔍'))
            }
            await pool.query('delete from assistents where id=$1', [id])
            return {
                status: 200,
                message: 'Assistent deleted! ✅'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateAssistent(req, next) {
        try {
            const { photo } = req.files || {}
            const { id, fullname, phone, password, course_id} = req.body || {}
            const assistent = await pool.query('select * from assistents where id=$1', [id])
            if(!assistent.rows.length) {
                return next(new NotFoundError(404, 'Assistent not found with this id! 🔍'))
            }
            let photoName
            let hashPassword
            if(photo) {
                photoName = Date.now() + path.extname(photo.name)
                photo.mv(path.join(process.cwd(), 'src', 'uploads', 'images', photoName), (err) => {
                    if(err) {
                        console.log(err)
                    }
                }) 
            }
            if (password) {
                hashPassword = await argon.hash(password)
            }
            await pool.query(`
                update assistents set
                    photo=coalesce($1, photo),
                    fullname=coalesce($2, fullname),
                    phone=coalesce($3, phone),
                    password=coalesce($4, password),
                    course_id=coalesce($5, course_id)
                where id=$6
            `, [
                photoName, fullname, phone, hashPassword, course_id, id
            ])

            return {
                status: 200,
                message: 'Assistent updated! ✅'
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

const assistentServices = new AssistentServices()
export default assistentServices