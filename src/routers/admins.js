import express from 'express'
import adminController from '../controllers/admins.js'
import middleware from '../middleware/validation.js'
const router = express.Router()

router
    .get('/admins/all', adminController.getAllAdmins)
    .post('/admins', middleware.createAdmin , adminController.createAdmin)
    .delete('/admins/:id', middleware.checkId('admins'), adminController.deleteAdmin)
    .put('/admins/:id', middleware.checkId('admins'), middleware.checkData, adminController.updateAdmin)
export default router