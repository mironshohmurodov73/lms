import express from 'express'
import examController from '../controllers/exams.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
import middleware from '../middleware/validation.js'
const router = express.Router()
router
    .post('/exams', authGuard, roleGuard('teacher'), middleware.createExam, examController.createExam)
    .get('/exams', authGuard, roleGuard('admin'), examController.getAllExams)
    .get('/exams/my', authGuard, roleGuard('teacher'), examController.getMyExams)
    .put('/exams', authGuard, roleGuard('teacher'), middleware.checkExam, examController.updateExam)
    .delete('/exams', authGuard, roleGuard('teacher'), middleware.checkIdExam, examController.deleteExam)
export default router