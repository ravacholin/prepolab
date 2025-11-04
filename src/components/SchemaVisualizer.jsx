import { motion } from 'framer-motion'

// Schema visualization for different preposition concepts
function SchemaVisualizer({ schema, focus, preposition }) {
  // Determine which visualization to show based on schema
  const renderSchema = () => {
    if (schema.includes('destino') && schema.includes('trayecto')) {
      return <ParaVsPorSchema focus={focus} preposition={preposition} />
    }
    if (schema.includes('direccion') && schema.includes('interior')) {
      return <AEnDeSchema focus={focus} preposition={preposition} />
    }
    return <GenericSchema schema={schema} focus={focus} />
  }

  return (
    <div style={{
      backgroundColor: '#f9fafb',
      borderRadius: '12px',
      padding: '24px',
      marginBottom: '24px',
      border: '1px solid #e5e7eb'
    }}>
      <h3 style={{
        margin: '0 0 16px 0',
        fontSize: '18px',
        color: '#374151',
        textAlign: 'center'
      }}>
        Esquema cognitivo
      </h3>
      {renderSchema()}
    </div>
  )
}

// Para vs Por - Destino vs Trayecto
function ParaVsPorSchema({ focus, preposition }) {
  const isDestino = focus === 'destino' || preposition === 'para'

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="400" height="200" viewBox="0 0 400 200" style={{ maxWidth: '100%' }}>
        {/* Start point */}
        <motion.circle
          cx="50"
          cy="100"
          r="20"
          fill="#10b981"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        />
        <text x="50" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
          T
        </text>

        {/* Destination point */}
        <motion.circle
          cx="350"
          cy="100"
          r="20"
          fill={isDestino ? '#3b82f6' : '#d1d5db'}
          initial={{ scale: 0 }}
          animate={{ scale: isDestino ? 1.2 : 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        <text x="350" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
          L
        </text>

        {/* Path/Trajectory */}
        <motion.path
          d="M 70 100 Q 200 60, 330 100"
          stroke={isDestino ? '#d1d5db' : '#f59e0b'}
          strokeWidth={isDestino ? '2' : '4'}
          fill="none"
          strokeDasharray="5,5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        />

        {/* Arrow */}
        <motion.path
          d="M 325 95 L 335 100 L 325 105"
          stroke={isDestino ? '#3b82f6' : '#f59e0b'}
          strokeWidth="3"
          fill="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        />

        {/* Path markers (for "por") */}
        {!isDestino && (
          <>
            <motion.circle
              cx="150"
              cy="75"
              r="8"
              fill="#f59e0b"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8 }}
            />
            <motion.circle
              cx="250"
              cy="75"
              r="8"
              fill="#f59e0b"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.0 }}
            />
          </>
        )}
      </svg>

      <div style={{
        marginTop: '16px',
        padding: '12px',
        backgroundColor: 'white',
        borderRadius: '8px',
        border: '1px solid #e5e7eb'
      }}>
        <p style={{
          margin: 0,
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#6b7280'
        }}>
          {isDestino ? (
            <>
              <strong style={{ color: '#3b82f6' }}>PARA</strong> - Enfocamos el <strong>destino</strong> (punto L).
              El trayecto no importa, solo llegar al objetivo final.
            </>
          ) : (
            <>
              <strong style={{ color: '#f59e0b' }}>POR</strong> - Enfocamos el <strong>trayecto</strong> (el camino).
              Importan los puntos intermedios, la ruta que recorremos.
            </>
          )}
        </p>
      </div>
    </div>
  )
}

// A / En / De - Dirección / Interior / Origen
function AEnDeSchema({ focus, preposition }) {
  const showMovement = focus === 'direccion' || preposition === 'a'
  const showInterior = focus === 'interior' || preposition === 'en'
  const showOrigin = focus === 'origen' || preposition === 'de'

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="400" height="200" viewBox="0 0 400 200" style={{ maxWidth: '100%' }}>
        {/* Container/Location */}
        <motion.rect
          x="175"
          y="50"
          width="100"
          height="100"
          rx="8"
          fill="none"
          stroke={showInterior ? '#8b5cf6' : '#d1d5db'}
          strokeWidth={showInterior ? '4' : '2'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        <text x="225" y="105" textAnchor="middle" fill="#8b5cf6" fontSize="16" fontWeight="bold">
          Lugar
        </text>

        {/* Movement TO (a) */}
        {showMovement && (
          <>
            <motion.circle
              cx="50"
              cy="100"
              r="15"
              fill="#3b82f6"
              initial={{ x: 0 }}
              animate={{ x: 0 }}
            />
            <motion.line
              x1="65"
              y1="100"
              x2="165"
              y2="100"
              stroke="#3b82f6"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            <motion.path
              d="M 160 95 L 170 100 L 160 105"
              stroke="#3b82f6"
              strokeWidth="3"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            />
          </>
        )}

        {/* Interior (en) */}
        {showInterior && (
          <motion.circle
            cx="225"
            cy="75"
            r="12"
            fill="#8b5cf6"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.3, 1] }}
            transition={{ duration: 0.6, delay: 0.5 }}
          />
        )}

        {/* Origin FROM (de) */}
        {showOrigin && (
          <>
            <motion.line
              x1="285"
              y1="100"
              x2="345"
              y2="100"
              stroke="#10b981"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
            />
            <motion.path
              d="M 340 95 L 350 100 L 340 105"
              stroke="#10b981"
              strokeWidth="3"
              fill="none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            />
            <motion.circle
              cx="360"
              cy="100"
              r="15"
              fill="#10b981"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.2 }}
            />
          </>
        )}
      </svg>

      <div style={{
        marginTop: '16px',
        padding: '12px',
        backgroundColor: 'white',
        borderRadius: '8px',
        border: '1px solid #e5e7eb'
      }}>
        <p style={{
          margin: 0,
          fontSize: '14px',
          lineHeight: '1.5',
          color: '#6b7280'
        }}>
          {showMovement && (
            <>
              <strong style={{ color: '#3b82f6' }}>A</strong> - Movimiento <strong>hacia</strong> el lugar.
              Enfocamos la dirección, el acercamiento.
            </>
          )}
          {showInterior && (
            <>
              <strong style={{ color: '#8b5cf6' }}>EN</strong> - <strong>Interior</strong> o ubicación estática.
              Estamos dentro o sobre la superficie del lugar.
            </>
          )}
          {showOrigin && (
            <>
              <strong style={{ color: '#10b981' }}>DE</strong> - <strong>Origen</strong> o procedencia.
              Venimos desde ese lugar, lo dejamos atrás.
            </>
          )}
        </p>
      </div>
    </div>
  )
}

// Generic fallback schema
function GenericSchema({ schema, focus }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>
        Esquemas: <strong>{schema.join(', ')}</strong>
      </p>
      {focus && (
        <p style={{ fontSize: '14px', color: '#3b82f6', marginTop: '8px', marginBottom: 0 }}>
          Foco actual: <strong>{focus}</strong>
        </p>
      )}
    </div>
  )
}

export default SchemaVisualizer
