import express from 'express'
import adminController from '../controllers/admins.js'
import middleware from '../middleware/validation.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
const router = express.Router()

router
    .get('/admins/all', authGuard, roleGuard('admin'), adminController.getAllAdmins)
    .post('/admins',authGuard, roleGuard('admin'), middleware.createAdmin , adminController.createAdmin)
    .delete('/admins/:id', authGuard, roleGuard('admin'), middleware.checkId('admins'), adminController.deleteAdmin)
    .put('/admins/:id', authGuard, roleGuard('admin'), middleware.checkId('admins'), middleware.checkData, adminController.updateAdmin)
export default router