import examServices from '../services/exams.js'
class ExamController {
    async createExam(req, res, next) {
        let resData = await examServices.createExam(req, next)
        return res.status(resData.status).json(resData)
    }

    async getAllExams(req, res, next) {
        let resData = await examServices.getAllExams(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMyExams(req, res, next) {
        let resData = await examServices.getMyExams(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateExam(req, res, next) {
        let resData = await examServices.updateExam(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteExam(req, res, next) {
        let resData = await examServices.deleteExam(req, next)
        return res.status(resData.status).json(resData)
    }
}

const examController = new ExamController()
export default examController