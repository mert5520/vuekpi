import { defineStore } from 'pinia'

const STORAGE_KEY = 'vuekpi:favorites'

const getMediaType = (item, fallback) => {
  if (!item) return fallback || 'movie'
  return item.media_type || fallback || 'movie'
}

const loadFromStorage = () => {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (error) {
    console.warn('Favoriler yerel depodan okunamadı:', error)
    return []
  }
}

const persistToStorage = (favorites) => {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  } catch (error) {
    console.warn('Favoriler yerel depoya kaydedilemedi:', error)
  }
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    favorites: loadFromStorage()
  }),
  getters: {
    isFavorite: (state) => (id, mediaType = 'movie') => {
      return state.favorites.some(
        (favorite) => favorite.id === id && favorite.mediaType === mediaType
      )
    },
    allFavorites: (state) => state.favorites
  },
  actions: {
    toggleFavorite(item, mediaType = 'movie') {
      const resolvedType = getMediaType(item, mediaType)
      const existingIndex = this.favorites.findIndex(
        (favorite) => favorite.id === item.id && favorite.mediaType === resolvedType
      )

      if (existingIndex !== -1) {
        this.favorites.splice(existingIndex, 1)
      } else {
        this.favorites.push({
          id: item.id,
          mediaType: resolvedType,
          data: item
        })
      }

      persistToStorage(this.favorites)
    }
  }
})

