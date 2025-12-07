<template>
  <div class="relative py-16 overflow-hidden" style="background: linear-gradient(135deg, #032541 0%, #01b4e4 50%, #032541 100%);">
    <div 
      class="absolute inset-0 opacity-30"
      style="background-image: url('https://www.themoviedb.org/assets/2/v4/misc/trending-bg-39afc2a5f77e31d469b25c187814c0a5efef225494c038098d62317d923f8415.svg'); background-size: cover; background-position: center; background-repeat: no-repeat;"
    ></div>
    <div class="container mx-auto px-4 relative z-10 flex items-center justify-center min-h-96">
      <div class="max-w-4xl text-center">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-3">
          {{ title }}
        </h2>
        <p class="text-xl text-white mb-8">
          {{ subtitle }}
        </p>
        <div class="relative max-w-2xl mx-auto">
          <input 
            type="text"
            v-model="searchQuery"
            @keyup.enter="handleSearch"
            :placeholder="placeholder"
            class="w-full px-6 py-4 pr-32 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-accent shadow-lg"
          />
          <button 
            @click="handleSearch"
            class="absolute right-0 top-0 bottom-0 px-8 bg-gradient-to-r from-secondary to-accent text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            Ara
          </button>

          <div
            v-if="shouldShowResults"
            class="absolute left-0 right-0 mt-4 text-left bg-white rounded-2xl shadow-2xl overflow-hidden max-h-96 overflow-y-auto border border-gray-100"
          >
            <div v-if="isSearching" class="p-6 text-gray-500 text-center">
              Aranıyor...
            </div>

            <div v-else-if="searchResults.length" class="divide-y divide-gray-100">
              <button
                v-for="result in searchResults"
                :key="`${result.media_type}-${result.id}`"
                @click="handleResultClick(result)"
                class="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors text-left"
              >
                <img
                  :src="getResultImage(result)"
                  :alt="result.title || result.name"
                  class="w-16 h-24 object-cover rounded-lg flex-shrink-0 bg-gray-200"
                  @error="handleResultImageError"
                />
                <div class="flex flex-col">
                  <span class="font-semibold text-gray-900">
                    {{ result.title || result.name }}
                  </span>
                  <span class="text-sm text-gray-500">
                    {{ formatResultSubtitle(result) }}
                  </span>
                </div>
              </button>
            </div>

            <div v-else-if="hasSearched" class="p-6 text-gray-500 text-center">
              Sonuç bulunamadı.
            </div>

            <div v-else-if="searchError" class="p-6 text-red-500 text-center">
              Arama sırasında bir hata oluştu.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onBeforeUnmount } from 'vue'
import { useTmdbService } from '~/composables/useTmdbService'

const props = defineProps({
  title: {
    type: String,
    default: 'Hoş geldiniz.'
  },
  subtitle: {
    type: String,
    default: 'Milyonlarca film, dizi ve keşfedilecek kişi. Şimdi keşfedin.'
  },
  placeholder: {
    type: String,
    default: 'Film, dizi veya kişi ara...'
  }
})

const emit = defineEmits(['search', 'search-select'])

const searchQuery = ref('')
const searchResults = ref([])
const isSearching = ref(false)
const hasSearched = ref(false)
const searchError = ref(null)
let debounceTimeout = null

const tmdbService = useTmdbService()

const shouldShowResults = computed(() => {
  return searchQuery.value.trim().length >= 3 && (isSearching.value || hasSearched.value || searchError.value)
})

const handleSearch = () => {
  const query = searchQuery.value.trim()
  if (!query) return

  emit('search', query)
  runDebouncedSearch(query, { immediate: true })
}

const handleResultClick = (result) => {
  emit('search-select', result)
}

const runDebouncedSearch = (query, options = { immediate: false }) => {
  clearTimeout(debounceTimeout)

  if (!query || query.length < 3) {
    resetSearchState()
    return
  }

  const executeSearch = () => fetchSearchResults(query)
  debounceTimeout = setTimeout(executeSearch, options.immediate ? 0 : 500)
}

const fetchSearchResults = async (query) => {
  isSearching.value = true
  searchError.value = null

  try {
    const { data } = await tmdbService.search.multi(query)
    const filteredResults = data.results.filter((item) => item.media_type === 'movie' || item.media_type === 'tv')
    searchResults.value = filteredResults
    hasSearched.value = true
  } catch (error) {
    console.error('Arama hatası:', error)
    searchError.value = error
    searchResults.value = []
    hasSearched.value = false
  } finally {
    isSearching.value = false
  }
}

const resetSearchState = () => {
  searchResults.value = []
  hasSearched.value = false
  searchError.value = null
}

const getResultImage = (result) => {
  const posterPath = result.poster_path || result.backdrop_path || result.profile_path
  return posterPath
    ? tmdbService.getImageUrl(posterPath, 'small', 'poster')
    : 'https://via.placeholder.com/185x278?text=No+Image'
}

const handleResultImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/185x278?text=No+Image'
}

const formatResultSubtitle = (result) => {
  if (result.media_type === 'movie') {
    return `Film • ${formatDate(result.release_date)}`
  }

  if (result.media_type === 'tv') {
    return `Dizi • ${formatDate(result.first_air_date)}`
  }

  return 'Diğer'
}

const formatDate = (dateString) => {
  if (!dateString) return 'Tarih bilinmiyor'
  const date = new Date(dateString)
  if (Number.isNaN(date)) return 'Tarih bilinmiyor'
  return date.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

watch(searchQuery, (newQuery) => {
  runDebouncedSearch(newQuery.trim())
})

onBeforeUnmount(() => {
  clearTimeout(debounceTimeout)
})
</script>

