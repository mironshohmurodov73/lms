import pool from "../config/db.js";
import path from 'path'
import argon from 'argon2'
import { BadRequestError, ConflictError, ForbiddenError, InternalServerError, NotFoundError } from "../utils/error.js";
class CourseServices {
    async getCourses(next) {
        try {
            let courses = await pool.query('select c.id, c.banner, c.intro_video, c.name, c.description, c.level, c.cost, c2.name as category, c.created_at, c.status, t.fullname as teacher from courses c inner join teachers t on c.teacher_id = t.id inner join categories c2 on c.category_id = c2.id')
            if (!courses.rows.length) {
                return {
                    status: 200,
                    message: 'Courses is empty! 🤷‍♂️'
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

    async getCoursesPublic(req, next) {
        try {
            const { category_id } = req.body  || {}
            console.log(category_id)
            if(!category_id) {
                let courses = await pool.query('select c.name, c.banner, t.photo, t.fullname as teacher, c.description, c.cost from courses c inner join teachers t on c.teacher_id=t.id')
                if(!courses.rows.length) {
                    return next(new NotFoundError(404, 'Courses are empty! 🔍'))
                }
                return {
                    status: 200,
                    data: courses.rows
                }
            } else {
                const excistCategory = await pool.query('select * from categories where id=$1', [category_id])
                if(!excistCategory.rows.length) {
                    return next(new NotFoundError(404, 'Category undefined with this id! 🔍'))
                }
                let courses = await pool.query('select c.name, c.banner, t.photo, t.fullname as teacher, c.description, c.cost from courses c inner join teachers t on c.teacher_id=t.id where c.category_id=$1', [category_id])
                if(!courses.rows.length) {
                    return next(new NotFoundError(404, 'In this category courses does not yet! ❌'))
                }
                return {
                    status: 200,
                    data: courses.rows
                }
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async getOneCoursePublic(req, next) {
        try {
            const { course_id } = req.body || {}
            if(!course_id) {
                return next(new BadRequestError(400, 'course_id is required! 🤚'))
            } 
            let course = await pool.query(`
                select c.name, c.description, c.banner, c.cost, 
                (
                    select json_build_object('photo', t.photo, 'name', t.fullname) from teachers t where t.id=c.teacher_id
                ) as teachers,
                json_agg(
                    json_build_object(
                        'id', s.id,
                        'name', s.name,
                        'lessons', (
                            select json_agg(
                                json_build_object(
                                    'id', l.id,
                                    'name', l.name,
                                    'description', l.description
                                )
                            )
                            from lessons l
                            where l.section_id = s.id
                        )
                    )
                ) as sections from courses c
                left join sections s on c.id=s.course_id
                where c.id=$1 
                group by c.id
            `, [course_id])
            if(!course.rows.length) {
                return next(new NotFoundError(404, 'Course undefined with this id!🔍'))
            }
            return {
                status: 200,
                data: course.rows
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
    
    async getMyCourse(req, next) {
        try {
            const teacherId = req.user.id
            const course = await pool.query('select c.id, c.banner, c.intro_video, c.name, c.description, c.level, c2.name as category, c.created_at, c.status, t.fullname as teacher from courses c inner join teachers t on c.teacher_id = t.id inner join categories c2 on c.category_id = c2.id where c.teacher_id=$1', [teacherId])
            if(!course.rows.length) {
                return next(new NotFoundError(404, 'Courses not found with this teacher! 🔍'))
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
                return next(new ConflictError(409, 'Course already excisted! ✖️'))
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
                message: 'Course created! ✅'
            }
        } catch(error) {
            if(error.code == 23514) {
                return next(new BadRequestError(400, `Levels can be only 'beginner', 'intermediate', 'advanced'`))
            } else {
                return next(new InternalServerError(500, error))
            }
        }
    }

    async deleteCourse(req, next) {
        try {
            const { id } = req.params
            const teacherId = req.user.id
            const course = await pool.query('select * from courses where id=$1', [id])
            if (course.rows[0].teacher_id != teacherId) {
                return next(new ForbiddenError(403, 'Forbidden! ✖️'))
            }
            await pool.query('delete from courses where id=$1', [id])
            return {
                status: 200,
                message: 'Course deleted! ✅'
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
                return next(new ForbiddenError(403, 'Forbidden! ✖️'))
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
                message: 'Course updated! ✅'
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }

    async buyCourse(req, next) {
        try {
            const { token } = req.headers
            if(token) {
                const { course_id, cost } = req.body
                const studentId = req.user.id
                const course = await pool.query('select * from courses where id=$1', [course_id])
                if(!course.rows.length) {
                    return next(new NotFoundError(404, 'Course not found with this id! 🔍'))
                }
                if(course.rows[0].cost != cost) {
                    return next(new ForbiddenError(403, 'The price of course is ' + course.rows[0].cost + ' 💵'))
                }
                const excistPayment = await pool.query('select * from payments where student_id=$1 and course_id=$2', [studentId, course_id])
                if(excistPayment.rows.length) {
                    return next(new ConflictError(409, 'You already bought this course! 🤝'))
                }
                await pool.query('insert into payments(student_id, course_id, cost) values($1, $2, $3)', [studentId, course_id, cost])
                return {
                    status: 201,
                    message: 'You bought the course ' + course.rows[0].name + ' 🥳'
                }
            } else {
                const { course_id, cost, fullname, phone, password } = req.body
                const excistStudent = await pool.query('select * from students where phone=$1', [phone])
                if(excistStudent.rows.length) {
                    return next(new ConflictError(409, 'Student already founded with this phone! ✖️'))
                }
                const hashPassword = await argon.hash(password)
                const course = await pool.query('select * from courses where id=$1', [course_id])
                if(!course.rows.length) {
                    return next(new NotFoundError(404, 'Course not found with this id! 🔍'))
                }
                if(course.rows[0].cost != cost) {
                    return next(new ForbiddenError(403, 'The price of course is' + course.rows[0].cost  + ' 💵'))
                }
                let studentId = await pool.query('insert into students(fullname, phone, password) values($1, $2, $3) returning id', [fullname, phone, hashPassword])
                studentId = studentId.rows[0].id
                await pool.query('insert into payments(student_id, course_id, cost) values($1, $2, $3)', [studentId, course_id, cost])
                return {
                    status: 201,
                    message: 'You bought the course ' + course.rows[0].name + ' 🥳'
                }
            }
        } catch (error) {
            return next(new InternalServerError(500, error))
        }
    }
}

const courseServices = new CourseServices()

export default courseServices