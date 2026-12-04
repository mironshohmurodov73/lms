import express from 'express'
import sectionController from '../controllers/sections.js'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
import middleware from '../middleware/validation.js'
const router = express.Router()

router
    .get('/sections/my', authGuard, roleGuard('teacher'), sectionController.getMySection)
    .get('/sections', authGuard, roleGuard('admin'), sectionController.getSections)
    .post('/sections',authGuard, roleGuard('teacher'), middleware.createSection, sectionController.createSection)
    .delete('/sections', authGuard, roleGuard('teacher'), sectionController.deleteSection)
    .put('/sections', authGuard, roleGuard('teacher'), middleware.checkSection, sectionController.updateSection)
export default router