import categoryServices from "../services/categories.js"
class CategoryController {
    async createCategory(req, res, next) {
        let resData = await categoryServices.createCategory(req, next)
        return res.status(resData.status).json(resData)
    }

    async getCategories(req, res, next) {
        let resData = await categoryServices.getCategories(req, next)
        return res.status(resData.status).json(resData)
    }

    async updateCategory(req, res, next) {
        let resData = await categoryServices.updateCategory(req, next)
        return res.status(resData.status).json(resData)
    }
    
    async deleteCategory(req, res, next) {
        let resData = await categoryServices.deleteCategory(req, next)
        return res.status(resData.status).json(resData)
    }
} 

const categoryController = new CategoryController()
export default categoryController