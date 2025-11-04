import { useState } from 'react'
import { motion } from 'framer-motion'
import { useUserStore } from '../stores/userStore'
import { useSRSStore } from '../stores/srsStore'

function Settings() {
  const { completedLessons, attempts, clearAllProgress } = useUserStore()
  const { cards, clearAllCards } = useSRSStore()
  const [showConfirmReset, setShowConfirmReset] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [notificationsEnabled, setNotificationsEnabled] = useState(false)

  const handleResetProgress = () => {
    clearAllProgress()
    clearAllCards()
    setShowConfirmReset(false)
    alert('Todo el progreso ha sido reiniciado')
  }

  const handleExportData = () => {
    const data = {
      completedLessons,
      attempts,
      cards,
      exportDate: new Date().toISOString()
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `prepolab-backup-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const totalAttempts = Object.keys(attempts).length
  const totalCards = Object.keys(cards).length

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-background)',
      padding: 'var(--space-6)'
    }}>
      <div style={{
        maxWidth: '800px',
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
            Configuración
          </h1>
          <p style={{
            fontSize: '1.125rem',
            color: 'var(--color-text-secondary)',
            lineHeight: 1.7
          }}>
            Personaliza tu experiencia de aprendizaje
          </p>
        </div>

        {/* Settings sections */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-6)'
        }}>
          {/* Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0 }}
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
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 15a3 3 0 100-6 3 3 0 000 6z"/>
                  <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>
                </svg>
              </div>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                margin: 0
              }}>
                Preferencias
              </h2>
            </div>

            {/* Sound toggle */}
            <SettingToggle
              label="Sonidos"
              description="Efectos de sonido para feedback"
              enabled={soundEnabled}
              onChange={setSoundEnabled}
            />

            {/* Notifications toggle */}
            <SettingToggle
              label="Notificaciones"
              description="Recordatorios para repasar tarjetas"
              enabled={notificationsEnabled}
              onChange={setNotificationsEnabled}
            />
          </motion.div>

          {/* Data & Privacy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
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
                color: 'var(--color-secondary)'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
                </svg>
              </div>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: 'var(--color-text-primary)',
                margin: 0
              }}>
                Datos y Privacidad
              </h2>
            </div>

            {/* Stats */}
            <div style={{
              marginBottom: 'var(--space-6)',
              padding: 'var(--space-4)',
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)'
            }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 'var(--space-4)',
                textAlign: 'center'
              }}>
                <div>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                    marginBottom: 'var(--space-1)'
                  }}>
                    {completedLessons.length}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-text-secondary)'
                  }}>
                    Lecciones
                  </div>
                </div>
                <div>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--color-secondary)',
                    marginBottom: 'var(--space-1)'
                  }}>
                    {totalAttempts}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-text-secondary)'
                  }}>
                    Intentos
                  </div>
                </div>
                <div>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    color: 'var(--color-success)',
                    marginBottom: 'var(--space-1)'
                  }}>
                    {totalCards}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-text-secondary)'
                  }}>
                    Tarjetas
                  </div>
                </div>
              </div>
            </div>

            {/* Export button */}
            <button
              onClick={handleExportData}
              style={{
                width: '100%',
                padding: 'var(--space-4)',
                marginBottom: 'var(--space-3)',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-gray-300)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '0.9375rem',
                fontWeight: 500,
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--space-2)',
                transition: 'all var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-gray-200)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-surface)'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
              </svg>
              Exportar datos de progreso
            </button>

            <p style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text-tertiary)',
              lineHeight: 1.5,
              margin: 0
            }}>
              Descarga tus datos como archivo JSON. Todos tus datos se almacenan localmente en tu dispositivo.
            </p>
          </motion.div>

          {/* Danger Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-8)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-danger-light)'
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
                backgroundColor: 'var(--color-danger-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-danger)'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01"/>
                </svg>
              </div>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: 'var(--color-danger)',
                margin: 0
              }}>
                Zona de Peligro
              </h2>
            </div>

            {!showConfirmReset ? (
              <div>
                <p style={{
                  fontSize: '0.9375rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: 'var(--space-4)'
                }}>
                  Reinicia todo tu progreso, incluyendo lecciones completadas, intentos y tarjetas SRS. Esta acción no se puede deshacer.
                </p>
                <button
                  onClick={() => setShowConfirmReset(true)}
                  style={{
                    padding: 'var(--space-4) var(--space-6)',
                    backgroundColor: 'transparent',
                    border: '1px solid var(--color-danger)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--color-danger)',
                    cursor: 'pointer',
                    transition: 'all var(--transition-fast)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--color-danger-light)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                >
                  Reiniciar todo el progreso
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  padding: 'var(--space-4)',
                  backgroundColor: 'var(--color-danger-light)',
                  borderRadius: 'var(--radius-lg)'
                }}
              >
                <p style={{
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: 'var(--color-danger)',
                  marginBottom: 'var(--space-3)'
                }}>
                  ¿Estás seguro?
                </p>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-text-secondary)',
                  marginBottom: 'var(--space-4)'
                }}>
                  Se perderán {completedLessons.length} lecciones, {totalAttempts} intentos y {totalCards} tarjetas.
                </p>
                <div style={{
                  display: 'flex',
                  gap: 'var(--space-3)'
                }}>
                  <button
                    onClick={handleResetProgress}
                    style={{
                      flex: 1,
                      padding: 'var(--space-3) var(--space-4)',
                      backgroundColor: 'var(--color-danger)',
                      border: 'none',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'white',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#dc2626'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-danger)'
                    }}
                  >
                    Sí, reiniciar
                  </button>
                  <button
                    onClick={() => setShowConfirmReset(false)}
                    style={{
                      flex: 1,
                      padding: 'var(--space-3) var(--space-4)',
                      backgroundColor: 'var(--color-gray-200)',
                      border: 'none',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-gray-300)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--color-gray-200)'
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-8)',
              boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--color-gray-200)',
              textAlign: 'center'
            }}
          >
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-2)'
            }}>
              PrepoLab
            </h3>
            <p style={{
              fontSize: '0.875rem',
              color: 'var(--color-text-secondary)',
              lineHeight: 1.6,
              marginBottom: 'var(--space-1)'
            }}>
              Aprende preposiciones a través de esquemas cognitivos
            </p>
            <p style={{
              fontSize: '0.8125rem',
              color: 'var(--color-text-tertiary)',
              margin: 0
            }}>
              Versión 1.0.0
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

// Toggle component
function SettingToggle({ label, description, enabled, onChange }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-4) 0',
      borderBottom: '1px solid var(--color-gray-200)'
    }}>
      <div>
        <div style={{
          fontSize: '0.9375rem',
          fontWeight: 500,
          color: 'var(--color-text-primary)',
          marginBottom: 'var(--space-1)'
        }}>
          {label}
        </div>
        <div style={{
          fontSize: '0.8125rem',
          color: 'var(--color-text-secondary)'
        }}>
          {description}
        </div>
      </div>
      <button
        onClick={() => onChange(!enabled)}
        style={{
          position: 'relative',
          width: '48px',
          height: '28px',
          backgroundColor: enabled ? 'var(--color-primary)' : 'var(--color-gray-300)',
          borderRadius: 'var(--radius-full)',
          border: 'none',
          cursor: 'pointer',
          transition: 'background-color var(--transition-base)',
          flexShrink: 0
        }}
      >
        <motion.div
          animate={{
            x: enabled ? 22 : 2
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          style={{
            position: 'absolute',
            top: '2px',
            width: '24px',
            height: '24px',
            backgroundColor: 'white',
            borderRadius: 'var(--radius-full)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        />
      </button>
    </div>
  )
}

export default Settings
