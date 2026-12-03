import sectionServices from "../services/sections.js"
class SectionController {
    async createSection(req, res, next) {
        let resData = await sectionServices.createSection(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMySection(req, res, next) {
        let resData = await sectionServices.getMySection(req, next)
        return res.status(resData.status).json(resData)
    }

    async getSections(req, res, next) {
        let resData = await sectionServices.getSections(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteSection(req, res, next) {
        let resData = await sectionServices.deleteSection(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateSection(req, res, next) {
        let resData = await sectionServices.updateSection(req, next)
        return res.status(resData.status).json(resData)
    }
}

const sectionController = new SectionController()
export default sectionController