import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useContentStore } from '../stores/contentStore'
import { useUserStore } from '../stores/userStore'
import { useSRSStore } from '../stores/srsStore'
import LabScene from '../components/LabScene'
import MinPairCard from '../components/MinPairCard'
import InputStructured from '../components/InputStructured'
import ProductionCard from '../components/ProductionCard'
import { saveAttempt } from '../utils/db'

function Lesson() {
  const { block, prep } = useParams()
  const navigate = useNavigate()

  // Stores
  const getLesson = useContentStore(state => state.getLesson)
  const getLessonItems = useContentStore(state => state.getLessonItems)
  const recordItemAttempt = useUserStore(state => state.recordItemAttempt)
  const markLessonCompleted = useUserStore(state => state.markLessonCompleted)
  const scheduleCard = useSRSStore(state => state.scheduleCard)

  // State
  const [lesson, setLesson] = useState(null)
  const [items, setItems] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [attempts, setAttempts] = useState([])
  const [lessonStartTime] = useState(Date.now())

  // Load lesson data
  useEffect(() => {
    const lessonData = getLesson(block, prep)
    if (!lessonData) {
      console.error('Lesson not found:', block, prep)
      return
    }

    setLesson(lessonData)

    const lessonItems = getLessonItems(block, prep)
    setItems(lessonItems)
  }, [block, prep, getLesson, getLessonItems])

  // Handle answer from any component
  const handleAnswer = async (answer) => {
    // Record attempt in user store
    recordItemAttempt(answer.itemId, answer.correct, answer.timeMs)

    // Save to IndexedDB
    try {
      await saveAttempt({
        itemId: answer.itemId,
        blockId: block,
        prepId: prep,
        correct: answer.correct,
        timestamp: Date.now(),
        responseTime: answer.timeMs,
        response: answer
      })
    } catch (error) {
      console.error('Failed to save attempt:', error)
    }

    // Schedule SRS card if there's a focus
    if (answer.focus) {
      scheduleCard(answer.itemId, answer.focus, answer.correct)
    }

    // Track attempts
    setAttempts([...attempts, answer])

    // Auto-advance after a short delay (handled by component feedback)
  }

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      completeLesson()
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const completeLesson = () => {
    // Calculate accuracy
    const correctAttempts = attempts.filter(a => a.correct).length
    const accuracy = attempts.length > 0 ? (correctAttempts / attempts.length) * 100 : 0

    // Mark lesson as completed
    markLessonCompleted(block, prep, accuracy)

    // Navigate to completion screen or home
    navigate('/', { state: { completedLesson: { block, prep, accuracy } } })
  }

  // Render current item
  const renderCurrentItem = () => {
    if (!items || items.length === 0) {
      return (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
          No hay ejercicios disponibles para esta lección.
        </div>
      )
    }

    const item = items[currentIndex]
    if (!item) return null

    const props = {
      item,
      onAnswer: handleAnswer,
      key: item.id
    }

    switch (item.type) {
      case 'lab':
        return <LabScene {...props} />
      case 'min_pair':
        return <MinPairCard {...props} />
      case 'input_structured':
        return <InputStructured {...props} />
      case 'production':
        return <ProductionCard {...props} />
      default:
        return (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <p>Tipo de ejercicio no implementado: {item.type}</p>
          </div>
        )
    }
  }

  if (!lesson) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>Cargando lección...</p>
      </div>
    )
  }

  const currentItem = items[currentIndex]

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      paddingBottom: '40px'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e7eb',
        padding: '20px',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          {/* Back button */}
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '8px 16px',
              backgroundColor: 'transparent',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              color: '#6b7280'
            }}
          >
            ← Volver
          </button>

          {/* Title */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <h1 style={{
              margin: '0 0 4px 0',
              fontSize: '20px',
              color: '#1f2937'
            }}>
              {lesson.label}
            </h1>
            <p style={{
              margin: 0,
              fontSize: '14px',
              color: '#6b7280'
            }}>
              Bloque {block.toUpperCase()}
            </p>
          </div>

          {/* Progress */}
          <div style={{
            padding: '8px 16px',
            backgroundColor: '#f3f4f6',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: '500',
            color: '#374151'
          }}>
            {currentIndex + 1} / {items.length}
          </div>
        </div>

        {/* Progress bar */}
        <div style={{
          maxWidth: '1200px',
          margin: '16px auto 0',
          height: '6px',
          backgroundColor: '#e5e7eb',
          borderRadius: '3px',
          overflow: 'hidden'
        }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${((currentIndex + 1) / items.length) * 100}%`
            }}
            transition={{ duration: 0.3 }}
            style={{
              height: '100%',
              backgroundColor: '#3b82f6',
              borderRadius: '3px'
            }}
          />
        </div>
      </div>

      {/* Item type badge */}
      {currentItem && (
        <div style={{
          maxWidth: '1200px',
          margin: '24px auto 0',
          padding: '0 20px'
        }}>
          <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            backgroundColor: getItemTypeColor(currentItem.type),
            color: 'white',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            {getItemTypeName(currentItem.type)}
          </div>
        </div>
      )}

      {/* Current item */}
      <div style={{ padding: '20px 0' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {renderCurrentItem()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div style={{
        maxWidth: '800px',
        margin: '32px auto',
        padding: '0 20px',
        display: 'flex',
        gap: '16px',
        justifyContent: 'space-between'
      }}>
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '8px',
            border: '2px solid #d1d5db',
            backgroundColor: 'white',
            color: currentIndex === 0 ? '#9ca3af' : '#374151',
            cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
            opacity: currentIndex === 0 ? 0.5 : 1
          }}
        >
          ← Anterior
        </button>

        <button
          onClick={handleNext}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: '600',
            borderRadius: '8px',
            border: 'none',
            backgroundColor: currentIndex === items.length - 1 ? '#10b981' : '#3b82f6',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          {currentIndex === items.length - 1 ? 'Finalizar lección ✓' : 'Siguiente →'}
        </button>
      </div>

      {/* Attempts summary */}
      {attempts.length > 0 && (
        <div style={{
          maxWidth: '800px',
          margin: '32px auto',
          padding: '16px 20px',
          backgroundColor: 'white',
          borderRadius: '12px',
          border: '1px solid #e5e7eb'
        }}>
          <p style={{
            margin: '0 0 8px 0',
            fontSize: '14px',
            color: '#6b7280',
            fontWeight: '500'
          }}>
            Progreso en esta sesión:
          </p>
          <div style={{ display: 'flex', gap: '4px' }}>
            {attempts.map((attempt, i) => (
              <div
                key={i}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '4px',
                  backgroundColor: attempt.correct ? '#22c55e' : '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}
                title={attempt.correct ? 'Correcto' : 'Incorrecto'}
              >
                {attempt.correct ? '✓' : '✗'}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Helper functions
function getItemTypeName(type) {
  const names = {
    lab: '🔬 Laboratorio',
    min_pair: '🔄 Pares mínimos',
    input_structured: '📝 Input',
    production: '✍️ Producción'
  }
  return names[type] || type
}

function getItemTypeColor(type) {
  const colors = {
    lab: '#f59e0b',
    min_pair: '#3b82f6',
    input_structured: '#8b5cf6',
    production: '#10b981'
  }
  return colors[type] || '#6b7280'
}

export default Lesson