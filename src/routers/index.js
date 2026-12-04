import express from 'express'
import adminsRouter from './admins.js'
import teacherRouter from './teachers.js'
import assistentRouter from './assistents.js'
import categoryRouter from './categories.js'
import courseRouter from './courses.js'
import authRouter from './auth.js'
import sectionRouter from './sections.js'
import lessonRouter from './lessons.js'
const app = express()
app.use('/api/v1', adminsRouter)
app.use('/api/v1', teacherRouter)
app.use('/api/v1', assistentRouter)
app.use('/api/v1', categoryRouter)
app.use('/api/v1', courseRouter)
app.use('/api/v1', authRouter)
app.use('/api/v1', sectionRouter)
app.use('/api/v1', lessonRouter)

export default app