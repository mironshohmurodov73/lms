import courseServices from "../services/courses.js"
class CourseController {
    async getCourses(req, res, next) {
        let resData = await courseServices.getCourses()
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
}

const courseController = new CourseController()
export default courseController