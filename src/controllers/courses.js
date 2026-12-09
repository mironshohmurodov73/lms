import courseServices from "../services/courses.js"
class CourseController {
    async getCourses(req, res, next) {
        let resData = await courseServices.getCourses(req, next)
        return res.status(resData.status).json(resData)
    }

    async getCoursesPublic(req, res, next) {
        let resData = await courseServices.getCoursesPublic(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMyCourse(req, res, next) {
        let resData = await courseServices.getMyCourse(req, next)
        return res.status(resData.status).json(resData)
    }

    async createCourse(req, res, next) {
        let resData = await courseServices.createCourse(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteCourse(req, res, next) {
        let resData = await courseServices.deleteCourse(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateCourse(req, res, next) {
        let resData = await courseServices.updateCourse(req, next)
        return res.status(resData.status).json(resData)
    }

    async buyCourse(req, res, next) {
        let resData = await courseServices.buyCourse(req, next)
        return res.status(resData.status).json(resData)
    }

    async getOneCoursePublic(req, res, next) {
        let resData = await courseServices.getOneCoursePublic(req, next)
        return res.status(resData.status).json(resData)
    }
}

const courseController = new CourseController()
export default courseController