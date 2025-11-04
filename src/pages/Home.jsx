import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useContentStore } from '../stores/contentStore'
import { useSRSStore } from '../stores/srsStore'
import { useUserStore } from '../stores/userStore'

function Home() {
  const blocks = useContentStore(state => state.blocks)
  const getDueCards = useSRSStore(state => state.getDueCards)
  const getStats = useUserStore(state => state.getStats)

  const dueCards = getDueCards()
  const stats = getStats()

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-background)'
    }}>
      {/* Header/Hero */}
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: 'var(--space-8) var(--space-6)'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            textAlign: 'center',
            marginBottom: 'var(--space-12)'
          }}
        >
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 700,
            marginBottom: 'var(--space-4)',
            color: 'var(--color-text-primary)',
            letterSpacing: '-0.03em'
          }}>
            PrepoLab
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: 'var(--color-text-secondary)',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.6
          }}>
            Laboratorio de preposiciones con enfoque cognitivo
          </p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--space-6)',
            marginBottom: 'var(--space-12)'
          }}
        >
          {/* Start Learning */}
          <Link to="/onboarding" style={{
            display: 'block',
            padding: 'var(--space-8)',
            backgroundColor: 'var(--color-primary)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-lg)',
            transition: 'all var(--transition-base)',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.style.boxShadow = 'var(--shadow-xl)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 'var(--space-4)'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              marginBottom: 'var(--space-2)',
              color: 'white'
            }}>
              Comenzar
            </h3>
            <p style={{
              fontSize: '0.875rem',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.5,
              margin: 0
            }}>
              Aprende el método cognitivo de PrepoLab
            </p>
          </Link>

          {/* Review Cards */}
          <Link to="/review" style={{
            display: 'block',
            padding: 'var(--space-8)',
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)',
            transition: 'all var(--transition-base)',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)'
            e.currentTarget.style.boxShadow = 'var(--shadow-lg)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'var(--shadow-md)'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--color-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 'var(--space-4)'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              marginBottom: 'var(--space-2)',
              color: 'var(--color-text-primary)'
            }}>
              Repasar
            </h3>
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.5,
              margin: '0 0 var(--space-3) 0'
            }}>
              Repaso espaciado de preposiciones
            </p>
            {dueCards.length > 0 && (
              <div style={{
                display: 'inline-block',
                padding: 'var(--space-1) var(--space-3)',
                backgroundColor: 'var(--color-primary)',
                color: 'white',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.75rem',
                fontWeight: 600
              }}>
                {dueCards.length} {dueCards.length === 1 ? 'tarjeta' : 'tarjetas'}
              </div>
            )}
          </Link>

          {/* Stats */}
          <div style={{
            padding: 'var(--space-8)',
            backgroundColor: 'var(--color-white)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xl)',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: 'var(--color-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 'var(--space-4)'
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-secondary)" strokeWidth="2">
                <line x1="12" y1="20" x2="12" y2="10"/>
                <line x1="18" y1="20" x2="18" y2="4"/>
                <line x1="6" y1="20" x2="6" y2="16"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: '1.25rem',
              fontWeight: 600,
              marginBottom: 'var(--space-2)',
              color: 'var(--color-text-primary)'
            }}>
              Progreso
            </h3>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-2)',
              fontSize: '0.875rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Lecciones</span>
                <span style={{ fontWeight: 600, color: 'var(--color-text-primary)' }}>{stats.totalLessons}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--color-text-secondary)' }}>Precisión</span>
                <span style={{ fontWeight: 600, color: 'var(--color-success)' }}>
                  {Math.round(stats.overallAccuracy)}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Lessons Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 style={{
            fontSize: '1.75rem',
            fontWeight: 600,
            marginBottom: 'var(--space-6)',
            color: 'var(--color-text-primary)'
          }}>
            Lecciones disponibles
          </h2>

          {blocks.map((block) => (
            <div key={block.id} style={{ marginBottom: 'var(--space-8)' }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: 600,
                marginBottom: 'var(--space-4)',
                color: 'var(--color-text-secondary)'
              }}>
                {block.label}
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: 'var(--space-4)'
              }}>
                {block.lessons.map((lesson) => (
                  <Link
                    key={lesson.prep}
                    to={`/lesson/${block.id}/${lesson.prep}`}
                    style={{
                      display: 'block',
                      padding: 'var(--space-6)',
                      backgroundColor: 'var(--color-white)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-lg)',
                      transition: 'all var(--transition-base)',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-primary)'
                      e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--color-border)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <h4 style={{
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      marginBottom: 'var(--space-2)',
                      color: 'var(--color-text-primary)'
                    }}>
                      {lesson.label}
                    </h4>
                    <p style={{
                      fontSize: '0.875rem',
                      color: 'var(--color-text-secondary)',
                      margin: '0 0 var(--space-3) 0'
                    }}>
                      {lesson.itemIds.length} ejercicios
                    </p>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      fontSize: '0.875rem',
                      color: 'var(--color-primary)',
                      fontWeight: 500
                    }}>
                      Comenzar
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: 'var(--space-12)',
            paddingTop: 'var(--space-8)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            gap: 'var(--space-4)',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}
        >
          <Link to="/explore" style={{
            padding: 'var(--space-3) var(--space-6)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            fontSize: '0.875rem',
            color: 'var(--color-text-primary)',
            fontWeight: 500,
            transition: 'all var(--transition-fast)',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-gray-200)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-surface)'
          }}>
            Explorar
          </Link>
          <Link to="/history" style={{
            padding: 'var(--space-3) var(--space-6)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            fontSize: '0.875rem',
            color: 'var(--color-text-primary)',
            fontWeight: 500,
            transition: 'all var(--transition-fast)',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-gray-200)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-surface)'
          }}>
            Historial
          </Link>
          <Link to="/settings" style={{
            padding: 'var(--space-3) var(--space-6)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            fontSize: '0.875rem',
            color: 'var(--color-text-primary)',
            fontWeight: 500,
            transition: 'all var(--transition-fast)',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-gray-200)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--color-surface)'
          }}>
            Configuración
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default Home