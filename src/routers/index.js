import express from 'express'
import adminsRouter from './admins.js'
import teacherRouter from './teachers.js'
import assistentRouter from './assistents.js'
import categoryRouter from './categories.js'
import courseRouter from './courses.js'
const app = express()
app.use('/api/v1', adminsRouter)
app.use('/api/v1', teacherRouter)
app.use('/api/v1', assistentRouter)
app.use('/api/v1', categoryRouter)
app.use('/api/v1', courseRouter)

export default app