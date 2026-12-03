import express from 'express'
import middleware from '../middleware/validation.js'
import categoryController from '../controllers/categories.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
const router = express.Router()
    router.post('/categories', authGuard, roleGuard('admin'), middleware.checkCategory, categoryController.createCategory)
    router.get('/categories', authGuard, roleGuard('admin', 'teacher'), categoryController.getCategories)
    router.put('/categories/:id', authGuard, roleGuard('admin'), middleware.checkId('categories'), categoryController.updateCategory)
    router.delete('/categories/:id', authGuard, roleGuard('admin'), middleware.checkId('categories'), categoryController.deleteCategory)
export default router