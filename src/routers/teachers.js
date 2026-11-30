import express from 'express'
import middleware from '../middleware/validation.js'
import teacherController from '../controllers/teachers.js'
const router = express.Router()
router 
    .post('/teachers', middleware.createTeacher, teacherController.createTeacher)
    .get('/teachers/all', teacherController.getAllTeachers)
    .delete('/teachers/:id', middleware.checkId('teachers'), teacherController.deleteTeacher)
    .put('/teachers/:id', middleware.checkId('teachers'), middleware.checkTeacherData, teacherController.updateTeacher)
export default router