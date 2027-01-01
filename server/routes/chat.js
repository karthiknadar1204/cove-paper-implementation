import express from 'express'
import baselineGenerator from '../agents/agent1.js'
import verificationPlanner from '../agents/agent2.js'
import verificationExecutor from '../agents/agent3.js'
import finalResponseGenerator from '../agents/agent4.js'

const router = express.Router()

router.post('/chat', async (req, res) => {
    const message = req.body?.message
    if (typeof message !== 'string' || !message.trim()) {
        return res.status(400).json({ error: 'Enter a question.' })
    }

    try {
        const draft = await baselineGenerator(message)
        const questions = await verificationPlanner(message, draft)
        const verifications = await verificationExecutor(questions)
        const answer = await finalResponseGenerator(message, draft, verifications)
        res.json({ message: answer })
    } catch (error) {
        console.error('Chat request failed', error.status, error.code)
        res.status(error.status === 429 ? 429 : 502).json({
            error: 'The verification service is unavailable. Please try again later.'
        })
    }
})

export default router
