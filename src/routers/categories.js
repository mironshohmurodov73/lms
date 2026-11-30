import express from 'express'
import middleware from '../middleware/validation.js'
import categoryController from '../controllers/categories.js'
const router = express.Router()
    router.post('/categories', middleware.checkCategory, categoryController.createCategory)
    router.get('/categories', categoryController.getCategories)
    router.put('/categories/:id', middleware.checkId('categories'), categoryController.updateCategory)
    router.delete('/categories/:id', middleware.checkId('categories'), categoryController.deleteCategory)
export default router