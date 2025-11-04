import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUserStore = create(
  persist(
    (set, get) => ({
      // User profile
      userId: null,
      username: null,
      level: 'A2', // A2, B1, B2
      nativeLanguage: 'en', // en, pt, fr, de, etc.
      targetVariant: 'es-AR', // es-AR, es-ES, es-MX

      // Preferences
      preferences: {
        showL1Hints: true,
        audioEnabled: true,
        animationsEnabled: true,
        dailyGoal: 10, // items per day
      },

      // Progress tracking
      completedLessons: [], // [{blockId, prepId, completedAt, accuracy}]
      completedItems: {}, // {itemId: {attempts, lastAttempt, accuracy}}

      // Session stats
      sessionStartTime: null,
      sessionsCount: 0,
      totalTimeSpent: 0, // in seconds

      // Actions
      setProfile: (profile) => set({ ...profile }),

      setPreference: (key, value) => set((state) => ({
        preferences: { ...state.preferences, [key]: value }
      })),

      startSession: () => set({
        sessionStartTime: Date.now(),
        sessionsCount: get().sessionsCount + 1
      }),

      endSession: () => {
        const startTime = get().sessionStartTime
        if (startTime) {
          const duration = Math.floor((Date.now() - startTime) / 1000)
          set((state) => ({
            totalTimeSpent: state.totalTimeSpent + duration,
            sessionStartTime: null
          }))
        }
      },

      markLessonCompleted: (blockId, prepId, accuracy) => {
        set((state) => ({
          completedLessons: [
            ...state.completedLessons,
            {
              blockId,
              prepId,
              completedAt: Date.now(),
              accuracy
            }
          ]
        }))
      },

      recordItemAttempt: (itemId, correct, timeMs) => {
        set((state) => {
          const current = state.completedItems[itemId] || { attempts: 0, correct: 0, totalTime: 0 }
          const newAttempts = current.attempts + 1
          const newCorrect = current.correct + (correct ? 1 : 0)

          return {
            completedItems: {
              ...state.completedItems,
              [itemId]: {
                attempts: newAttempts,
                correct: newCorrect,
                accuracy: (newCorrect / newAttempts) * 100,
                lastAttempt: Date.now(),
                lastCorrect: correct,
                totalTime: current.totalTime + timeMs
              }
            }
          }
        })
      },

      isLessonCompleted: (blockId, prepId) => {
        return get().completedLessons.some(
          l => l.blockId === blockId && l.prepId === prepId
        )
      },

      getLessonProgress: (blockId, prepId) => {
        const lesson = get().completedLessons.find(
          l => l.blockId === blockId && l.prepId === prepId
        )
        return lesson || null
      },

      getStats: () => {
        const state = get()
        const totalLessons = state.completedLessons.length
        const totalItems = Object.keys(state.completedItems).length
        const totalAttempts = Object.values(state.completedItems).reduce(
          (sum, item) => sum + item.attempts, 0
        )
        const totalCorrect = Object.values(state.completedItems).reduce(
          (sum, item) => sum + item.correct, 0
        )
        const overallAccuracy = totalAttempts > 0 ? (totalCorrect / totalAttempts) * 100 : 0

        return {
          totalLessons,
          totalItems,
          totalAttempts,
          overallAccuracy,
          totalTimeSpent: state.totalTimeSpent,
          sessionsCount: state.sessionsCount
        }
      },

      reset: () => set({
        completedLessons: [],
        completedItems: {},
        sessionStartTime: null,
        sessionsCount: 0,
        totalTimeSpent: 0
      })
    }),
    {
      name: 'prepolab-user-storage',
      version: 1
    }
  )
)
