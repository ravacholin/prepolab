// IndexedDB wrapper for PrepoLab
import { openDB } from 'idb'

const DB_NAME = 'PrepoLabDB'
const DB_VERSION = 1

// Initialize database
export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Attempts store: individual exercise attempts
      if (!db.objectStoreNames.contains('attempts')) {
        const attemptStore = db.createObjectStore('attempts', {
          keyPath: 'id',
          autoIncrement: true
        })
        attemptStore.createIndex('itemId', 'itemId', { unique: false })
        attemptStore.createIndex('timestamp', 'timestamp', { unique: false })
        attemptStore.createIndex('userId', 'userId', { unique: false })
      }

      // Sessions store: practice sessions
      if (!db.objectStoreNames.contains('sessions')) {
        const sessionStore = db.createObjectStore('sessions', {
          keyPath: 'id',
          autoIncrement: true
        })
        sessionStore.createIndex('startTime', 'startTime', { unique: false })
      }

      // Analytics store: aggregated metrics
      if (!db.objectStoreNames.contains('analytics')) {
        db.createObjectStore('analytics', { keyPath: 'metric' })
      }
    }
  })
}

// Save an attempt
export async function saveAttempt(attempt) {
  const db = await initDB()
  return db.add('attempts', {
    ...attempt,
    timestamp: attempt.timestamp || Date.now()
  })
}

// Get attempts for an item
export async function getAttemptsByItem(itemId) {
  const db = await initDB()
  const index = db.transaction('attempts').store.index('itemId')
  return index.getAll(itemId)
}

// Get all attempts in time range
export async function getAttemptsByTimeRange(startTime, endTime) {
  const db = await initDB()
  const index = db.transaction('attempts').store.index('timestamp')
  const range = IDBKeyRange.bound(startTime, endTime)
  return index.getAll(range)
}

// Save a session
export async function saveSession(session) {
  const db = await initDB()
  return db.add('sessions', {
    ...session,
    startTime: session.startTime || Date.now()
  })
}

// Get recent sessions
export async function getRecentSessions(limit = 10) {
  const db = await initDB()
  const tx = db.transaction('sessions')
  const index = tx.store.index('startTime')

  let cursor = await index.openCursor(null, 'prev')
  const sessions = []

  while (cursor && sessions.length < limit) {
    sessions.push(cursor.value)
    cursor = await cursor.continue()
  }

  return sessions
}

// Save analytics metric
export async function saveMetric(metric, value) {
  const db = await initDB()
  return db.put('analytics', {
    metric,
    value,
    updatedAt: Date.now()
  })
}

// Get analytics metric
export async function getMetric(metric) {
  const db = await initDB()
  return db.get('analytics', metric)
}

// Clear all data
export async function clearAllData() {
  const db = await initDB()
  const tx = db.transaction(['attempts', 'sessions', 'analytics'], 'readwrite')
  await Promise.all([
    tx.objectStore('attempts').clear(),
    tx.objectStore('sessions').clear(),
    tx.objectStore('analytics').clear()
  ])
  await tx.done
}

// Export all data (for backup)
export async function exportData() {
  const db = await initDB()
  const attempts = await db.getAll('attempts')
  const sessions = await db.getAll('sessions')
  const analytics = await db.getAll('analytics')

  return {
    attempts,
    sessions,
    analytics,
    exportedAt: Date.now(),
    version: DB_VERSION
  }
}

// Import data (from backup)
export async function importData(data) {
  const db = await initDB()
  const tx = db.transaction(['attempts', 'sessions', 'analytics'], 'readwrite')

  // Clear existing data
  await Promise.all([
    tx.objectStore('attempts').clear(),
    tx.objectStore('sessions').clear(),
    tx.objectStore('analytics').clear()
  ])

  // Import new data
  if (data.attempts) {
    for (const attempt of data.attempts) {
      await tx.objectStore('attempts').add(attempt)
    }
  }

  if (data.sessions) {
    for (const session of data.sessions) {
      await tx.objectStore('sessions').add(session)
    }
  }

  if (data.analytics) {
    for (const metric of data.analytics) {
      await tx.objectStore('analytics').put(metric)
    }
  }

  await tx.done
}
