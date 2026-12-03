import express from 'express'
import { configDotenv } from 'dotenv'
configDotenv()
import fileUpload from 'express-fileupload'
import path from 'path'
import appRouter from './routers/index.js'
import fs from 'fs'
import { getSystemErrorMap } from 'util'
const app = express()
app.use(express.json())
app.use(fileUpload())
app.use('/uploads', express.static(path.join(process.cwd(),'src', 'uploads')))
app.use(appRouter)



app.use((error, req, res, next) => {
    if(error.status < 500) {
        return res.status(error.status).json({
            status: error.status,
            message: error.message
        })
    } else {
        console.log(error)
        fs.appendFileSync(path.join(process.cwd(), 'src', 'logs', 'logger.txt'), `
            [${new Date().toLocaleString()}_${req.method}_${req.url}_${error.name}_${error.message}]
        `)
        return res.status(error.status).json({
            status: error.status,
            message: 'Internal Server Error!'
        })
        
    }
}) 
app.listen(process.env.PORT, () => console.log('Server is running...'))