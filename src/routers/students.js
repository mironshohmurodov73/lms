import express from 'express'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
import studentController from '../controllers/students.js'
import middleware from '../middleware/validation.js'
const router = express.Router()
router
    .get('/students', authGuard, roleGuard('admin'), studentController.getAllStudents)
    .get('/students/one', authGuard, roleGuard('admin'), middleware.checkStudentId, studentController.getOneStudent)
    .delete('/students', authGuard, roleGuard('admin'), middleware.checkStudentId, studentController.deleteStudent)
    .get('/students/my/courses', authGuard, roleGuard('student'), studentController.getMyCourses)
    .get('/students/course', authGuard, roleGuard('student'), studentController.getCourse)
export default router