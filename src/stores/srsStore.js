import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// SRS intervals in days: [level1, level2, level3, level4, level5]
const SRS_INTERVALS = [1, 3, 7, 21, 60]

export const useSRSStore = create(
  persist(
    (set, get) => ({
      // Cards: {cardId: {itemId, focus, level, dueDate, history: []}}
      cards: {},

      // Actions

      // Create or update a card for an item+focus combination
      scheduleCard: (itemId, focus, correct) => {
        const cardId = `${itemId}_${focus}`
        const existing = get().cards[cardId]

        if (!existing) {
          // New card - starts at level 1
          const dueDate = Date.now() + SRS_INTERVALS[0] * 86400000
          set((state) => ({
            cards: {
              ...state.cards,
              [cardId]: {
                itemId,
                focus,
                level: 1,
                dueDate,
                createdAt: Date.now(),
                lastReviewed: Date.now(),
                history: [{ timestamp: Date.now(), correct, level: 1 }]
              }
            }
          }))
        } else {
          // Update existing card
          const newLevel = correct
            ? Math.min(5, existing.level + 1)  // Increase level on correct
            : Math.max(1, existing.level - 1)  // Decrease level on incorrect

          const intervalDays = SRS_INTERVALS[newLevel - 1]
          const dueDate = Date.now() + intervalDays * 86400000

          set((state) => ({
            cards: {
              ...state.cards,
              [cardId]: {
                ...existing,
                level: newLevel,
                dueDate,
                lastReviewed: Date.now(),
                history: [
                  ...existing.history,
                  { timestamp: Date.now(), correct, level: newLevel }
                ]
              }
            }
          }))
        }
      },

      // Get all cards due for review (due date <= now)
      getDueCards: () => {
        const now = Date.now()
        return Object.entries(get().cards)
          .filter(([_, card]) => card.dueDate <= now)
          .map(([cardId, card]) => ({ cardId, ...card }))
          .sort((a, b) => a.dueDate - b.dueDate) // Oldest first
      },

      // Get cards due today
      getDueToday: () => {
        const endOfDay = new Date()
        endOfDay.setHours(23, 59, 59, 999)
        const endTimestamp = endOfDay.getTime()

        return Object.entries(get().cards)
          .filter(([_, card]) => card.dueDate <= endTimestamp)
          .map(([cardId, card]) => ({ cardId, ...card }))
          .sort((a, b) => a.dueDate - b.dueDate)
      },

      // Get upcoming cards (next 7 days)
      getUpcomingCards: () => {
        const now = Date.now()
        const sevenDaysFromNow = now + 7 * 86400000

        return Object.entries(get().cards)
          .filter(([_, card]) => card.dueDate > now && card.dueDate <= sevenDaysFromNow)
          .map(([cardId, card]) => ({ cardId, ...card }))
          .sort((a, b) => a.dueDate - b.dueDate)
      },

      // Get card by ID
      getCard: (cardId) => {
        return get().cards[cardId]
      },

      // Get all cards for an item
      getCardsForItem: (itemId) => {
        return Object.entries(get().cards)
          .filter(([_, card]) => card.itemId === itemId)
          .map(([cardId, card]) => ({ cardId, ...card }))
      },

      // Statistics
      getStats: () => {
        const cards = Object.values(get().cards)
        const totalCards = cards.length
        const dueCards = get().getDueCards().length

        const levelCounts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        cards.forEach(card => {
          levelCounts[card.level] = (levelCounts[card.level] || 0) + 1
        })

        const totalReviews = cards.reduce((sum, card) => sum + card.history.length, 0)
        const correctReviews = cards.reduce((sum, card) =>
          sum + card.history.filter(h => h.correct).length, 0
        )
        const accuracy = totalReviews > 0 ? (correctReviews / totalReviews) * 100 : 0

        return {
          totalCards,
          dueCards,
          levelCounts,
          totalReviews,
          accuracy
        }
      },

      // Delete a card
      deleteCard: (cardId) => {
        set((state) => {
          const newCards = { ...state.cards }
          delete newCards[cardId]
          return { cards: newCards }
        })
      },

      // Reset all cards
      reset: () => set({ cards: {} })
    }),
    {
      name: 'prepolab-srs-storage',
      version: 1
    }
  )
)
