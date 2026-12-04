import lessonServices from '../services/lessons.js'

class LessonController {
    async createLesson(req, res, next) {
        let resData = await lessonServices.createLesson(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMyLesson(req, res, next) {
        let resData = await lessonServices.getMyLesson(req, next)
        return res.status(resData.status).json(resData)
    }

    async getAllLessons(req, res, next) {
        let resData = await lessonServices.getAllLessons(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateLesson(req, res, next) {
        let resData = await lessonServices.updateLesson(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteLesson(req, res, next) {
        let resData = await lessonServices.deleteLesson(req, next)
        return res.status(resData.status).json(resData)
    }
}

const lessonController = new LessonController()
export default lessonController