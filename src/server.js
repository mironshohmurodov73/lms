import express from 'express'
import { configDotenv } from 'dotenv'
configDotenv()
import fileUpload from 'express-fileupload'
import path from 'path'
import appRouter from './routers/index.js'

const app = express()
app.use(express.json())
app.use(fileUpload())
app.use('/uploads', express.static(path.join(process.cwd(),'src', 'uploads')))
app.use(appRouter)

app.listen(process.env.PORT, () => console.log('Server is running...'))