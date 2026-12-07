import express from 'express'
import homeworkController from '../controllers/homeworks.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
import middleware from '../middleware/validation.js'
const router = express.Router()
router
    .post('/homeworks', authGuard, roleGuard('teacher'), middleware.createHomework, homeworkController.createHomework)
    .get('/homeworks', authGuard, roleGuard('admin'), homeworkController.getHomeworksAll)
    .get('/homeworks/my', authGuard, roleGuard('teacher'), homeworkController.getMyHomework)
    .put('/homeworks', authGuard, roleGuard('teacher'), middleware.checkHomework, homeworkController.updateHomework)
    .delete('/homeworks', authGuard, roleGuard('teacher'), middleware.checkIdHomework, homeworkController.deleteHomework)
export default router