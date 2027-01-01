import 'dotenv/config'
import OpenAI from 'openai'

export const model = 'gpt-4o-mini'
export default new OpenAI()
