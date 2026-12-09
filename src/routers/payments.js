import express from 'express'
import authGuard from '../middleware/auth.guard.js'
import roleGuard from '../middleware/role.guard.js'
import paymentController from '../controllers/payments.js'
import middleware from '../middleware/validation.js'
const router = express.Router()
router
    .post('/payments', authGuard, roleGuard('admin'), middleware.createPayment, paymentController.createPayment)
    .get('/payments', authGuard, roleGuard('admin'), paymentController.getPayments)
export default router