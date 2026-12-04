import assistentServices from "../services/assistents.js";

class AssistentController {
    async createAssistent(req, res, next) {
        let resData = await assistentServices.createAssistent(req, next)
        return res.status(resData.status).json(resData)
    }

    async getAssistents(req, res, next) {
        let resData = await assistentServices.getAssistents(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteAssistent(req, res, next) {
        let resData = await assistentServices.deleteAssistent(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateAssistent(req, res, next) {
        let resData = await assistentServices.updateAssistent(req, next)
        return res.status(resData.status).json(resData)
    }
}

const assistentController = new AssistentController()
export default assistentController