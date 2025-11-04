import { useState } from 'react'
import { motion } from 'framer-motion'
import FeedbackOverlay from './FeedbackOverlay'
import { validateInput } from '../utils/validators'

function InputStructured({ item, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [result, setResult] = useState(null)
  const [startTime] = useState(Date.now())

  const handleSelect = (option) => {
    setSelected(option)
  }

  const handleSubmit = () => {
    if (!selected) {
      alert('Seleccioná una preposición')
      return
    }

    const validation = validateInput({
      answer: item.answer,
      selected,
      focus: item.focus,
      item
    })

    setResult(validation)
    setShowFeedback(true)

    const timeMs = Date.now() - startTime

    if (onAnswer) {
      onAnswer({
        itemId: item.id,
        correct: validation.correct,
        selected,
        expected: item.answer,
        focus: item.focus,
        timeMs
      })
    }
  }

  const handleClose = () => {
    setShowFeedback(false)
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* Instructions */}
      <div style={{
        backgroundColor: '#eff6ff',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '24px',
        border: '1px solid #bfdbfe'
      }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#1e40af' }}>
          📝 Input estructurado
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#1e3a8a' }}>
          Elegí la preposición correcta según el contexto.
        </p>
      </div>

      {/* Prompt with blank */}
      <div style={{
        backgroundColor: 'white',
        padding: '32px',
        borderRadius: '12px',
        border: '2px solid #e5e7eb',
        marginBottom: '24px',
        textAlign: 'center'
      }}>
        <p style={{
          fontSize: '22px',
          lineHeight: '1.6',
          color: '#1f2937',
          fontWeight: '500',
          margin: 0
        }}>
          {item.prompt}
        </p>

        {item.focus && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              marginTop: '16px',
              padding: '12px',
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              display: 'inline-block'
            }}
          >
            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: 0
            }}>
              💡 Pista: foco en <strong>{item.focus}</strong>
            </p>
          </motion.div>
        )}
      </div>

      {/* Options */}
      <div style={{
        display: 'flex',
        gap: '12px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        marginBottom: '24px'
      }}>
        {item.options.map((option) => (
          <motion.button
            key={option}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(option)}
            style={{
              padding: '20px 32px',
              fontSize: '24px',
              fontWeight: 'bold',
              borderRadius: '12px',
              border: selected === option ? '4px solid #3b82f6' : '2px solid #d1d5db',
              backgroundColor: selected === option ? '#3b82f6' : 'white',
              color: selected === option ? 'white' : '#374151',
              cursor: 'pointer',
              minWidth: '100px',
              transition: 'all 0.2s'
            }}
          >
            {option}
          </motion.button>
        ))}
      </div>

      {/* Submit button */}
      {selected && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '18px',
            fontSize: '18px',
            fontWeight: 'bold',
            borderRadius: '10px',
            border: 'none',
            backgroundColor: '#10b981',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          Confirmar respuesta
        </motion.button>
      )}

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

export default InputStructured
