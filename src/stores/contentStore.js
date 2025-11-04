import { create } from 'zustand'
import contentData from '../content/index.json'

export const useContentStore = create((set, get) => ({
  // Data
  blocks: contentData.blocks || [],
  itemsById: contentData.itemsById || {},

  // Loading state
  isLoading: false,
  error: null,

  // Getters
  getBlock: (blockId) => {
    return get().blocks.find(b => b.id === blockId)
  },

  getLesson: (blockId, prepId) => {
    const block = get().getBlock(blockId)
    if (!block) return null
    return block.lessons.find(l => l.prep === prepId)
  },

  getItem: (itemId) => {
    return get().itemsById[itemId]
  },

  getLessonItems: (blockId, prepId) => {
    const lesson = get().getLesson(blockId, prepId)
    if (!lesson) return []
    return lesson.itemIds.map(id => get().getItem(id)).filter(Boolean)
  },

  // Get all lessons across all blocks
  getAllLessons: () => {
    return get().blocks.flatMap(block =>
      block.lessons.map(lesson => ({
        ...lesson,
        blockId: block.id,
        blockLabel: block.label
      }))
    )
  },

  // Get prepositions from a lesson
  getPrepositionsFromLesson: (blockId, prepId) => {
    const lesson = get().getLesson(blockId, prepId)
    if (!lesson) return []
    // Extract unique prepositions from prep string (e.g., "por-para" -> ["por", "para"])
    return lesson.prep.split('-')
  }
}))
