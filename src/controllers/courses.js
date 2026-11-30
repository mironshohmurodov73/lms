import courseServices from "../services/courses.js"
class CourseController {
    async getCourses(req, res) {
        let resData = await courseServices.getCourses()
        return res.status(resData.status).json(resData)
    }

    async createCourse(req, res) {
        let resData = await courseServices.createCourse(req)
        return res.status(resData.status).json(resData)
    }

    async deleteCourse(req, res) {
        let resData = await courseServices.deleteCourse(req)
        return res.status(resData.status).json(resData)
    }

    async updateCourse(req, res) {
        let resData = await courseServices.updateCourse(req)
        return res.status(resData.status).json(resData)
    }
}

const courseController = new CourseController()
export default courseController