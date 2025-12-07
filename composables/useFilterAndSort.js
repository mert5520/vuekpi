import { ref, computed } from 'vue'

export const useFilterAndSort = (items) => {
  const sortBy = ref('popularity')
  const sortOrder = ref('desc')
  const filterGenre = ref(null)
  const filterYear = ref(null)
  const filterRating = ref(null)

  const sortedAndFilteredItems = computed(() => {
    let result = [...(items.value || [])]

    if (filterGenre.value) {
      result = result.filter(item => 
        item.genre_ids && item.genre_ids.includes(parseInt(filterGenre.value))
      )
    }

    if (filterYear.value) {
      const year = parseInt(filterYear.value)
      result = result.filter(item => {
        const releaseYear = item.release_date 
          ? new Date(item.release_date).getFullYear()
          : item.first_air_date 
            ? new Date(item.first_air_date).getFullYear()
            : null
        return releaseYear === year
      })
    }

    if (filterRating.value) {
      const minRating = parseFloat(filterRating.value)
      result = result.filter(item => item.vote_average >= minRating)
    }

    result.sort((a, b) => {
      let aValue, bValue

      switch (sortBy.value) {
        case 'popularity':
          aValue = a.popularity || 0
          bValue = b.popularity || 0
          break
        case 'rating':
          aValue = a.vote_average || 0
          bValue = b.vote_average || 0
          break
        case 'release_date':
          aValue = a.release_date || a.first_air_date || ''
          bValue = b.release_date || b.first_air_date || ''
          break
        case 'title':
          aValue = (a.title || a.name || '').toLowerCase()
          bValue = (b.title || b.name || '').toLowerCase()
          break
        default:
          return 0
      }

      if (sortBy.value === 'release_date') {
        return sortOrder.value === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      }

      if (sortBy.value === 'title') {
        return sortOrder.value === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue)
      }

      return sortOrder.value === 'asc'
        ? aValue - bValue
        : bValue - aValue
    })

    return result
  })

  const availableYears = computed(() => {
    const years = new Set()
    ;(items.value || []).forEach(item => {
      const date = item.release_date || item.first_air_date
      if (date) {
        const year = new Date(date).getFullYear()
        if (year > 1900 && year <= new Date().getFullYear() + 1) {
          years.add(year)
        }
      }
    })
    return Array.from(years).sort((a, b) => b - a)
  })

  const resetFilters = () => {
    filterGenre.value = null
    filterYear.value = null
    filterRating.value = null
    sortBy.value = 'popularity'
    sortOrder.value = 'desc'
  }

  return {
    sortBy,
    sortOrder,
    filterGenre,
    filterYear,
    filterRating,
    sortedAndFilteredItems,
    availableYears,
    resetFilters
  }
}

