import { useState } from 'react'
import { motion } from 'framer-motion'
import FeedbackOverlay from './FeedbackOverlay'
import { validateProduction } from '../utils/validators'

function ProductionCard({ item, onAnswer }) {
  const [text, setText] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [result, setResult] = useState(null)
  const [startTime] = useState(Date.now())
  const [showHint, setShowHint] = useState(false)

  const handleChange = (e) => {
    setText(e.target.value)
  }

  const handleSubmit = () => {
    if (!text.trim()) {
      alert('Escribí una oración')
      return
    }

    const validation = validateProduction({
      text,
      targets: item.targets,
      focus: item.focus
    })

    setResult(validation)
    setShowFeedback(true)

    const timeMs = Date.now() - startTime

    if (onAnswer) {
      onAnswer({
        itemId: item.id,
        correct: validation.correct,
        text,
        targets: item.targets,
        focus: item.focus,
        timeMs
      })
    }
  }

  const handleClose = () => {
    setShowFeedback(false)
    // Don't clear text - let user edit if incorrect
  }

  const getExamples = () => {
    // Provide example sentences based on focus
    const examples = {
      destino: 'Voy para la oficina',
      trayecto: 'Caminé por el parque',
      direccion: 'Voy a Rosario',
      interior: 'Estoy en casa',
      origen: 'Vengo de Buenos Aires'
    }

    if (Array.isArray(item.focus)) {
      return item.focus.map(f => examples[f]).filter(Boolean)
    }
    return [examples[item.focus]].filter(Boolean)
  }

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* Instructions */}
      <div style={{
        backgroundColor: '#f0fdf4',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '24px',
        border: '1px solid #bbf7d0'
      }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#15803d' }}>
          ✍️ Producción libre
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#166534' }}>
          Escribí tu propia oración usando las preposiciones indicadas.
        </p>
      </div>

      {/* Prompt */}
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '12px',
        border: '2px solid #e5e7eb',
        marginBottom: '24px'
      }}>
        <p style={{
          fontSize: '18px',
          lineHeight: '1.6',
          color: '#1f2937',
          marginBottom: '16px'
        }}>
          {item.prompt}
        </p>

        {/* Focus hints */}
        {item.focus && (
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap'
          }}>
            {(Array.isArray(item.focus) ? item.focus : [item.focus]).map((f) => (
              <span
                key={f}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#f3f4f6',
                  borderRadius: '6px',
                  fontSize: '13px',
                  color: '#6b7280',
                  fontWeight: '500'
                }}
              >
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Target prepositions */}
        <div style={{
          marginTop: '12px',
          padding: '12px',
          backgroundColor: '#fef3c7',
          borderRadius: '8px'
        }}>
          <p style={{
            margin: 0,
            fontSize: '14px',
            color: '#92400e'
          }}>
            <strong>Preposiciones a usar:</strong> {item.targets.join(', ')}
          </p>
        </div>
      </div>

      {/* Text input */}
      <motion.textarea
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        value={text}
        onChange={handleChange}
        placeholder="Escribí tu oración aquí..."
        style={{
          width: '100%',
          minHeight: '120px',
          padding: '16px',
          fontSize: '16px',
          lineHeight: '1.6',
          borderRadius: '10px',
          border: '2px solid #d1d5db',
          resize: 'vertical',
          fontFamily: 'inherit',
          marginBottom: '16px',
          boxSizing: 'border-box'
        }}
      />

      {/* Character count */}
      <div style={{
        textAlign: 'right',
        fontSize: '13px',
        color: text.length < 5 ? '#ef4444' : '#6b7280',
        marginBottom: '16px'
      }}>
        {text.length} caracteres {text.length < 5 && '(mínimo 5)'}
      </div>

      {/* Help button */}
      <button
        onClick={() => setShowHint(!showHint)}
        style={{
          padding: '8px 16px',
          fontSize: '14px',
          borderRadius: '8px',
          border: '1px solid #d1d5db',
          backgroundColor: 'white',
          color: '#6b7280',
          cursor: 'pointer',
          marginBottom: '16px'
        }}
      >
        {showHint ? '🙈 Ocultar ejemplos' : '💡 Ver ejemplos'}
      </button>

      {/* Hint examples */}
      {showHint && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          style={{
            backgroundColor: '#f9fafb',
            padding: '16px',
            borderRadius: '8px',
            marginBottom: '16px',
            border: '1px solid #e5e7eb'
          }}
        >
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '8px',
            fontWeight: '500'
          }}>
            Ejemplos de oraciones:
          </p>
          <ul style={{
            margin: 0,
            paddingLeft: '20px',
            fontSize: '14px',
            color: '#6b7280',
            lineHeight: '1.8'
          }}>
            {getExamples().map((ex, i) => (
              <li key={i}>{ex}</li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Submit button */}
      <motion.button
        whileHover={{ scale: text.length >= 5 ? 1.02 : 1 }}
        whileTap={{ scale: text.length >= 5 ? 0.98 : 1 }}
        onClick={handleSubmit}
        disabled={text.length < 5}
        style={{
          width: '100%',
          padding: '18px',
          fontSize: '18px',
          fontWeight: 'bold',
          borderRadius: '10px',
          border: 'none',
          backgroundColor: text.length >= 5 ? '#10b981' : '#d1d5db',
          color: 'white',
          cursor: text.length >= 5 ? 'pointer' : 'not-allowed',
          opacity: text.length >= 5 ? 1 : 0.6
        }}
      >
        Enviar respuesta
      </motion.button>

      {/* Feedback */}
      <FeedbackOverlay
        visible={showFeedback}
        correct={result?.correct}
        message={result?.explanation}
        onClose={handleClose}
      />
    </div>
  )
}

export default ProductionCard
