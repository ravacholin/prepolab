import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    title: 'Bienvenido a PrepoLab',
    description: 'Aprende preposiciones entendiendo su significado cognitivo, no memorizando listas.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    )
  },
  {
    title: 'Descubrir',
    description: 'Visualiza el esquema espacial de cada preposición. Por ejemplo: "para" enfoca el destino final.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    )
  },
  {
    title: 'Inferir',
    description: 'Experimenta con escenas interactivas. Mueve objetos y observa cómo cambia la preposición según el foco.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M9 9h6v6H9z"/>
      </svg>
    )
  },
  {
    title: 'Comprobar',
    description: 'Practica con ejercicios estructurados que mapean significado a forma.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    )
  },
  {
    title: 'Producir',
    description: 'Crea tus propias oraciones. El sistema valida si la preposición coincide con el foco pedido.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 20h9"/>
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    )
  },
  {
    title: 'Repasar',
    description: 'Sistema de repetición espaciada. Automatiza tu conocimiento repasando en el momento óptimo.',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21.5 2v6h-6M2.5 22v-6h6"/>
        <path d="M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/>
      </svg>
    )
  }
]

function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0)
  const navigate = useNavigate()

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      navigate('/')
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkip = () => {
    navigate('/')
  }

  const step = steps[currentStep]

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--color-background)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-6)'
    }}>
      <div style={{
        maxWidth: '700px',
        width: '100%'
      }}>
        {/* Progress indicators */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-2)',
          marginBottom: 'var(--space-12)',
          justifyContent: 'center'
        }}>
          {steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              style={{
                width: index === currentStep ? '32px' : '8px',
                height: '8px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: index === currentStep ? 'var(--color-primary)' : 'var(--color-gray-300)',
                border: 'none',
                cursor: 'pointer',
                transition: 'all var(--transition-base)'
              }}
            />
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              backgroundColor: 'var(--color-white)',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-12)',
              boxShadow: 'var(--shadow-xl)',
              textAlign: 'center',
              marginBottom: 'var(--space-8)'
            }}
          >
            {/* Icon */}
            <div style={{
              width: '80px',
              height: '80px',
              margin: '0 auto var(--space-6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'var(--color-surface)',
              borderRadius: 'var(--radius-2xl)',
              color: 'var(--color-primary)'
            }}>
              {step.icon}
            </div>

            {/* Title */}
            <h1 style={{
              fontSize: '2rem',
              fontWeight: 700,
              marginBottom: 'var(--space-4)',
              color: 'var(--color-text-primary)'
            }}>
              {step.title}
            </h1>

            {/* Description */}
            <p style={{
              fontSize: '1.125rem',
              lineHeight: 1.7,
              color: 'var(--color-text-secondary)',
              maxWidth: '500px',
              margin: '0 auto'
            }}>
              {step.description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-4)',
          justifyContent: 'space-between'
        }}>
          {/* Previous/Skip */}
          {currentStep > 0 ? (
            <button
              onClick={handlePrevious}
              style={{
                padding: 'var(--space-4) var(--space-6)',
                backgroundColor: 'var(--color-surface)',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                fontWeight: 500,
                color: 'var(--color-text-primary)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-gray-200)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--color-surface)'
              }}
            >
              Anterior
            </button>
          ) : (
            <button
              onClick={handleSkip}
              style={{
                padding: 'var(--space-4) var(--space-6)',
                backgroundColor: 'transparent',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                fontWeight: 500,
                color: 'var(--color-text-tertiary)',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-text-primary)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-text-tertiary)'
              }}
            >
              Saltar
            </button>
          )}

          {/* Next/Finish */}
          <button
            onClick={handleNext}
            style={{
              padding: 'var(--space-4) var(--space-8)',
              backgroundColor: 'var(--color-primary)',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              fontSize: '1rem',
              fontWeight: 600,
              color: 'white',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-primary-dark)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-primary)'
            }}
          >
            {currentStep < steps.length - 1 ? 'Siguiente' : 'Comenzar'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding