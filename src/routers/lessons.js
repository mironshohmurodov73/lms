import express from 'express'
import lessonController from '../controllers/lessons.js'
import middleware from '../middleware/validation.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'

const router = express.Router()
router
    .post('/lessons', authGuard, roleGuard('teacher'), middleware.createLesson, lessonController.createLesson)
    .get('/lessons/my', authGuard, roleGuard('teacher'), lessonController.getMyLesson)
    .get('/lessons', authGuard, roleGuard('admin'), lessonController.getAllLessons)
    .put('/lessons', authGuard, roleGuard('teacher'), middleware.checkLesson, lessonController.updateLesson)
    .delete('/lessons', authGuard, roleGuard('teacher'), lessonController.deleteLesson)
export default router