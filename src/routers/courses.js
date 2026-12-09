import express from 'express'
import courseController from '../controllers/courses.js'
import middleware from '../middleware/validation.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
const router = express.Router()

router
    .get('/courses',authGuard, roleGuard('admin'), courseController.getCourses)
    .get('/courses/public', middleware.checkCategoryId, courseController.getCoursesPublic)
    .get('/courses/one/public', middleware.checkCourseId, courseController.getOneCoursePublic)
    .get('/courses/my', authGuard, roleGuard('teacher'), courseController.getMyCourse)
    .post('/courses', authGuard, roleGuard('teacher'), middleware.checkCourses, courseController.createCourse)
    .delete('/courses/:id', authGuard, roleGuard('teacher'), middleware.checkId('courses'), courseController.deleteCourse)
    .put('/courses/:id',authGuard, roleGuard('teacher'), middleware.checkId('courses'), middleware.checkCoursesData, courseController.updateCourse)
    .post('/courses/buy', middleware.buyCourses, courseController.buyCourse)
export default router