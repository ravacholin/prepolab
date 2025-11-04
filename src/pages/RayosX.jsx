import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useUserStore } from '../stores/userStore'
import { useContentStore } from '../stores/contentStore'

function RayosX() {
  const { attempts } = useUserStore()
  const { itemsById } = useContentStore()

  // Analyze patterns
  const analysis = useMemo(() => {
    const attemptArray = Object.values(attempts)

    // Analyze by preposition
    const prepStats = {}
    attemptArray.forEach(attempt => {
      const item = itemsById[attempt.itemId]
      if (!item) return

      // Extract prepositions from various item types
      let preps = []
      if (item.targets) preps = item.targets
      if (item.answer) preps = [item.answer]

      preps.forEach(prep => {
        if (!prepStats[prep]) {
          prepStats[prep] = { correct: 0, total: 0, accuracy: 0 }
        }
        prepStats[prep].total++
        if (attempt.correct) prepStats[prep].correct++
      })
    })

    // Calculate accuracy for each prep
    Object.keys(prepStats).forEach(prep => {
      const stat = prepStats[prep]
      stat.accuracy = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0
    })

    // Analyze by focus
    const focusStats = {}
    attemptArray.forEach(attempt => {
      const item = itemsById[attempt.itemId]
      if (!item || !item.focus) return

      const focuses = Array.isArray(item.focus) ? item.focus : [item.focus]
      focuses.forEach(focus => {
        if (!focusStats[focus]) {
          focusStats[focus] = { correct: 0, total: 0, accuracy: 0 }
        }
        focusStats[focus].total++
        if (attempt.correct) focusStats[focus].correct++
      })
    })

    Object.keys(focusStats).forEach(focus => {
      const stat = focusStats[focus]
      stat.accuracy = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0
    })

    // Analyze by exercise type
    const typeStats = {}
    attemptArray.forEach(attempt => {
      const item = itemsById[attempt.itemId]
      if (!item || !item.type) return

      if (!typeStats[item.type]) {
        typeStats[item.type] = { correct: 0, total: 0, accuracy: 0, avgTime: 0 }
      }
      typeStats[item.type].total++
      if (attempt.correct) typeStats[item.type].correct++
      if (attempt.timeMs) {
        const prevTotal = typeStats[item.type].avgTime * (typeStats[item.type].total - 1)
        typeStats[item.type].avgTime = (prevTotal + attempt.timeMs) / typeStats[item.type].total
      }
    })

    Object.keys(typeStats).forEach(type => {
      const stat = typeStats[type]
      stat.accuracy = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0
      stat.avgTime = Math.round(stat.avgTime / 1000) // Convert to seconds
    })

    // Find weakest areas
    const weakPreps = Object.entries(prepStats)
      .filter(([_, stat]) => stat.total >= 3) // At least 3 attempts
      .sort((a, b) => a[1].accuracy - b[1].accuracy)
      .slice(0, 3)

    const weakFoci = Object.entries(focusStats)
      .filter(([_, stat]) => stat.total >= 3)
      .sort((a, b) => a[1].accuracy - b[1].accuracy)
      .slice(0, 3)

    return {
      prepStats,
      focusStats,
      typeStats,
      weakPreps,
      weakFoci
    }
  }, [attempts, itemsById])

  const hasData = Object.keys(attempts).length > 0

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
            Análisis Profundo
          </h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7
          }}>
            Rayos X de tus patrones de aprendizaje
          </p>
        </div>

        {!hasData ? (
          /* Empty state */
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-16)',
            backgroundColor: 'var(--color-white)',
            borderRadius: 'var(--radius-2xl)',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto var(--space-6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-full)',
              color: 'var(--color-gray-400)'
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                <line x1="12" y1="22.08" x2="12" y2="12"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-2)'
            }}>
              Aún no hay datos para analizar
            </h3>
            <p style={{
              fontSize: '1rem',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--space-6)'
            }}>
              Completa algunas lecciones para ver tu análisis profundo
            </p>
          </div>
        ) : (
          <>
            {/* Weak Areas Alert */}
            {(analysis.weakPreps.length > 0 || analysis.weakFoci.length > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  backgroundColor: 'var(--color-warning-light)',
                  border: '1px solid var(--color-warning)',
                  borderRadius: 'var(--radius-2xl)',
                  padding: 'var(--space-6)',
                  marginBottom: 'var(--space-8)'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 'var(--space-4)'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: 'var(--color-warning)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                      <line x1="12" y1="9" x2="12" y2="13"/>
                      <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: '#92400e',
                      marginBottom: 'var(--space-2)'
                    }}>
                      Áreas que necesitan más práctica
                    </h3>
                    {analysis.weakPreps.length > 0 && (
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#78350f',
                        marginBottom: 'var(--space-2)'
                      }}>
                        <strong>Preposiciones:</strong>{' '}
                        {analysis.weakPreps.map(([prep, stat]) => `${prep} (${stat.accuracy}%)`).join(', ')}
                      </p>
                    )}
                    {analysis.weakFoci.length > 0 && (
                      <p style={{
                        fontSize: '0.875rem',
                        color: '#78350f',
                        margin: 0
                      }}>
                        <strong>Focos:</strong>{' '}
                        {analysis.weakFoci.map(([focus, stat]) => `${focus} (${stat.accuracy}%)`).join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Analysis Sections */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-8)'
            }}>
              {/* Preposition Analysis */}
              <AnalysisSection
                title="Análisis por Preposición"
                icon={(
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                )}
                data={analysis.prepStats}
                delay={0.1}
              />

              {/* Focus Analysis */}
              <AnalysisSection
                title="Análisis por Foco Cognitivo"
                icon={(
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"/>
                  </svg>
                )}
                data={analysis.focusStats}
                delay={0.2}
              />

              {/* Exercise Type Analysis */}
              <AnalysisSection
                title="Análisis por Tipo de Ejercicio"
                icon={(
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18M9 21V9"/>
                  </svg>
                )}
                data={analysis.typeStats}
                showTime
                delay={0.3}
              />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// Analysis section component
function AnalysisSection({ title, icon, data, showTime, delay }) {
  const entries = Object.entries(data).sort((a, b) => b[1].total - a[1].total)

  if (entries.length === 0) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={{
        backgroundColor: 'var(--color-white)',
        borderRadius: 'var(--radius-2xl)',
        padding: 'var(--space-8)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--color-gray-200)'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-3)',
        marginBottom: 'var(--space-6)'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--color-surface)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-primary)'
        }}>
          {icon}
        </div>
        <h3 style={{
          fontSize: '1.125rem',
          fontWeight: 600,
          color: 'var(--color-text-primary)',
          margin: 0
        }}>
          {title}
        </h3>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)'
      }}>
        {entries.map(([key, stat], index) => (
          <div key={key} style={{
            padding: 'var(--space-4)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--color-gray-200)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'var(--space-3)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)'
              }}>
                <span style={{
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  textTransform: 'capitalize'
                }}>
                  {key}
                </span>
                <span style={{
                  padding: '2px 8px',
                  backgroundColor: 'var(--color-white)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.75rem',
                  color: 'var(--color-text-tertiary)',
                  fontWeight: 500
                }}>
                  {stat.total} intentos
                </span>
                {showTime && stat.avgTime > 0 && (
                  <span style={{
                    padding: '2px 8px',
                    backgroundColor: 'var(--color-white)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.75rem',
                    color: 'var(--color-text-tertiary)',
                    fontWeight: 500
                  }}>
                    {stat.avgTime}s promedio
                  </span>
                )}
              </div>
              <div style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: stat.accuracy >= 70 ? 'var(--color-success)' :
                       stat.accuracy >= 50 ? 'var(--color-warning)' : 'var(--color-danger)'
              }}>
                {stat.accuracy}%
              </div>
            </div>

            {/* Progress bar */}
            <div style={{
              width: '100%',
              height: '8px',
              backgroundColor: 'var(--color-gray-200)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden'
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stat.accuracy}%` }}
                transition={{ delay: delay + 0.1 + index * 0.05, duration: 0.5 }}
                style={{
                  height: '100%',
                  backgroundColor: stat.accuracy >= 70 ? 'var(--color-success)' :
                                  stat.accuracy >= 50 ? 'var(--color-warning)' : 'var(--color-danger)',
                  borderRadius: 'var(--radius-full)'
                }}
              />
            </div>

            {/* Correct/Total */}
            <div style={{
              marginTop: 'var(--space-2)',
              fontSize: '0.8125rem',
              color: 'var(--color-text-tertiary)'
            }}>
              {stat.correct} correctas de {stat.total} totales
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default RayosX
