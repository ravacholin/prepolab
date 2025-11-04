import { useState } from 'react'
import { motion } from 'framer-motion'
import SchemaVisualizer from './SchemaVisualizer'
import FeedbackOverlay from './FeedbackOverlay'
import { validateLabFocus } from '../utils/validators'

function LabScene({ item, onAnswer }) {
  const [selectedFocus, setSelectedFocus] = useState(null)
  const [showSchema, setShowSchema] = useState(true)
  const [showFeedback, setShowFeedback] = useState(false)
  const [result, setResult] = useState(null)
  const [startTime] = useState(Date.now())

  const handleFocusSelect = (focus) => {
    setSelectedFocus(focus)
  }

  const handleConfirm = () => {
    if (!selectedFocus) {
      alert('Primero seleccioná un foco')
      return
    }

    const suggestedPrep = item.preferred[selectedFocus]

    const validation = validateLabFocus({
      selectedFocus,
      preposition: suggestedPrep,
      item
    })

    setResult({
      ...validation,
      focus: selectedFocus,
      preposition: suggestedPrep
    })
    setShowFeedback(true)

    const timeMs = Date.now() - startTime

    if (onAnswer) {
      onAnswer({
        itemId: item.id,
        correct: validation.correct,
        selectedFocus,
        suggestedPrep,
        timeMs
      })
    }
  }

  const handleClose = () => {
    setShowFeedback(false)
  }

  // Get focus color
  const getFocusColor = (focus) => {
    const colors = {
      destino: '#3b82f6',
      trayecto: '#f59e0b',
      direccion: '#3b82f6',
      interior: '#8b5cf6',
      origen: '#10b981'
    }
    return colors[focus] || '#6b7280'
  }

  // Get focus icon
  const getFocusIcon = (focus) => {
    const icons = {
      destino: '🎯',
      trayecto: '🛤️',
      direccion: '➡️',
      interior: '📦',
      origen: '🏁'
    }
    return icons[focus] || '📍'
  }

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px'
    }}>
      {/* Instructions */}
      <div style={{
        backgroundColor: '#fef3c7',
        padding: '16px',
        borderRadius: '8px',
        marginBottom: '24px',
        border: '1px solid #fcd34d'
      }}>
        <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', color: '#92400e' }}>
          🔬 Laboratorio de escenas
        </h3>
        <p style={{ margin: 0, fontSize: '14px', color: '#78350f' }}>
          {item.prompt}
        </p>
      </div>

      {/* Schema visualization */}
      {showSchema && item.schema && (
        <SchemaVisualizer
          schema={item.schema}
          focus={selectedFocus}
          preposition={selectedFocus ? item.preferred[selectedFocus] : null}
        />
      )}

      {/* Interactive scene */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '32px',
        marginBottom: '24px',
        border: '2px solid #e5e7eb',
        minHeight: '300px',
        position: 'relative'
      }}>
        {/* Scene illustration placeholder - This could be enhanced with actual SVG scenes */}
        <div style={{
          textAlign: 'center',
          marginBottom: '32px'
        }}>
          {/* Simple CABA map representation for por/para */}
          {item.schema.includes('destino') && (
            <svg width="100%" height="200" viewBox="0 0 600 200" style={{ maxWidth: '100%' }}>
              {/* Start location (Casa) */}
              <motion.g
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <circle cx="100" cy="100" r="30" fill="#10b981" opacity="0.2" />
                <text x="100" y="100" textAnchor="middle" fontSize="24">🏠</text>
                <text x="100" y="140" textAnchor="middle" fontSize="14" fill="#6b7280">Casa</text>
              </motion.g>

              {/* Path markers */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: selectedFocus === 'trayecto' ? 1 : 0.3 }}
                transition={{ duration: 0.5 }}
              >
                <circle cx="250" cy="80" r="20" fill="#f59e0b" opacity="0.2" />
                <text x="250" y="85" textAnchor="middle" fontSize="20">☕</text>
                <text x="250" y="110" textAnchor="middle" fontSize="12" fill="#f59e0b">Café</text>

                <circle cx="350" cy="120" r="20" fill="#f59e0b" opacity="0.2" />
                <text x="350" y="125" textAnchor="middle" fontSize="20">🌳</text>
                <text x="350" y="150" textAnchor="middle" fontSize="12" fill="#f59e0b">Parque</text>
              </motion.g>

              {/* Destination (Trabajo) */}
              <motion.g
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: selectedFocus === 'destino' ? 1.2 : 1
                }}
                transition={{ delay: 0.4 }}
              >
                <circle cx="500" cy="100" r="30" fill="#3b82f6" opacity="0.2" />
                <text x="500" y="100" textAnchor="middle" fontSize="24">🏢</text>
                <text x="500" y="140" textAnchor="middle" fontSize="14" fill="#6b7280">Trabajo</text>
              </motion.g>

              {/* Path line */}
              <motion.path
                d="M 130 100 Q 250 80, 350 120 Q 400 130, 470 100"
                stroke={selectedFocus === 'trayecto' ? '#f59e0b' : '#d1d5db'}
                strokeWidth={selectedFocus === 'trayecto' ? '4' : '2'}
                strokeDasharray="8,4"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </svg>
          )}

          {/* Simple location scene for a/en/de */}
          {item.schema.includes('direccion') && (
            <svg width="100%" height="200" viewBox="0 0 600 200" style={{ maxWidth: '100%' }}>
              {/* Origin point */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  scale: selectedFocus === 'origen' ? 1.2 : 1
                }}
              >
                <circle cx="100" cy="100" r="25" fill="#10b981" opacity="0.2" />
                <text x="100" y="105" textAnchor="middle" fontSize="24">🏠</text>
                <text x="100" y="140" textAnchor="middle" fontSize="14" fill="#10b981">
                  {selectedFocus === 'origen' ? 'DE aquí' : 'Origen'}
                </text>
              </motion.g>

              {/* Location/Interior */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  scale: selectedFocus === 'interior' ? 1.2 : 1
                }}
              >
                <rect x="275" y="50" width="100" height="100" rx="8" fill="#8b5cf6" opacity="0.1" stroke="#8b5cf6" strokeWidth="2" />
                <text x="325" y="105" textAnchor="middle" fontSize="24">🏛️</text>
                <text x="325" y="170" textAnchor="middle" fontSize="14" fill="#8b5cf6">
                  {selectedFocus === 'interior' ? 'EN este lugar' : 'Rosario'}
                </text>
              </motion.g>

              {/* Direction arrow */}
              {selectedFocus === 'direccion' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.line
                    x1="140"
                    y1="100"
                    x2="260"
                    y2="100"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                  />
                  <text x="200" y="85" textAnchor="middle" fontSize="14" fill="#3b82f6" fontWeight="bold">
                    A Rosario →
                  </text>
                </motion.g>
              )}

              {/* Origin arrow */}
              {selectedFocus === 'origen' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.line
                    x1="260"
                    y1="100"
                    x2="140"
                    y2="100"
                    stroke="#10b981"
                    strokeWidth="4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                  />
                  <text x="200" y="130" textAnchor="middle" fontSize="14" fill="#10b981" fontWeight="bold">
                    ← Vengo DE aquí
                  </text>
                </motion.g>
              )}
            </svg>
          )}
        </div>

        {/* Focus selection hint */}
        {!selectedFocus && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              color: '#9ca3af',
              fontSize: '14px',
              marginTop: '16px'
            }}
          >
            ↓ Elegí un foco para explorar ↓
          </motion.div>
        )}
      </div>

      {/* Focus buttons */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '12px',
        marginBottom: '24px'
      }}>
        {item.schema.map((focus) => (
          <motion.button
            key={focus}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleFocusSelect(focus)}
            style={{
              padding: '16px',
              borderRadius: '10px',
              border: selectedFocus === focus ? `3px solid ${getFocusColor(focus)}` : '2px solid #e5e7eb',
              backgroundColor: selectedFocus === focus ? `${getFocusColor(focus)}15` : 'white',
              color: selectedFocus === focus ? getFocusColor(focus) : '#6b7280',
              fontSize: '16px',
              fontWeight: selectedFocus === focus ? 'bold' : 'normal',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span style={{ fontSize: '24px' }}>{getFocusIcon(focus)}</span>
            <span style={{ textTransform: 'capitalize' }}>{focus}</span>
            {selectedFocus === focus && item.preferred[focus] && (
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  fontSize: '20px',
                  fontWeight: 'bold'
                }}
              >
                → {item.preferred[focus]}
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>

      {/* Confirm button */}
      {selectedFocus && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleConfirm}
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
          Confirmar: {selectedFocus} → {item.preferred[selectedFocus]}
        </motion.button>
      )}

      {/* Feedback */}
      <FeedbackOverlay
        visible={showFeedback}
        correct={result?.correct}
        message={result?.explanation}
        onClose={handleClose}
        explanation={item.explanation}
      />
    </div>
  )
}

export default LabScene
