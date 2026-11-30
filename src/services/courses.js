import pool from "../config/db.js";
import path from 'path'
class CourseServices {
    async getCourses() {
        let courses = await pool.query('select * from courses')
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
    }

    async createCourse(req) {
        const { banner, intro_video } = req.files || {}
        const { name, description, level, cost, category_id } = req.body || {}
        const excistCourse = await pool.query('select * from courses where name=$1 and level=$2', [name, level])
        let videoName
        if(excistCourse.rows.length) {
            return {
                status: 409,
                message: 'Course already excisted!'
            }
        }
        const bannerName = Date.now() + path.extname(banner.name)
        banner.mv(path.join(process.cwd(), 'src', 'uploads', bannerName), (err) => {
            if (err) {
                console.log(err)
            }
        })
        if(intro_video) {
            videoName = Date.now() + path.extname(intro_video.name)
            intro_video.mv(path.join(process.cwd(), 'src', 'uploads', videoName), (err) => {
                if (err) {
                    console.log(err)
                }
            })
        }
        await pool.query('insert into courses(banner, intro_video, name, description, level, cost, category_id) values($1, $2, $3, $4, $5, $6, $7)', [bannerName, videoName, name, description, level, cost, category_id])
        return {
            status: 201,
            message: 'Course created!'
        }
    }

    async deleteCourse(req) {
        const { id } = req.params
        await pool.query('delete from courses where id=$1', [id])
        return {
            status: 200,
            message: 'Course deleted!'
        }
    }

    async updateCourse(req) {
        const { id } = req.params
        const { banner, intro_video } = req.files || {}
        const { name, description, level, cost, category_id } = req.body || {}
        let bannerName
        let videoName
        if(banner) {
            bannerName = Date.now() + path.extname(banner.name)
            banner.mv(path.join(process.cwd(), 'src', 'uploads', bannerName), (err) => {
                if (err) {
                    console.log(err)
                }
            })
        }
        if(intro_video) {
            videoName = Date.now() + path.extname(intro_video.name)
            intro_video.mv(path.join(process.cwd(), 'src', 'uploads', videoName), (err) => {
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
    }
}

const courseServices = new CourseServices()

export default courseServices