import { useState } from 'react'

export default function App() {
  const [text, setText] = useState('')
  const [result, setResult] = useState('')

  async function analisar() {
    const response = await fetch('http://localhost:3000/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text })
    })

    const data = await response.json()
    setResult(data.analysis || data.error)
  }

  return (
    <div className="container">
      <h1>Analisador de Contratos IA</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Cole seu contrato aqui..."
      />

      <button onClick={analisar}>
        Analisar Contrato
      </button>

      <div className="resultado">
        {result}
      </div>
    </div>
  )
}