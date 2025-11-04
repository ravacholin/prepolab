import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSRSStore } from '../stores/srsStore'
import { useContentStore } from '../stores/contentStore'
import { formatDueDate, getIntervalDescription, calculateRetention } from '../utils/srs'
import MinPairCard from '../components/MinPairCard'
import InputStructured from '../components/InputStructured'
import ProductionCard from '../components/ProductionCard'

function Review() {
  const navigate = useNavigate()

  // Stores
  const getDueCards = useSRSStore(state => state.getDueCards)
  const getDueToday = useSRSStore(state => state.getDueToday)
  const getUpcomingCards = useSRSStore(state => state.getUpcomingCards)
  const scheduleCard = useSRSStore(state => state.scheduleCard)
  const getStats = useSRSStore(state => state.getStats)
  const getItem = useContentStore(state => state.getItem)

  // State
  const [mode, setMode] = useState('overview') // 'overview' | 'review'
  const [dueCards, setDueCards] = useState([])
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [reviewedCount, setReviewedCount] = useState(0)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    loadCards()
    loadStats()
  }, [])

  const loadCards = () => {
    const cards = getDueCards()
    setDueCards(cards)
  }

  const loadStats = () => {
    const srsStats = getStats()
    setStats(srsStats)
  }

  const startReview = () => {
    if (dueCards.length === 0) {
      alert('¡No hay tarjetas para repasar hoy! 🎉')
      return
    }
    setMode('review')
  }

  const handleAnswer = (answer) => {
    const currentCard = dueCards[currentCardIndex]

    // Update SRS schedule
    scheduleCard(currentCard.itemId, currentCard.focus, answer.correct)

    setReviewedCount(reviewedCount + 1)

    // Move to next card or finish
    if (currentCardIndex < dueCards.length - 1) {
      setTimeout(() => {
        setCurrentCardIndex(currentCardIndex + 1)
      }, 1500)
    } else {
      setTimeout(() => {
        setMode('completed')
        loadStats()
      }, 1500)
    }
  }

  const resetReview = () => {
    setMode('overview')
    setCurrentCardIndex(0)
    setReviewedCount(0)
    loadCards()
  }

  // Render review mode
  if (mode === 'review') {
    const currentCard = dueCards[currentCardIndex]
    if (!currentCard) return null

    const item = getItem(currentCard.itemId)
    if (!item) {
      return (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Item no encontrado: {currentCard.itemId}</p>
          <button onClick={resetReview}>Volver</button>
        </div>
      )
    }

    // Render appropriate component based on item type
    const props = {
      item,
      onAnswer: handleAnswer,
      key: currentCard.cardId
    }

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
          zIndex: 10
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <button
              onClick={resetReview}
              style={{
                padding: '8px 16px',
                backgroundColor: 'transparent',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              ← Salir
            </button>

            <h2 style={{ margin: 0, fontSize: '18px' }}>
              Repaso SRS - {currentCardIndex + 1} / {dueCards.length}
            </h2>

            <div style={{
              padding: '6px 12px',
              backgroundColor: '#f3f4f6',
              borderRadius: '6px',
              fontSize: '14px'
            }}>
              Nivel {currentCard.level}
            </div>
          </div>

          {/* Progress bar */}
          <div style={{
            maxWidth: '1200px',
            margin: '16px auto 0',
            height: '4px',
            backgroundColor: '#e5e7eb',
            borderRadius: '2px'
          }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{
                width: `${((currentCardIndex + 1) / dueCards.length) * 100}%`
              }}
              style={{
                height: '100%',
                backgroundColor: '#10b981',
                borderRadius: '2px'
              }}
            />
          </div>
        </div>

        {/* Item */}
        <div style={{ padding: '20px 0' }}>
          <motion.div
            key={currentCardIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {item.type === 'min_pair' && <MinPairCard {...props} />}
            {item.type === 'input_structured' && <InputStructured {...props} />}
            {item.type === 'production' && <ProductionCard {...props} />}
          </motion.div>
        </div>
      </div>
    )
  }

  // Completed mode
  if (mode === 'completed') {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}>
        <div style={{
          maxWidth: '600px',
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '40px',
          textAlign: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎉</div>
          <h2 style={{ fontSize: '28px', marginBottom: '16px', color: '#1f2937' }}>
            ¡Repaso completado!
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280', marginBottom: '32px' }}>
            Repasaste {reviewedCount} tarjeta{reviewedCount !== 1 ? 's' : ''} hoy.
          </p>

          {stats && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px',
              marginBottom: '32px'
            }}>
              <div style={{
                padding: '16px',
                backgroundColor: '#f0fdf4',
                borderRadius: '8px'
              }}>
                <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#166534' }}>
                  Precisión
                </p>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#15803d' }}>
                  {Math.round(stats.accuracy)}%
                </p>
              </div>

              <div style={{
                padding: '16px',
                backgroundColor: '#eff6ff',
                borderRadius: '8px'
              }}>
                <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#1e40af' }}>
                  Total tarjetas
                </p>
                <p style={{ margin: 0, fontSize: '24px', fontWeight: 'bold', color: '#1e3a8a' }}>
                  {stats.totalCards}
                </p>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => navigate('/')}
              style={{
                flex: 1,
                padding: '14px',
                fontSize: '16px',
                fontWeight: 'bold',
                borderRadius: '8px',
                border: '2px solid #d1d5db',
                backgroundColor: 'white',
                color: '#374151',
                cursor: 'pointer'
              }}
            >
              Inicio
            </button>
            <button
              onClick={resetReview}
              style={{
                flex: 1,
                padding: '14px',
                fontSize: '16px',
                fontWeight: 'bold',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#3b82f6',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Ver resumen
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Overview mode (default)
  const todayCards = getDueToday()
  const upcomingCards = getUpcomingCards()

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '20px',
      paddingBottom: '60px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '32px' }}>
          <button
            onClick={() => navigate('/')}
            style={{
              padding: '8px 16px',
              backgroundColor: 'transparent',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              cursor: 'pointer',
              marginBottom: '16px'
            }}
          >
            ← Volver
          </button>

          <h1 style={{ fontSize: '32px', marginBottom: '8px', color: '#1f2937' }}>
            Sistema de Repaso
          </h1>
          <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
            Repetición espaciada para automatizar las preposiciones
          </p>
        </div>

        {/* Due cards */}
        <div style={{
          backgroundColor: dueCards.length > 0 ? '#fef3c7' : '#f0fdf4',
          border: `2px solid ${dueCards.length > 0 ? '#fcd34d' : '#bbf7d0'}`,
          borderRadius: '12px',
          padding: '32px',
          marginBottom: '32px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>
            {dueCards.length > 0 ? '📚' : '✅'}
          </div>
          <h2 style={{
            fontSize: '24px',
            marginBottom: '8px',
            color: dueCards.length > 0 ? '#92400e' : '#15803d'
          }}>
            {dueCards.length > 0
              ? `${dueCards.length} tarjeta${dueCards.length !== 1 ? 's' : ''} para repasar`
              : '¡Todo al día!'}
          </h2>
          <p style={{
            fontSize: '14px',
            color: dueCards.length > 0 ? '#78350f' : '#166534',
            marginBottom: '24px'
          }}>
            {dueCards.length > 0
              ? 'Es hora de repasar estas preposiciones'
              : 'No tenés tarjetas vencidas. Volvé más tarde.'}
          </p>

          {dueCards.length > 0 && (
            <button
              onClick={startReview}
              style={{
                padding: '16px 32px',
                fontSize: '18px',
                fontWeight: 'bold',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: '#f59e0b',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              Comenzar repaso
            </button>
          )}
        </div>

        {/* Stats */}
        {stats && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '32px'
          }}>
            <StatCard
              label="Total de tarjetas"
              value={stats.totalCards}
              color="#3b82f6"
            />
            <StatCard
              label="Precisión general"
              value={`${Math.round(stats.accuracy)}%`}
              color="#10b981"
            />
            <StatCard
              label="Nivel 4-5"
              value={stats.levelCounts[4] + stats.levelCounts[5]}
              color="#8b5cf6"
            />
            <StatCard
              label="Total repasos"
              value={stats.totalReviews}
              color="#f59e0b"
            />
          </div>
        )}

        {/* Level distribution */}
        {stats && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            marginBottom: '32px',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#374151' }}>
              Distribución por nivel
            </h3>
            <div style={{ display: 'flex', gap: '8px', height: '100px', alignItems: 'flex-end' }}>
              {[1, 2, 3, 4, 5].map(level => {
                const count = stats.levelCounts[level] || 0
                const maxCount = Math.max(...Object.values(stats.levelCounts), 1)
                const height = (count / maxCount) * 100

                return (
                  <div key={level} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{
                      height: `${height}%`,
                      backgroundColor: getLevelColor(level),
                      borderRadius: '4px 4px 0 0',
                      minHeight: count > 0 ? '20px' : '0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}>
                      {count > 0 ? count : ''}
                    </div>
                    <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#6b7280' }}>
                      Nivel {level}
                    </p>
                    <p style={{ margin: '4px 0 0 0', fontSize: '10px', color: '#9ca3af' }}>
                      {getIntervalDescription(level)}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Upcoming cards */}
        {upcomingCards.length > 0 && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#374151' }}>
              Próximos repasos (7 días)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {upcomingCards.slice(0, 5).map(card => {
                const item = getItem(card.itemId)
                return (
                  <div
                    key={card.cardId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '12px',
                      backgroundColor: '#f9fafb',
                      borderRadius: '8px'
                    }}
                  >
                    <div>
                      <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#1f2937', fontWeight: '500' }}>
                        {item ? `${item.type} - ${card.focus}` : card.itemId}
                      </p>
                      <p style={{ margin: 0, fontSize: '12px', color: '#6b7280' }}>
                        Nivel {card.level}
                      </p>
                    </div>
                    <div style={{
                      padding: '6px 12px',
                      backgroundColor: 'white',
                      borderRadius: '6px',
                      fontSize: '12px',
                      color: '#6b7280',
                      border: '1px solid #e5e7eb'
                    }}>
                      {formatDueDate(card.dueDate)}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({ label, value, color }) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      border: '1px solid #e5e7eb'
    }}>
      <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#6b7280' }}>
        {label}
      </p>
      <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold', color }}>
        {value}
      </p>
    </div>
  )
}

function getLevelColor(level) {
  const colors = {
    1: '#ef4444',
    2: '#f59e0b',
    3: '#3b82f6',
    4: '#8b5cf6',
    5: '#10b981'
  }
  return colors[level] || '#6b7280'
}

export default Review