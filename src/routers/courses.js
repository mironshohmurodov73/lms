import express from 'express'
import courseController from '../controllers/courses.js'
import middleware from '../middleware/validation.js'
const router = express.Router()

router
    .get('/courses', courseController.getCourses)
    .post('/courses', middleware.checkCourses, courseController.createCourse)
    .delete('/courses/:id', middleware.checkId('courses'), courseController.deleteCourse)
    .put('/courses/:id', middleware.checkId('courses'), middleware.checkCoursesData, courseController.updateCourse)
export default router