import pool from '../config/db.js'
import path from 'path'
import fs from 'fs'
import { BadRequestError, ForbiddenError, InternalServerError, NotFoundError } from '../utils/error.js'
class MaterialServices {
    async createMaterial(req, next) {
        try {
            const { lesson_id, description } = req.body
            const { file } = req.files || {}
            const teacherId = req.user.id
            if(!file) {
                return next(new ForbiddenError(403, 'You must post material file!'))
            }
            const permission = await pool.query(`
                select * from lessons l     
                inner join sections s on l.section_id = s.id
                inner join courses c on s.course_id = c.id
                where l.id=$1 and c.teacher_id=$2  
            `, [lesson_id, teacherId])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot add material to others lesson!'))
            }
            let filename = Date.now() + path.extname(file.name)
            await pool.query('insert into materials(lesson_id, description, file) values($1, $2, $3)', [lesson_id , description, filename])
            await file.mv(path.join(process.cwd(), 'src', 'uploads', 'materials', filename), err => {
                if (err) {
                    console.log(err)
                }
            })
            return {
                status: 201,
                message: 'Material created! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMaterialsAll(req, next) {
        try{
            const material = await pool.query('select m.id, m.description, m.file, l.name as lesson, s.name as section, c.name as course, t.fullname as teacher from materials m inner join lessons l on m.lesson_id=l.id inner join sections s on l.section_id=s.id inner join courses c on s.course_id = c.id inner join teachers t on c.teacher_id = t.id')
            if(!material.rows.length){
                return {
                    status: 200,
                    message: 'Materials are empty!'
                }
            }
            return {
                status:200,
                data: material.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMyMaterial(req, next) {
        try {
            const teacherId = req.user.id
            const permission = await pool.query('select m.id, m.description, m.file, l.name as lesson, s.name as section from materials m inner join lessons l on m.lesson_id=l.id inner join sections s on l.section_id=s.id inner join courses c on s.course_id = c.id inner join teachers t on c.teacher_id = t.id where c.teacher_id=$1', [teacherId])
            if(!permission.rows.length) {
                return next(new NotFoundError(404, 'Material not found with this teacher!'))
            }
            return {
                status: 200,
                data: permission.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateMaterial(req, next) {
        try {
            const { id, description } = req.body 
            const { file } = req.files || {}
            const teacherId = req.user.id
            let filename
            let link
            const excistMaterial = await pool.query('select * from materials where id=$1', [id])
            if(!excistMaterial.rows.length) {
                return next(new NotFoundError(404, 'Material not found with this id!'))
            }
            const permission = await pool.query(`
                select * from materials m 
                inner join lessons l on m.lesson_id=l.id
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id=c.id
                inner join teachers t on c.teacher_id=t.id
                where m.id=$1 and c.teacher_id=$2
            `, [id, teacherId])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot update others materials!'))
            }
            if(file) {
                filename = Date.now() + path.extname(file.name)
                link = '/uploads/materials/' + filename
                let oldFile = await pool.query('select file from materials where id=$1', [id])
                oldFile = oldFile.rows[0].file
                fs.unlinkSync(path.join(process.cwd(), 'src', oldFile), err => {
                    if(err) {
                        console.log(err)
                    }
                })
                file.mv(path.join(process.cwd(), 'src', 'uploads', 'materials', filename), err => {
                if(err) {
                    console.log(err)
                }
            })
            }
            await pool.query('update materials set description=coalesce($1, description), file=coalesce($2, file) where id=$3', [description, link, id])
            
            return {
                status: 200,
                message: 'Material updated! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteMaterial(req, next) {
        try {
            const { id } = req.body
            const teacherId = req.user.id
            const excistMaterial = await pool.query('select * from materials where id=$1', [id])
            if(!excistMaterial.rows.length) {
                return next(new NotFoundError(404, 'Material not found with this id!'))
            }
            const permission = await pool.query(`
                select * from materials m 
                inner join lessons l on m.lesson_id=l.id
                inner join sections s on l.section_id=s.id
                inner join courses c on s.course_id=c.id
                inner join teachers t on c.teacher_id=t.id
                where m.id=$1 and c.teacher_id=$2
            `, [id, teacherId])
            if(!permission.rows.length) {
                return next(new ForbiddenError(403, 'You cannot delete others materials!'))
            }
            await pool.query('delete from materials where id=$1' , [id])
            return {
                status: 200,
                message: 'Material deleted! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        } 
    }
}

const materialServices = new MaterialServices()
export default materialServices