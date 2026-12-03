import express from 'express'
import middleware from '../middleware/validation.js'
import teacherController from '../controllers/teachers.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
const router = express.Router()
router 
    .post('/teachers',authGuard, roleGuard('admin'), middleware.createTeacher, teacherController.createTeacher)
    .get('/teachers/all',authGuard, roleGuard('admin'), teacherController.getAllTeachers)
    .get('/teachers/one/:id', authGuard, roleGuard('teacher'), middleware.checkId('teachers'), teacherController.getOneTeacher)
    .delete('/teachers/:id', authGuard, roleGuard('admin'), middleware.checkId('teachers'), teacherController.deleteTeacher)
    .put('/teachers/:id',authGuard, roleGuard('teacher'), middleware.checkId('teachers'), middleware.checkTeacherData, teacherController.updateTeacher)
export default router