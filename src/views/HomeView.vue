<template>
  <div>
    <LayoutHeader />
    <SearchHero 
      @search="handleSearch"
    />
    
    <main class="container mx-auto px-4 py-12">
      <section class="mb-12">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-3xl font-bold">Trending</h2>
          <div class="flex space-x-1">
            <button
              @click="setTrendingPeriod('today')"
              class="px-4 py-2 rounded-full font-semibold transition-all"
              :class="trendingPeriod === 'today' 
                ? 'bg-primary text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
            >
              Today
            </button>
            <button
              @click="setTrendingPeriod('week')"
              class="px-4 py-2 rounded-full font-semibold transition-all"
              :class="trendingPeriod === 'week' 
                ? 'bg-primary text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
            >
              This Week
            </button>
          </div>
        </div>
        
        <div v-if="loading" class="flex space-x-6 overflow-x-auto pb-4">
          <div v-for="n in 10" :key="n" class="flex-shrink-0 w-48 h-72 bg-gray-200 animate-pulse rounded-lg"></div>
        </div>
        
        <div v-else class="flex space-x-6 overflow-x-auto pb-4">
          <div 
            v-for="item in trendingItems.slice(0, 10)"
            :key="item.id"
            class="flex-shrink-0 w-48 group cursor-pointer"
          >
            <div class="relative">
              <img 
                :src="getPosterUrl(item.poster_path)" 
                :alt="item.title || item.name"
                class="w-full h-72 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                @error="handleImageError"
              />
              <button
                type="button"
                class="absolute top-2 left-2 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 text-white transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent"
                :aria-pressed="isItemFavorited(item)"
                @click.stop="toggleFavorite(item)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="w-5 h-5"
                  :fill="isItemFavorited(item) ? '#facc15' : 'none'"
                  :stroke="isItemFavorited(item) ? '#facc15' : '#f3f4f6'"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.395-3.101C4.688 15.36 3 12.716 3 9.75 3 6.574 5.455 4 8.432 4c1.676 0 3.077.711 4.068 1.876C13.49 4.711 14.89 4 16.568 4 19.545 4 22 6.574 22 9.75c0 2.966-1.688 5.61-3.838 7.826a25.176 25.176 0 01-4.395 3.1 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.715.715 0 01-.665 0l-.003-.001z"
                  />
                </svg>
              </button>
              <div class="absolute top-2 right-2 w-12 h-12 rounded-full bg-black bg-opacity-75 flex items-center justify-center">
                <span class="text-white text-sm font-bold">{{ formatRating(item.vote_average) }}</span>
              </div>
            </div>
            <div class="mt-2">
              <h3 class="font-semibold text-sm text-gray-900 line-clamp-1">
                {{ item.title || item.name }}
              </h3>
              <p class="text-gray-600 text-xs mt-1">
                {{ formatDate(item.release_date || item.first_air_date) }}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import LayoutHeader from '../components/LayoutHeader.vue'
import SearchHero from '../components/SearchHero.vue'
import RatingBadge from '../components/RatingBadge.vue'
import tmdbService from '../services/tmdbService'
import { useFavoritesStore } from '../stores/favorites'

const router = useRouter()
const loading = ref(false)
const trendingItems = ref([])
const trendingPeriod = ref('today')
const favoritesStore = useFavoritesStore()

const fetchTrendingData = async () => {
  loading.value = true
  
  try {
    const response = await tmdbService.search.trending(trendingPeriod.value)
    console.log('API Response:', response.data)
    trendingItems.value = response.data.results
    console.log('Trending Items:', trendingItems.value)
  } catch (error) {
    console.error('Veri çekme hatası:', error)
    // Fallback: Popular movies
    const fallbackResponse = await tmdbService.movies.getPopular()
    trendingItems.value = fallbackResponse.data.results
  } finally {
    loading.value = false
  }
}

const setTrendingPeriod = (period) => {
  trendingPeriod.value = period
}

const getPosterUrl = (posterPath) => {
  return posterPath 
    ? tmdbService.getImageUrl(posterPath, 'medium', 'poster')
    : 'https://via.placeholder.com/342x513?text=No+Image'
}

const formatDate = (dateString) => {
  if (!dateString) return 'Tarih bilinmiyor'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  })
}

const formatRating = (rating) => {
  return Math.round(rating * 10)
}

const handleImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/342x513?text=No+Image'
}

const handleSearch = (query) => {
  console.log('Arama yapılıyor:', query)
}

const resolveMediaType = (item) => {
  if (item.media_type) {
    return item.media_type
  }

  return item.title ? 'movie' : 'tv'
}

const toggleFavorite = (item) => {
  favoritesStore.toggleFavorite(item, resolveMediaType(item))
}

const isItemFavorited = (item) => {
  return favoritesStore.isFavorite(item.id, resolveMediaType(item))
}

watch(trendingPeriod, () => {
  fetchTrendingData()
})

onMounted(() => {
  fetchTrendingData()
})
</script>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* TMDB benzeri scroll bar */
.overflow-x-auto::-webkit-scrollbar {
  height: 6px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>

