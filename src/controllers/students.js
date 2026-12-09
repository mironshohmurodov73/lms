import studentServices from "../services/students.js"

class StudentController{
    async getAllStudents(req, res, next) {
        let resData = await studentServices.getAllStudents(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteStudent(req, res, next) {
        let resData = await studentServices.deleteStudent(req, next)
        return res.status(resData.status).json(resData)
    }

    async getOneStudent(req, res, next) {
        let resData = await studentServices.getOneStudent(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMyCourses(req, res, next) {
        let resData = await studentServices.getMyCourses(req, next)
        return res.status(resData.status).json(resData)
    }

    async getCourse(req, res, next) {
        let resData = await studentServices.getCourse(req, next)
        return res.status(resData.status).json(resData)
    }
}

const studentController = new StudentController()
export default studentController