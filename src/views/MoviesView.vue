<template>
  <div>
    <LayoutHeader />
    <SearchHero 
      title="Filmler"
      subtitle="En popüler ve en çok beğenilen filmleri keşfedin."
      placeholder="Film ara..."
      @search="handleSearch"
    />
    
    <main class="container mx-auto px-4 py-12">
      <PaginationTabs 
        :tabs="movieTabs"
        :activeTab="activeTab"
        @update:activeTab="updateActiveTab"
      />
      
      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
        <div v-for="n in 20" :key="n" class="bg-gray-200 animate-pulse rounded-lg h-96"></div>
      </div>
      
      <div v-else>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <MovieCard 
            v-for="movie in movies"
            :key="movie.id"
            :item="movie"
            media-type="movie"
          />
        </div>
        
        <PagePagination 
          :currentPage="currentPage"
          :totalPages="totalPages"
          @update:currentPage="updatePage"
        />
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import LayoutHeader from '../components/LayoutHeader.vue'
import SearchHero from '../components/SearchHero.vue'
import PaginationTabs from '../components/PaginationTabs.vue'
import MovieCard from '../components/MovieCard.vue'
import PagePagination from '../components/PagePagination.vue'
import tmdbService from '../services/tmdbService'

const loading = ref(false)
const movies = ref([])
const currentPage = ref(1)
const totalPages = ref(1)

const movieTabs = [
  { label: 'Popular', value: 'popular' },
  { label: 'Top Rated', value: 'top_rated' },
  { label: 'Now Playing', value: 'now_playing' },
  { label: 'Upcoming', value: 'upcoming' }
]

const activeTab = ref('popular')

const fetchMovies = async () => {
  loading.value = true
  
  try {
    let response
    
    switch (activeTab.value) {
      case 'popular':
        response = await tmdbService.movies.getPopular(currentPage.value)
        break
      case 'top_rated':
        response = await tmdbService.movies.getTopRated(currentPage.value)
        break
      case 'now_playing':
        response = await tmdbService.movies.getNowPlaying(currentPage.value)
        break
      case 'upcoming':
        response = await tmdbService.movies.getUpcoming(currentPage.value)
        break
    }
    
    movies.value = response.data.results
    totalPages.value = Math.min(response.data.total_pages, 500)
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (error) {
    console.error('Film verileri çekilirken hata oluştu:', error)
  } finally {
    loading.value = false
  }
}

const updateActiveTab = (tab) => {
  activeTab.value = tab
  currentPage.value = 1
}

const updatePage = (page) => {
  currentPage.value = page
}

const handleSearch = (query) => {
  console.log('Film arama:', query)
}

watch([activeTab, currentPage], () => {
  fetchMovies()
})

onMounted(() => {
  fetchMovies()
})
</script>

