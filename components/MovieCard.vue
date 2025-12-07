<template>
  <NuxtLink 
    :to="detailUrl"
    class="block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
  >
    <div class="relative">
      <img 
        :src="posterUrl" 
        :alt="item.title || item.name"
        class="w-full h-80 object-cover"
        @error="handleImageError"
      />
      <RatingBadge :rating="item.vote_average" class="absolute top-2 right-2" />
      <button
        type="button"
        class="absolute top-2 left-2 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 text-white transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-accent"
        :aria-pressed="isFavorited"
        @click.stop="toggleFavorite"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          class="w-5 h-5"
          :fill="isFavorited ? '#facc15' : 'none'"
          :stroke="isFavorited ? '#facc15' : '#f3f4f6'"
          stroke-width="1.5"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.395-3.101C4.688 15.36 3 12.716 3 9.75 3 6.574 5.455 4 8.432 4c1.676 0 3.077.711 4.068 1.876C13.49 4.711 14.89 4 16.568 4 19.545 4 22 6.574 22 9.75c0 2.966-1.688 5.61-3.838 7.826a25.176 25.176 0 01-4.395 3.1 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.715.715 0 01-.665 0l-.003-.001z"
          />
        </svg>
      </button>
    </div>
    <div class="p-4">
      <h3 class="font-semibold text-lg mb-2 line-clamp-2">
        {{ item.title || item.name }}
      </h3>
      <p class="text-gray-600 text-sm">
        {{ releaseDate }}
      </p>
    </div>
  </NuxtLink>
</template>

<script setup>
import { computed } from 'vue'
import { useTmdbService } from '~/composables/useTmdbService'
import { useFavoritesStore } from '~/stores/favorites'

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  mediaType: {
    type: String,
    default: 'movie'
  }
})

const favoritesStore = useFavoritesStore()
const tmdbService = useTmdbService()

const resolvedMediaType = computed(() => {
  return props.item.media_type || props.mediaType || 'movie'
})

const detailUrl = computed(() => {
  const type = resolvedMediaType.value
  return type === 'tv' ? `/tv-shows/${props.item.id}` : `/movies/${props.item.id}`
})

const posterUrl = computed(() => {
  return props.item.poster_path 
    ? tmdbService.getImageUrl(props.item.poster_path, 'medium', 'poster')
    : 'https://via.placeholder.com/342x513?text=No+Image'
})

const releaseDate = computed(() => {
  const date = props.item.release_date || props.item.first_air_date
  if (!date) return 'Tarih bilinmiyor'
  
  const dateObj = new Date(date)
  return dateObj.toLocaleDateString('tr-TR', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
})

const handleImageError = (event) => {
  event.target.src = 'https://via.placeholder.com/342x513?text=No+Image'
}

const isFavorited = computed(() => {
  return favoritesStore.isFavorite(props.item.id, resolvedMediaType.value)
})

const toggleFavorite = () => {
  favoritesStore.toggleFavorite(props.item, resolvedMediaType.value)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

