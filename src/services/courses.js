import pool from "../config/db.js";
import path from 'path'
import { ConflictError, ForbiddenError, InternalServerError, NotFoundError } from "../utils/error.js";
class CourseServices {
    async getCourses(next) {
        try {
            let courses = await pool.query('select c.id, c.banner, c.intro_video, c.name, c.description, c.level, c2.name as category, c.created_at, c.status, t.fullname as teacher from courses c inner join teachers t on c.teacher_id = t.id inner join categories c2 on c.category_id = c2.id')
            if (!courses.rows.length) {
                return {
                    status: 200,
                    message: 'Courses is empty!'
                }
            }
            return {
                status: 200,
                data: courses.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getMyCourse(req, next) {
        try {
            const teacherId = req.user.id
            const course = await pool.query('select c.id, c.banner, c.intro_video, c.name, c.description, c.level, c2.name as category, c.created_at, c.status, t.fullname as teacher from courses c inner join teachers t on c.teacher_id = t.id inner join categories c2 on c.category_id = c2.id where c.teacher_id=$1', [teacherId])
            if(!course.rows.length) {
                return next(new NotFoundError(404, 'Courses not found with this teacher!'))
            }
            return {
                status: 200,
                data: course.rows
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async createCourse(req, next) {
        try {
            const { banner, intro_video } = req.files || {}
            const { name, description, level, cost, category_id } = req.body || {}
            const teacherId = req.user.id
            const excistCourse = await pool.query('select * from courses where name=$1 and level=$2', [name, level])
            let videoName
            if(excistCourse.rows.length) {
                return next(new ConflictError(409, 'Course already excisted!'))
            }
            const bannerName = Date.now() + path.extname(banner.name)
            banner.mv(path.join(process.cwd(), 'src', 'uploads', 'images', bannerName), (err) => {
                if (err) {
                    console.log(err)
                }
            })
            if(intro_video) {
                videoName = Date.now() + path.extname(intro_video.name)
                intro_video.mv(path.join(process.cwd(), 'src', 'uploads', 'videos', videoName), (err) => {
                    if (err) {
                        console.log(err)
                    }
                })
            }
            await pool.query('insert into courses(banner, intro_video, name, description, level, cost, category_id, teacher_id) values($1, $2, $3, $4, $5, $6, $7, $8)', [bannerName, videoName, name, description, level, cost, category_id, teacherId])
            return {
                status: 201,
                message: 'Course created!'
            }
        } catch(error) {
            return next(new InternalServerError(500, error))
        }
    }

    async deleteCourse(req, next) {
        try {
            const { id } = req.params
            const teacherId = req.user.id
            const course = await pool.query('select * from courses where id=$1', [id])
            if (course.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            await pool.query('delete from courses where id=$1', [id])
            return {
                status: 200,
                message: 'Course deleted!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async updateCourse(req, next) {
        try {
            const { id } = req.params
            const { banner, intro_video } = req.files || {}
            const { name, description, level, cost, category_id } = req.body || {}
            const teacherId = req.user.id
            const course = await pool.query('select * from courses where id=$1', [id])
            if(course.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden!'))
            }
            let bannerName
            let videoName
            if(banner) {
                bannerName = Date.now() + path.extname(banner.name)
                banner.mv(path.join(process.cwd(), 'src', 'uploads', 'images', bannerName), (err) => {
                    if (err) {
                        console.log(err)
                    }
                })
            }
            if(intro_video) {
                videoName = Date.now() + path.extname(intro_video.name)
                intro_video.mv(path.join(process.cwd(), 'src', 'uploads', 'videos', videoName), (err) => {
                    if (err) {
                        console.log(err)
                    }
                })
            }
            await pool.query(`update courses set
                banner=coalesce($1, banner),
                intro_video=coalesce($2, intro_video),
                name=coalesce($3, name),
                description=coalesce($4, description),
                level=coalesce($5, level),
                cost=coalesce($6, cost),
                category_id=coalesce($7, category_id)
                where id=$8
            `, [
                bannerName, videoName, name, description, level, cost, category_id, id 
            ])

            return {
                status: 200,
                message: 'Course updated!'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const courseServices = new CourseServices()

export default courseServices