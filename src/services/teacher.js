
import pool from "../config/db.js"
import argon from 'argon2'
import path from 'path'
import { ConflictError, BadRequestError ,ForbiddenError, InternalServerError } from "../utils/error.js"
class TeacherService {
    async createTeacher(req, next) {
        try {
            const { fullname, phone, password, experience, job, 
                site, description, facebook, telegram, 
                linkedIn, instagram, gitHub} = req.body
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
            await pool.query('insert into teachers(fullname, phone, password, experience, job, site, description, facebook, telegram, linked_in, instagram, git_hub) values($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)', [fullname, phone, hashPassword, experience, job, site, description, facebook, telegram, linkedIn, instagram, gitHub])
            return {
                status: 201,
                message: 'Teacher created! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getOneTeacher(req, next) {
        try {
            const { id } = req.params
            const teacherId = req.user.id
            if( id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            const teacher = await pool.query('select * from teachers where id=$1', [id])
            return {
                status: 200,
                data: teacher.rows
            }    
        } catch (error) {
            return next(new InternalServerError(500, error))            
        }
    }

    async getAllTeachers(req, next) {
        try {
            let teachers = await pool.query('select id, fullname, phone, photo, experience, job, site, description, facebook, telegram, linked_in, instagram, git_hub from teachers')
            return {
                status: 200,
                data: teachers.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteTeacher(req, next) {
        try {
            const { id } = req.params
            await pool.query('delete from teachers where id=$1', [id])
            return {
                status: 200,
                message: 'Teacher deleted! ✅'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateTeacher(req, next) {
        try {
            const { id } = req.params
            const { photo } = req.files || {}
            const { fullname, phone, password, experience, 
                job, site, description, facebook, telegram, 
                linkedIn, instagram, gitHub } = req.body || {}
            const teacherId = req.user.id
            if(id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            let photoName
            if (photo) {
                photoName = Date.now() + path.extname(photo.name)
                photo.mv(path.join(process.cwd(), 'src', 'uploads', 'images', photoName), (err) => {
                    if(err) {
                        console.log(err)
                    }
                })}
            let hashPassword
            if (password) {
                hashPassword = await argon.hash(password)
            }
            await pool.query(`
                UPDATE teachers SET
                    fullname = COALESCE($1, fullname),
                    phone = COALESCE($2, phone),
                    password = COALESCE($3, password),
                    photo = COALESCE($4, photo),
                    experience = COALESCE($5, experience),
                    job = COALESCE($6, job),
                    site = COALESCE($7, site),
                    description = COALESCE($8, description),
                    facebook = COALESCE($9, facebook),
                    telegram = COALESCE($10, telegram),
                    linked_in = COALESCE($11, linked_in),
                    instagram = COALESCE($12, instagram),
                    git_hub = COALESCE($13, git_hub)
                WHERE id = $14
            `, [ fullname, phone, hashPassword, photoName, experience,
                job, site, description, facebook, telegram,
                linkedIn, instagram, gitHub, id ])
            return {
                status: 200,
                message: 'Teacher updated! ✅'
            }
        } catch(error) {
            if(error.code == 23505) {
                return next(new BadRequestError(400, 'Phone already registered!'))
            } else {
                return next(new InternalServerError(500, error))
            }
        }
    }
}

const teacherService = new TeacherService()
export default teacherService