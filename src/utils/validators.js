// Validation functions for different exercise types

// Map focus to expected preposition (por/para)
export const mapFocusToPrep = ({ focus, context = {} }) => {
  // por/para mappings
  const porFoci = ['trayecto', 'medio', 'causa', 'agente', 'transcurso']
  const paraFoci = ['destino', 'fin', 'beneficiario', 'plazo', 'proposito']

  // a/en/de mappings
  const aFoci = ['direccion', 'destinatario', 'momento']
  const enFoci = ['interior', 'ubicacion', 'soporte', 'modo']
  const deFoci = ['origen', 'procedencia', 'posesion', 'materia']

  if (porFoci.includes(focus)) return 'por'
  if (paraFoci.includes(focus)) return 'para'
  if (aFoci.includes(focus)) return 'a'
  if (enFoci.includes(focus)) return 'en'
  if (deFoci.includes(focus)) return 'de'

  // Context-based decisions
  if (context.deadline) return 'para'
  if (context.passiveAgent) return 'por'
  if (context.movement) return 'a'

  return 'depende'
}

// Validate minimum pair selection
export function validateMinPair({ selected, focus, item }) {
  const expectedPrep = mapFocusToPrep({ focus })
  const correct = selected === expectedPrep

  return {
    correct,
    reason: correct ? 'correct' : 'focus_mismatch',
    expected: expectedPrep,
    explanation: correct
      ? `¡Correcto! "${selected}" es la preposición adecuada para expresar ${focus}.`
      : `Marcaste "${selected}", pero para expresar ${focus} se usa "${expectedPrep}".`
  }
}

// Validate structured input
export function validateInput({ answer, selected, focus, item }) {
  const correct = selected === answer

  return {
    correct,
    reason: correct ? 'correct' : 'wrong_preposition',
    expected: answer,
    explanation: item.explanation || (correct
      ? `¡Exacto! "${answer}" es la preposición correcta.`
      : `La preposición correcta es "${answer}" porque expresa ${focus}.`)
  }
}

// Validate production (free text)
export function validateProduction({ text, targets, focus }) {
  if (!text || text.trim().length < 5) {
    return {
      correct: false,
      reason: 'too_short',
      explanation: 'Tu respuesta es muy corta. Escribí una oración completa.'
    }
  }

  // Check if at least one target preposition is present
  const hasTarget = targets.some(target =>
    new RegExp(`\\b${target}\\b`, 'i').test(text)
  )

  if (!hasTarget) {
    return {
      correct: false,
      reason: 'missing_prep',
      explanation: `Tu oración debe incluir al menos una de estas preposiciones: ${targets.join(', ')}.`
    }
  }

  // Basic validation for conflicting prepositions (por/para)
  if (targets.includes('para') && /\bpor\b/i.test(text) &&
      Array.isArray(focus) && focus.includes('destino')) {
    return {
      correct: false,
      reason: 'focus_mismatch',
      explanation: 'Usaste "por" pero el foco pedido era destino, que requiere "para".'
    }
  }

  if (targets.includes('por') && /\bpara\b/i.test(text) &&
      Array.isArray(focus) && focus.includes('trayecto')) {
    return {
      correct: false,
      reason: 'focus_mismatch',
      explanation: 'Usaste "para" pero el foco pedido era trayecto, que requiere "por".'
    }
  }

  // If we get here, it's acceptable
  return {
    correct: true,
    reason: 'correct',
    explanation: '¡Bien! Tu oración usa la preposición adecuada.'
  }
}

// Validate lab scene focus selection
export function validateLabFocus({ selectedFocus, preposition, item }) {
  const preferred = item.preferred || {}
  const expectedPrep = preferred[selectedFocus]

  if (!expectedPrep) {
    return {
      correct: false,
      reason: 'invalid_focus',
      explanation: 'Este foco no está disponible para esta escena.'
    }
  }

  const correct = preposition === expectedPrep

  return {
    correct,
    reason: correct ? 'correct' : 'wrong_preposition',
    expected: expectedPrep,
    explanation: item.explanation || (correct
      ? `¡Perfecto! Para expresar ${selectedFocus}, usamos "${expectedPrep}".`
      : `Para ${selectedFocus}, la preposición más adecuada es "${expectedPrep}", no "${preposition}".`)
  }
}

// Get feedback message based on error type
export function getFeedbackMessage(result, item) {
  if (result.correct) {
    return result.explanation || '¡Correcto! Seguí así.'
  }

  const customFeedback = item.feedback?.[result.reason]
  if (customFeedback) {
    return customFeedback
      .replace('{prep}', result.selected || '')
      .replace('{expected}', result.expected || '')
      .replace('{focus}', result.focus || '')
  }

  return result.explanation || 'Revisá tu respuesta e intentá de nuevo.'
}
