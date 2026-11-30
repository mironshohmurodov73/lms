import categoryServices from "../services/categories.js"
class CategoryController {
    async createCategory(req, res) {
        let resData = await categoryServices.createCategory(req)
        return res.status(resData.status).json(resData)
    }

    async getCategories(req, res) {
        let resData = await categoryServices.getCategories()
        return res.status(resData.status).json(resData)
    }

    async updateCategory(req, res) {
        let resData = await categoryServices.updateCategory(req)
        return res.status(resData.status).json(resData)
    }
    
    async deleteCategory(req, res) {
        let resData = await categoryServices.deleteCategory(req)
        return res.status(resData.status).json(resData)
    }
} 

const categoryController = new CategoryController()
export default categoryController