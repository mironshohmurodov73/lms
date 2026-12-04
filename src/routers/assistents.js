import express from 'express'
import assistentController from '../controllers/assistents.js'
import middleware from '../middleware/validation.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
const router = express.Router()

router
    .post('/assistents', authGuard, roleGuard('admin'), middleware.createAssistent, assistentController.createAssistent)
    .get('/assistents', authGuard, roleGuard('teacher', 'admin'), assistentController.getAssistents)
    .delete('/assistents', authGuard, roleGuard('admin'), assistentController.deleteAssistent)
    .put('/assistents', authGuard, roleGuard('admin'), middleware.checkAssistentData, assistentController.updateAssistent)

export default router