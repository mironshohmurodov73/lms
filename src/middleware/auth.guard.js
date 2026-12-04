import { BadRequestError, InternalServerError, UnauthorizedError } from "../utils/error.js"
import JWT from 'jsonwebtoken'
export default (req, res, next) => {
    try {
        const { token } = req.headers
        if(!token) {
            return next(new UnauthorizedError(401, 'Unauthorized!'))
        }
        const user = JWT.verify(token, process.env.SECRET_KEY)
        req.user = user
        next()
    } catch (error) {
        if(error.name == 'JsonWebTokenError') {
            return next(new BadRequestError(400, error))
        } else if (error.name == 'TokenExpiredError') {
            return next(new BadRequestError(400, 'Token Expired!'))
        }
        else {
            return next(new InternalServerError(500, error))
        }
    }
}