<template>
  <div>
    <LayoutHeader />
    <SearchHero 
      title="TV Dizileri"
      subtitle="En popüler ve en çok beğenilen TV dizilerini keşfedin."
      placeholder="Dizi ara..."
      @search="handleSearch"
    />
    
    <main class="container mx-auto px-4 py-12">
      <PaginationTabs 
        :tabs="tvTabs"
        :activeTab="activeTab"
        @update:activeTab="updateActiveTab"
      />
      
      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
        <div v-for="n in 20" :key="n" class="bg-gray-200 animate-pulse rounded-lg h-96"></div>
      </div>
      
      <div v-else>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <MovieCard 
            v-for="show in tvShows"
            :key="show.id"
            :item="show"
            media-type="tv"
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
const tvShows = ref([])
const currentPage = ref(1)
const totalPages = ref(1)

const tvTabs = [
  { label: 'Popular', value: 'popular' },
  { label: 'Top Rated', value: 'top_rated' },
  { label: 'Airing Today', value: 'airing_today' },
  { label: 'On The Air', value: 'on_the_air' }
]

const activeTab = ref('popular')

const fetchTvShows = async () => {
  loading.value = true
  
  try {
    let response
    
    switch (activeTab.value) {
      case 'popular':
        response = await tmdbService.tvShows.getPopular(currentPage.value)
        break
      case 'top_rated':
        response = await tmdbService.tvShows.getTopRated(currentPage.value)
        break
      case 'airing_today':
        response = await tmdbService.tvShows.getAiringToday(currentPage.value)
        break
      case 'on_the_air':
        response = await tmdbService.tvShows.getOnTheAir(currentPage.value)
        break
    }
    
    tvShows.value = response.data.results
    totalPages.value = Math.min(response.data.total_pages, 500)
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (error) {
    console.error('Dizi verileri çekilirken hata oluştu:', error)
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
  console.log('Dizi arama:', query)
}

watch([activeTab, currentPage], () => {
  fetchTvShows()
})

onMounted(() => {
  fetchTvShows()
})
</script>

