<template>
  <div>
    <LayoutHeader />
    
    <div v-if="loading" class="min-h-screen bg-gray-100">
      <div class="container mx-auto px-4 py-12">
        <div class="flex flex-col md:flex-row gap-8">
          <div class="w-full md:w-1/3">
            <div class="bg-gray-200 animate-pulse rounded-lg h-96"></div>
          </div>
          <div class="w-full md:w-2/3">
            <div class="bg-gray-200 animate-pulse rounded-lg h-8 mb-4"></div>
            <div class="bg-gray-200 animate-pulse rounded-lg h-4 mb-2"></div>
            <div class="bg-gray-200 animate-pulse rounded-lg h-4 mb-2"></div>
            <div class="bg-gray-200 animate-pulse rounded-lg h-4"></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="tvShow" class="min-h-screen bg-gray-100">
      <div 
        class="relative h-96 bg-cover bg-center"
        :style="backdropStyle"
      >
        <div class="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent"></div>
        <div class="container mx-auto px-4 relative z-10 h-full flex items-center">
          <div class="max-w-4xl">
            <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
              {{ tvShow.name }}
            </h1>
            <div class="flex flex-wrap items-center gap-4 text-white mb-4">
              <span class="text-lg">{{ formatDate(tvShow.first_air_date) }}</span>
              <span v-if="tvShow.episode_run_time && tvShow.episode_run_time.length" class="text-lg">
                {{ tvShow.episode_run_time[0] }}dk
              </span>
              <div class="flex items-center gap-2">
                <RatingBadge :rating="tvShow.vote_average" />
                <span class="text-lg">User Score</span>
              </div>
            </div>
            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="genre in tvShow.genres"
                :key="genre.id"
                class="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm"
              >
                {{ genre.name }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="container mx-auto px-4 py-12">
        <div class="flex flex-col md:flex-row gap-8">
          <div class="w-full md:w-1/3 flex-shrink-0">
            <div class="sticky top-4">
              <img
                :src="posterUrl"
                :alt="tvShow.name"
                class="w-full rounded-lg shadow-2xl"
                @error="handleImageError"
              />
              <button
                @click="toggleFavorite"
                class="w-full mt-4 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
                :class="isFavorited 
                  ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                  : 'bg-primary text-white hover:bg-blue-900'"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  class="w-5 h-5"
                  :fill="isFavorited ? 'currentColor' : 'none'"
                  :stroke="isFavorited ? 'none' : 'currentColor'"
                  stroke-width="2"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.395-3.101C4.688 15.36 3 12.716 3 9.75 3 6.574 5.455 4 8.432 4c1.676 0 3.077.711 4.068 1.876C13.49 4.711 14.89 4 16.568 4 19.545 4 22 6.574 22 9.75c0 2.966-1.688 5.61-3.838 7.826a25.176 25.176 0 01-4.395 3.1 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.715.715 0 01-.665 0l-.003-.001z"
                  />
                </svg>
                {{ isFavorited ? 'Favorilerden Çıkar' : 'Favorilere Ekle' }}
              </button>
            </div>
          </div>

          <div class="w-full md:w-2/3">
            <section class="mb-8">
              <h2 class="text-2xl font-bold mb-4">Overview</h2>
              <p class="text-gray-700 leading-relaxed">{{ tvShow.overview || 'Açıklama bulunamadı.' }}</p>
            </section>

            <section class="mb-8 bg-white rounded-lg p-6 shadow-md">
              <h2 class="text-2xl font-bold mb-4">Dizi Bilgileri</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div v-if="tvShow.status">
                  <span class="font-semibold text-gray-700">Durum:</span>
                  <span class="ml-2 text-gray-600">{{ tvShow.status }}</span>
                </div>
                <div v-if="tvShow.original_language">
                  <span class="font-semibold text-gray-700">Orijinal Dil:</span>
                  <span class="ml-2 text-gray-600 uppercase">{{ tvShow.original_language }}</span>
                </div>
                <div v-if="tvShow.number_of_seasons">
                  <span class="font-semibold text-gray-700">Sezon Sayısı:</span>
                  <span class="ml-2 text-gray-600">{{ tvShow.number_of_seasons }}</span>
                </div>
                <div v-if="tvShow.number_of_episodes">
                  <span class="font-semibold text-gray-700">Bölüm Sayısı:</span>
                  <span class="ml-2 text-gray-600">{{ tvShow.number_of_episodes }}</span>
                </div>
                <div v-if="tvShow.production_companies && tvShow.production_companies.length">
                  <span class="font-semibold text-gray-700">Yapım Şirketleri:</span>
                  <span class="ml-2 text-gray-600">
                    {{ tvShow.production_companies.map(c => c.name).join(', ') }}
                  </span>
                </div>
                <div v-if="tvShow.networks && tvShow.networks.length">
                  <span class="font-semibold text-gray-700">Yayın Ağı:</span>
                  <span class="ml-2 text-gray-600">
                    {{ tvShow.networks.map(n => n.name).join(', ') }}
                  </span>
                </div>
              </div>
            </section>

            <section v-if="cast && cast.length" class="mb-8">
              <h2 class="text-2xl font-bold mb-4">Cast</h2>
              <div class="flex gap-4 overflow-x-auto pb-4">
                <div
                  v-for="actor in cast.slice(0, 10)"
                  :key="actor.id"
                  class="flex-shrink-0 w-32 text-center"
                >
                  <img
                    :src="getActorImage(actor.profile_path)"
                    :alt="actor.name"
                    class="w-32 h-40 object-cover rounded-lg mb-2"
                    @error="handleActorImageError"
                  />
                  <p class="font-semibold text-sm text-gray-900">{{ actor.name }}</p>
                  <p class="text-xs text-gray-600">{{ actor.character }}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="min-h-screen bg-gray-100 flex items-center justify-center">
      <div class="text-center">
        <h1 class="text-4xl font-bold text-gray-800 mb-4">Dizi Bulunamadı</h1>
        <NuxtLink to="/" class="text-primary hover:underline">Ana Sayfaya Dön</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTmdbService } from '~/composables/useTmdbService'
import { useFavoritesStore } from '~/stores/favorites'

const route = useRoute()
const loading = ref(true)
const tvShow = ref(null)
const cast = ref([])
const tmdbService = useTmdbService()
const favoritesStore = useFavoritesStore()

const tvShowId = computed(() => route.params.id)

const posterUrl = computed(() => {
  return tvShow.value?.poster_path
    ? tmdbService.getImageUrl(tvShow.value.poster_path, 'large', 'poster')
    : 'https://via.placeholder.com/500x750?text=No+Image'
})

const backdropStyle = computed(() => {
  if (tvShow.value?.backdrop_path) {
    const backdropUrl = tmdbService.getImageUrl(tvShow.value.backdrop_path, 'large', 'backdrop')
    return { backgroundImage: `url(${backdropUrl})` }
  }
  return { backgroundColor: '#1a1a1a' }
})

const isFavorited = computed(() => {
  return favoritesStore.isFavorite(tvShow.value?.id, 'tv')
})

const fetchTvShowDetails = async () => {
  loading.value = true
  try {
    const response = await tmdbService.tvShows.getDetails(tvShowId.value)
    tvShow.value = response.data
    
    if (response.data.credits?.cast) {
      cast.value = response.data.credits.cast
    } else {
      const creditsResponse = await tmdbService.tvShows.getCredits(tvShowId.value)
      cast.value = creditsResponse.data.cast || []
    }
  } catch (error) {
    console.error('Dizi detayları çekilirken hata oluştu:', error)
    tvShow.value = null
  } finally {
    loading.value = false
  }
}

const toggleFavorite = () => {
  if (tvShow.value) {
    favoritesStore.toggleFavorite(tvShow.value, 'tv')
  }
}

const formatDate = (dateString) => {
  if (!dateString) return 'Tarih bilinmiyor'
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const getActorImage = (profilePath) => {
  return profilePath
    ? tmdbService.getImageUrl(profilePath, 'small', 'poster')
    : 'https://via.placeholder.com/185x278?text=No+Image'
}

const handleImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/500x750?text=No+Image'
}

const handleActorImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/185x278?text=No+Image'
}

onMounted(() => {
  fetchTvShowDetails()
})
</script>

<style scoped>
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

