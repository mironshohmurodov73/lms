import { ForbiddenError } from "../utils/error.js"

export default (...roles) => {
    return (req, res, next) => {
        console.log(req.user)
        if(!roles.includes(req.user.role)) {
            return next(new ForbiddenError(403, 'Forbidden!'))
        }

        next()
    }
}
