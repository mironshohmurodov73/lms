import express from 'express'
import authController from '../controllers/auth.js'
import middleware from '../middleware/validation.js'
const router = express.Router()

router
    .post('/login', middleware.checkLogin, authController.login)
    .post('/register', middleware.register, authController.register)

export default router