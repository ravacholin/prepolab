// SRS utility functions

// Get next review date based on level (1-5)
export function nextReview(level) {
  const days = [1, 3, 7, 21, 60]
  const intervalDays = days[Math.max(0, Math.min(4, level - 1))]
  return Date.now() + intervalDays * 86400000
}

// Update SRS level based on correctness
export function updateSRS(currentLevel, correct) {
  if (correct) {
    return Math.min(5, currentLevel + 1)
  }
  return Math.max(1, currentLevel - 1)
}

// Format due date for display
export function formatDueDate(dueTimestamp) {
  const now = Date.now()
  const diff = dueTimestamp - now

  if (diff < 0) return 'Vencida'

  const days = Math.floor(diff / 86400000)
  const hours = Math.floor((diff % 86400000) / 3600000)

  if (days === 0 && hours === 0) return 'Hoy'
  if (days === 0) return `En ${hours}h`
  if (days === 1) return 'Mañana'
  return `En ${days} días`
}

// Get interval description
export function getIntervalDescription(level) {
  const intervals = {
    1: '1 día',
    2: '3 días',
    3: '1 semana',
    4: '3 semanas',
    5: '2 meses'
  }
  return intervals[level] || 'Desconocido'
}

// Calculate retention rate
export function calculateRetention(history) {
  if (!history || history.length === 0) return 0
  const correct = history.filter(h => h.correct).length
  return (correct / history.length) * 100
}
