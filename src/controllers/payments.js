import paymentServices from '../services/payments.js'
class PaymentController {
    async createPayment(req, res, next) {
        let resData = await paymentServices.createPayment(req, next)
        return res.status(resData.status).json(resData)
    }

    async getPayments(req, res, next) {
        let resData = await paymentServices.getPayments(req, next)
        return res.status(resData.status).json(resData)
    }
}

const paymentController = new PaymentController()
export default paymentController