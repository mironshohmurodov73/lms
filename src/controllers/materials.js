import materialServices from '../services/materials.js'
class MaterialController {
    async createMaterial(req, res, next) {
        let resData = await materialServices.createMaterial(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMaterialsAll(req, res, next) {
        let resData = await materialServices.getMaterialsAll(req, next)
        return res.status(resData.status).json(resData)
    }

    async getMyMaterial(req, res, next) {
        let resData = await materialServices.getMyMaterial(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateMaterial(req, res, next) {
        let resData = await materialServices.updateMaterial(req, next)
        return res.status(resData.status).json(resData)
    }

    async deleteMaterial(req, res, next) {
        let resData = await materialServices.deleteMaterial(req, next)
        return res.status(resData.status).json(resData)
    }
}

const materialController = new MaterialController()
export default materialController