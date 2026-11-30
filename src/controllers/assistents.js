import assistentServices from "../services/assistents.js";

class AssistentController {
    async createAssistent(req, res) {
        let resData = await assistentServices.createAssistent(req)
        return res.status(resData.status).json(resData)
    }

    async getAssistents(req, res) {
        let resData = await assistentServices.getAssistents()
        return res.status(resData.status).json(resData)
    }

    async deleteAssistent(req, res) {
        let resData = await assistentServices.deleteAssistent(req)
        return res.status(resData.status).json(resData)
    }

    async updateAssistent(req, res) {
        let resData = await assistentServices.updateAssistent(req)
        return res.status(resData.status).json(resData)
    }
}

const assistentController = new AssistentController()
export default assistentController