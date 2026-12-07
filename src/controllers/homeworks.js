import homeworkServices from '../services/homeworks.js'
class HomeworkController {
    async createHomework(req, res, next) {
        let resData = await homeworkServices.createHomework(req, next)
        return res.status(resData.status).json(resData)
    }

    async getHomeworksAll(req, res, next) {
        let resData = await homeworkServices.getHomeworksAll(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMyHomework(req, res, next) {
        let resData = await homeworkServices.getMyHomework(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateHomework(req, res, next) {
        let resData = await homeworkServices.updateHomework(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteHomework(req, res, next) {
        let resData = await homeworkServices.deleteHomework(req, next)
        return res.status(resData.status).json(resData)
    }
}

const homeworkController = new HomeworkController()
export default homeworkController