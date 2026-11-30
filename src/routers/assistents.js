import express from 'express'
import assistentController from '../controllers/assistents.js'
import middleware from '../middleware/validation.js'
const router = express.Router()

router
    .post('/assistents', middleware.createAssistent, assistentController.createAssistent)
    .get('/assistents', assistentController.getAssistents)
    .delete('/assistents/:id', middleware.checkId('assistents'), assistentController.deleteAssistent)
    .put('/assistents/:id', middleware.checkId('assistents'), middleware.checkAssistentData, assistentController.updateAssistent)

export default router