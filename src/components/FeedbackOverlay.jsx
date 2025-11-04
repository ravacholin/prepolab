import { motion, AnimatePresence } from 'framer-motion'

function FeedbackOverlay({ visible, correct, message, onClose, explanation }) {
  if (!visible) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '32px',
            maxWidth: '500px',
            width: '100%',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            border: correct ? '3px solid #22c55e' : '3px solid #ef4444'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, type: 'spring', damping: 15 }}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: correct ? '#22c55e' : '#ef4444',
              margin: '0 auto 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '48px'
            }}
          >
            {correct ? '✓' : '✗'}
          </motion.div>

          {/* Title */}
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: '16px',
            color: correct ? '#22c55e' : '#ef4444'
          }}>
            {correct ? '¡Correcto!' : 'No exactamente...'}
          </h2>

          {/* Message */}
          <p style={{
            fontSize: '16px',
            lineHeight: '1.6',
            textAlign: 'center',
            marginBottom: explanation ? '16px' : '24px',
            color: '#374151'
          }}>
            {message}
          </p>

          {/* Explanation */}
          {explanation && (
            <div style={{
              backgroundColor: '#f3f4f6',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '24px'
            }}>
              <p style={{
                fontSize: '14px',
                lineHeight: '1.5',
                color: '#6b7280',
                margin: 0
              }}>
                💡 {explanation}
              </p>
            </div>
          )}

          {/* Continue button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: correct ? '#22c55e' : '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}
          >
            Continuar
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default FeedbackOverlay
