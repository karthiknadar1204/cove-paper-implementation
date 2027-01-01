import openai, { model } from '../utils/openai.js';

async function baselineGenerator(question) {
  const response = await openai.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: 'You are a helpful assistant. Provide a direct answer to the question.' },
      { role: 'user', content: question },
    ],
  });
  return response.choices[0].message.content.trim();
}

export default baselineGenerator;
