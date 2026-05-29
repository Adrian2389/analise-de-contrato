import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { GoogleGenerativeAI } from '@google/generative-ai'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

app.post('/api/analyze', async (req, res) => {
  try {
    const { text } = req.body

    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash'
    })

    const result = await model.generateContent(
      'Analise juridicamente este contrato: ' + text
    )

    const response = await result.response

    res.json({
      analysis: response.text()
    })

  } catch (error) {
    res.status(500).json({
      error: 'Erro ao analisar contrato'
    })
  }
})

app.listen(3000, () => {
  console.log('Servidor rodando')
})