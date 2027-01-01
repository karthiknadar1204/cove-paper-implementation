import express from 'express'
import cors from 'cors'
import chatRoutes from './routes/chat.js'

const app = express()
const port = Number(process.env.PORT ?? 3004)

app.use(cors({ methods: ['GET', 'POST', 'OPTIONS'], allowedHeaders: ['Content-Type'] }))
app.use(express.json())
app.get('/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api', chatRoutes)

app.listen(port, () => console.log(`Server listening on port ${port}`))
