import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useContentStore } from '../stores/contentStore'
import { useUserStore } from '../stores/userStore'

function Explore() {
  const { blocks } = useContentStore()
  const { completedLessons, attempts } = useUserStore()
  const [selectedPrep, setSelectedPrep] = useState(null)

  // Get completion stats for a lesson
  const getLessonStats = (lesson) => {
    const isCompleted = completedLessons.includes(`${lesson.blockId}_${lesson.prep}`)
    const lessonAttempts = Object.values(attempts).filter(a =>
      lesson.itemIds && lesson.itemIds.includes(a.itemId)
    )
    const correctCount = lessonAttempts.filter(a => a.correct).length
    const totalCount = lessonAttempts.length
    const accuracy = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0

    return { isCompleted, accuracy, totalCount }
  }

  // Preposition schemas data
  const prepSchemas = {
    'por-para': {
      title: 'Por vs Para',
      subtitle: 'Trayecto vs Destino',
      description: 'POR enfoca el camino recorrido, los medios, la causa. PARA enfoca el objetivo final, el propósito.',
      color: '#3b82f6',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      ),
      foci: ['destino', 'trayecto', 'beneficiario', 'causa']
    },
    'a-en-de': {
      title: 'A / En / De',
      subtitle: 'Dirección / Interior / Origen',
      description: 'A marca movimiento hacia. EN indica ubicación estática o interior. DE señala procedencia u origen.',
      color: '#8b5cf6',
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 8v8M8 12h8"/>
        </svg>
      ),
      foci: ['direccion', 'interior', 'origen']
    }
  }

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
            Explorar Preposiciones
          </h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7
          }}>
            Navega por todas las preposiciones disponibles y sus esquemas cognitivos
          </p>
        </div>

        {/* Blocks */}
        {blocks.map((block, blockIndex) => (
          <div key={block.id} style={{
            marginBottom: 'var(--space-12)'
          }}>
            {/* Block header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              marginBottom: 'var(--space-6)'
            }}>
              <div style={{
                width: '8px',
                height: '32px',
                backgroundColor: 'var(--color-primary)',
                borderRadius: 'var(--radius-full)'
              }} />
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                margin: 0
              }}>
                {block.label}
              </h2>
            </div>

            {/* Lessons grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: 'var(--space-6)'
            }}>
              {block.lessons.map((lesson, lessonIndex) => {
                const schema = prepSchemas[lesson.prep]
                const stats = getLessonStats({ ...lesson, blockId: block.id })

                return (
                  <motion.div
                    key={lesson.prep}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: blockIndex * 0.1 + lessonIndex * 0.1 }}
                  >
                    <Link
                      to={`/lesson/${block.id}/${lesson.prep}`}
                      style={{
                        textDecoration: 'none',
                        color: 'inherit'
                      }}
                    >
                      <motion.div
                        whileHover={{ y: -4, boxShadow: 'var(--shadow-2xl)' }}
                        transition={{ duration: 0.2 }}
                        style={{
                          backgroundColor: 'var(--color-white)',
                          borderRadius: 'var(--radius-2xl)',
                          padding: 'var(--space-6)',
                          boxShadow: 'var(--shadow-lg)',
                          border: '1px solid var(--color-gray-200)',
                          cursor: 'pointer',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                      >
                        {/* Completion badge */}
                        {stats.isCompleted && (
                          <div style={{
                            position: 'absolute',
                            top: 'var(--space-4)',
                            right: 'var(--space-4)',
                            width: '24px',
                            height: '24px',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: 'var(--color-success)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          </div>
                        )}

                        {/* Icon */}
                        <div style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: 'var(--radius-xl)',
                          backgroundColor: 'var(--color-surface)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: 'var(--space-4)',
                          color: schema?.color || 'var(--color-gray-600)'
                        }}>
                          {schema?.icon}
                        </div>

                        {/* Title */}
                        <h3 style={{
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          marginBottom: 'var(--space-2)'
                        }}>
                          {schema?.title || lesson.label}
                        </h3>

                        {/* Subtitle */}
                        <p style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-text-tertiary)',
                          fontWeight: 500,
                          marginBottom: 'var(--space-3)'
                        }}>
                          {schema?.subtitle}
                        </p>

                        {/* Description */}
                        <p style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-text-secondary)',
                          lineHeight: 1.6,
                          marginBottom: 'var(--space-4)'
                        }}>
                          {schema?.description}
                        </p>

                        {/* Foci tags */}
                        {schema?.foci && (
                          <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 'var(--space-2)',
                            marginBottom: 'var(--space-4)'
                          }}>
                            {schema.foci.slice(0, 3).map(focus => (
                              <span
                                key={focus}
                                style={{
                                  padding: '4px 10px',
                                  backgroundColor: 'var(--color-surface)',
                                  borderRadius: 'var(--radius-md)',
                                  fontSize: '0.75rem',
                                  color: 'var(--color-text-secondary)',
                                  fontWeight: 500
                                }}
                              >
                                {focus}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Stats */}
                        {stats.totalCount > 0 && (
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-4)',
                            paddingTop: 'var(--space-4)',
                            borderTop: '1px solid var(--color-gray-200)'
                          }}>
                            <div style={{
                              fontSize: '0.75rem',
                              color: 'var(--color-text-tertiary)'
                            }}>
                              {stats.totalCount} intentos
                            </div>
                            <div style={{
                              fontSize: '0.75rem',
                              color: stats.accuracy >= 70 ? 'var(--color-success)' : 'var(--color-warning)',
                              fontWeight: 600
                            }}>
                              {stats.accuracy}% precisión
                            </div>
                          </div>
                        )}

                        {/* Call to action */}
                        <div style={{
                          marginTop: 'var(--space-4)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--space-2)',
                          color: 'var(--color-primary)',
                          fontSize: '0.875rem',
                          fontWeight: 600
                        }}>
                          {stats.isCompleted ? 'Repasar lección' : 'Comenzar lección'}
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                          </svg>
                        </div>
                      </motion.div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        ))}

        {/* Empty state */}
        {blocks.length === 0 && (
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
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 8v8M12 16h.01"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-2)'
            }}>
              No hay lecciones disponibles
            </h3>
            <p style={{
              fontSize: '1rem',
              color: 'var(--color-text-secondary)'
            }}>
              Las lecciones aparecerán aquí cuando se agreguen al contenido
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Explore
