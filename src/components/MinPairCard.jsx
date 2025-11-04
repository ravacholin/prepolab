import { useState } from 'react'
import { motion } from 'framer-motion'
import FeedbackOverlay from './FeedbackOverlay'
import { validateMinPair, getFeedbackMessage } from '../utils/validators'

function MinPairCard({ item, onAnswer }) {
  const [selectedPair, setSelectedPair] = useState(null) // 0 or 1
  const [selectedPrep, setSelectedPrep] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [result, setResult] = useState(null)
  const [startTime] = useState(Date.now())

  const handlePairSelect = (index) => {
    setSelectedPair(index)
    setSelectedPrep(null) // Reset prep selection when switching pairs
  }

  const handlePrepSelect = (prep) => {
    setSelectedPrep(prep)
  }

  const handleSubmit = () => {
    if (selectedPair === null || !selectedPrep) {
      alert('Seleccioná una oración y una preposición')
      return
    }

    const stimulus = item.stimulus[selectedPair]
    const focusHint = stimulus.caption.match(/\(([^)]+)\)/)
    const focus = focusHint ? focusHint[1] : 'general'

    const validation = validateMinPair({
      selected: selectedPrep,
      focus,
      item
    })

    setResult(validation)
    setShowFeedback(true)

    // Record attempt time
    const timeMs = Date.now() - startTime

    // Notify parent
    if (onAnswer) {
      onAnswer({
        itemId: item.id,
        correct: validation.correct,
        selected: selectedPrep,
        expected: validation.expected,
        focus,
        timeMs
      })
    }
  }

  const handleClose = () => {
    setShowFeedback(false)
    // Could reset or move to next item here
  }

  return (
    <div style={{
      maxWidth: '700px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* Instructions */}
      <div style={{
        backgroundColor: '#f0f9ff',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '24px',
        border: '1px solid #bae6fd'
      }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#0369a1' }}>
          Pares mínimos
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#0c4a6e' }}>
          Seleccioná una oración, elegí la preposición correcta y confirmá tu respuesta.
        </p>
      </div>

      {/* Stimulus pairs */}
      <div style={{
        display: 'grid',
        gap: '16px',
        marginBottom: '24px'
      }}>
        {item.stimulus.map((stim, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handlePairSelect(index)}
            style={{
              padding: '20px',
              borderRadius: '12px',
              border: selectedPair === index ? '3px solid #3b82f6' : '2px solid #e5e7eb',
              backgroundColor: selectedPair === index ? '#eff6ff' : 'white',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <p style={{
              margin: 0,
              fontSize: '18px',
              lineHeight: '1.6',
              color: '#1f2937'
            }}>
              {stim.caption}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Preposition buttons */}
      {selectedPair !== null && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            marginBottom: '24px'
          }}
        >
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            marginBottom: '12px'
          }}>
            Elegí la preposición:
          </p>
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            {item.targets.map((prep) => (
              <motion.button
                key={prep}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handlePrepSelect(prep)}
                style={{
                  padding: '12px 24px',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  borderRadius: '8px',
                  border: selectedPrep === prep ? '3px solid #3b82f6' : '2px solid #d1d5db',
                  backgroundColor: selectedPrep === prep ? '#3b82f6' : 'white',
                  color: selectedPrep === prep ? 'white' : '#374151',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {prep}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Submit button */}
      {selectedPrep && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '16px',
            fontSize: '18px',
            fontWeight: 'bold',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: '#10b981',
            color: 'white',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
        >
          Confirmar respuesta
        </motion.button>
      )}

      {/* Feedback overlay */}
      <FeedbackOverlay
        visible={showFeedback}
        correct={result?.correct}
        message={result?.explanation}
        onClose={handleClose}
      />
    </div>
  )
}

export default MinPairCard
