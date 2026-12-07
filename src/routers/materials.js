import express from 'express'
import materialController from '../controllers/materials.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
import middleware from '../middleware/validation.js'
const router = express.Router()
router
    .post('/materials', authGuard, roleGuard('teacher'), middleware.createMaterial, materialController.createMaterial)
    .get('/materials', authGuard, roleGuard('admin'), materialController.getMaterialsAll)
    .get('/materials/my', authGuard, roleGuard('teacher'), materialController.getMyMaterial)
    .put('/materials', authGuard, roleGuard('teacher'), middleware.checkMaterial, materialController.updateMaterial)
    .delete('/materials', authGuard, roleGuard('teacher'), middleware.checkIdMaterial, materialController.deleteMaterial)
    export default router