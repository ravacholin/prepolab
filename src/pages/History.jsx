import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useUserStore } from '../stores/userStore'
import { useSRSStore } from '../stores/srsStore'
import { useContentStore } from '../stores/contentStore'

function History() {
  const { completedLessons, attempts } = useUserStore()
  const { cards } = useSRSStore()
  const { itemsById } = useContentStore()

  // Calculate stats
  const stats = useMemo(() => {
    const attemptArray = Object.values(attempts)
    const correctCount = attemptArray.filter(a => a.correct).length
    const totalAttempts = attemptArray.length
    const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0

    // Calculate average time
    const totalTime = attemptArray.reduce((sum, a) => sum + (a.timeMs || 0), 0)
    const avgTime = totalAttempts > 0 ? Math.round(totalTime / totalAttempts / 1000) : 0

    // Group attempts by date
    const attemptsByDate = {}
    attemptArray.forEach(attempt => {
      if (attempt.timestamp) {
        const date = new Date(attempt.timestamp).toLocaleDateString()
        attemptsByDate[date] = (attemptsByDate[date] || 0) + 1
      }
    })

    // Get recent activity (last 7 days)
    const last7Days = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const dateStr = d.toLocaleDateString()
      last7Days.push({
        date: dateStr,
        count: attemptsByDate[dateStr] || 0
      })
    }

    // Calculate current streak
    let currentStreak = 0
    const today = new Date().toLocaleDateString()
    let checkDate = new Date()
    while (true) {
      const dateStr = checkDate.toLocaleDateString()
      if (attemptsByDate[dateStr]) {
        currentStreak++
        checkDate.setDate(checkDate.getDate() - 1)
      } else {
        break
      }
    }

    // SRS distribution
    const cardArray = Object.values(cards)
    const srsLevels = [0, 0, 0, 0, 0]
    cardArray.forEach(card => {
      if (card.level >= 1 && card.level <= 5) {
        srsLevels[card.level - 1]++
      }
    })

    return {
      accuracy,
      totalAttempts,
      correctCount,
      avgTime,
      last7Days,
      currentStreak,
      srsLevels,
      totalCards: cardArray.length
    }
  }, [attempts, cards])

  // Get recent attempts with item details
  const recentAttempts = useMemo(() => {
    return Object.values(attempts)
      .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
      .slice(0, 10)
      .map(attempt => ({
        ...attempt,
        item: itemsById[attempt.itemId]
      }))
  }, [attempts, itemsById])

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-background)',
      padding: 'var(--space-6)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          marginBottom: 'var(--space-12)'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-2)'
          }}>
            Tu Progreso
          </h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7
          }}>
            Explora tu historial de aprendizaje y estadísticas
          </p>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-12)'
        }}>
          <StatCard
            icon={(
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            )}
            label="Precisión"
            value={`${stats.accuracy}%`}
            color="var(--color-primary)"
            delay={0}
          />
          <StatCard
            icon={(
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            )}
            label="Total Intentos"
            value={stats.totalAttempts}
            color="var(--color-secondary)"
            delay={0.1}
          />
          <StatCard
            icon={(
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z"/>
              </svg>
            )}
            label="Racha Actual"
            value={`${stats.currentStreak} días`}
            color="var(--color-success)"
            delay={0.2}
          />
          <StatCard
            icon={(
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            )}
            label="Tiempo Promedio"
            value={`${stats.avgTime}s`}
            color="var(--color-warning)"
            delay={0.3}
          />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: 'var(--space-6)',
          marginBottom: 'var(--space-12)'
        }}>
          {/* Activity chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-8)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-gray-200)'
            }}
          >
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-6)'
            }}>
              Actividad (últimos 7 días)
            </h3>
            <div style={{
              display: 'flex',
              alignItems: 'flex-end',
              gap: 'var(--space-2)',
              height: '160px'
            }}>
              {stats.last7Days.map((day, index) => {
                const maxCount = Math.max(...stats.last7Days.map(d => d.count), 1)
                const height = (day.count / maxCount) * 100
                return (
                  <div
                    key={index}
                    style={{
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 'var(--space-2)'
                    }}
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                      style={{
                        width: '100%',
                        backgroundColor: day.count > 0 ? 'var(--color-primary)' : 'var(--color-gray-200)',
                        borderRadius: 'var(--radius-md)',
                        minHeight: '8px',
                        position: 'relative'
                      }}
                      title={`${day.count} intentos`}
                    />
                    <div style={{
                      fontSize: '0.6875rem',
                      color: 'var(--color-text-tertiary)',
                      textAlign: 'center'
                    }}>
                      {new Date(day.date).toLocaleDateString('es', { weekday: 'short' })}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* SRS Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-8)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-gray-200)'
            }}
          >
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-6)'
            }}>
              Distribución SRS ({stats.totalCards} tarjetas)
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)'
            }}>
              {['Nivel 1 (1d)', 'Nivel 2 (3d)', 'Nivel 3 (7d)', 'Nivel 4 (21d)', 'Nivel 5 (60d)'].map((label, index) => {
                const count = stats.srsLevels[index]
                const percentage = stats.totalCards > 0 ? (count / stats.totalCards) * 100 : 0
                const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#10b981']
                return (
                  <div key={index}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 'var(--space-2)',
                      fontSize: '0.875rem'
                    }}>
                      <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>
                      <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>{count}</span>
                    </div>
                    <div style={{
                      width: '100%',
                      height: '8px',
                      backgroundColor: 'var(--color-gray-200)',
                      borderRadius: 'var(--radius-full)',
                      overflow: 'hidden'
                    }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                        style={{
                          height: '100%',
                          backgroundColor: colors[index],
                          borderRadius: 'var(--radius-full)'
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            backgroundColor: 'var(--color-white)',
            borderRadius: 'var(--radius-2xl)',
            padding: 'var(--space-8)',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--color-gray-200)'
          }}
        >
          <h3 style={{
            fontSize: '1.125rem',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            marginBottom: 'var(--space-6)'
          }}>
            Actividad Reciente
          </h3>

          {recentAttempts.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: 'var(--space-12)',
              color: 'var(--color-text-tertiary)'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                margin: '0 auto var(--space-4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-full)',
                color: 'var(--color-gray-400)'
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>
                </svg>
              </div>
              <p style={{ fontSize: '0.9375rem' }}>
                Aún no hay actividad registrada
              </p>
            </div>
          ) : (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-3)'
            }}>
              {recentAttempts.map((attempt, index) => (
                <motion.div
                  key={`${attempt.itemId}-${attempt.timestamp}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-4)',
                    padding: 'var(--space-4)',
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--color-gray-200)'
                  }}
                >
                  {/* Status icon */}
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: attempt.correct ? 'var(--color-success-light)' : 'var(--color-danger-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {attempt.correct ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    )}
                  </div>

                  {/* Details */}
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      marginBottom: 'var(--space-1)'
                    }}>
                      {attempt.item?.type || 'Ejercicio'}
                    </div>
                    <div style={{
                      fontSize: '0.8125rem',
                      color: 'var(--color-text-tertiary)'
                    }}>
                      {attempt.timestamp ? new Date(attempt.timestamp).toLocaleString('es') : 'Fecha desconocida'}
                    </div>
                  </div>

                  {/* Time badge */}
                  {attempt.timeMs && (
                    <div style={{
                      padding: '4px 10px',
                      backgroundColor: 'var(--color-white)',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.75rem',
                      color: 'var(--color-text-secondary)',
                      fontWeight: 500
                    }}>
                      {Math.round(attempt.timeMs / 1000)}s
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

// Stat card component
function StatCard({ icon, label, value, color, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={{
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-2xl)',
        padding: 'var(--space-6)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--color-gray-200)'
      }}
    >
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--color-surface)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: color,
        marginBottom: 'var(--space-4)'
      }}>
        {icon}
      </div>
      <div style={{
        fontSize: '2rem',
        fontWeight: 700,
        color: 'var(--color-text-primary)',
        marginBottom: 'var(--space-1)'
      }}>
        {value}
      </div>
      <div style={{
        fontSize: '0.875rem',
        color: 'var(--color-text-secondary)'
      }}>
        {label}
      </div>
    </motion.div>
  )
}

export default History
