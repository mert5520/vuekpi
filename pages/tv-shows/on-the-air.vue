<template>
  <div>
    <LayoutHeader />
    <SearchHero 
      title="Yayında Olan TV Dizileri"
      subtitle="Şu anda yayında olan TV dizilerini keşfedin."
      placeholder="Dizi ara..."
      @search="handleSearch"
    />
    
    <main class="container mx-auto px-4 py-12">
      <FilterAndSort
        v-model:sortBy="sortBy"
        v-model:sortOrder="sortOrder"
        v-model:filterYear="filterYear"
        v-model:filterRating="filterRating"
        :availableYears="availableYears"
        @reset="resetFilters"
      />

      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
        <div v-for="n in 20" :key="n" class="bg-gray-200 animate-pulse rounded-lg h-96"></div>
      </div>
      
      <div v-else>
        <div class="mb-4 text-gray-600">
          <span class="font-semibold">{{ sortedAndFilteredItems.length }}</span> dizi bulundu
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          <MovieCard 
            v-for="show in sortedAndFilteredItems"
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
import { useTmdbService } from '~/composables/useTmdbService'
import { useFilterAndSort } from '~/composables/useFilterAndSort'

const loading = ref(false)
const tvShows = ref([])
const currentPage = ref(1)
const totalPages = ref(1)
const tmdbService = useTmdbService()

const {
  sortBy,
  sortOrder,
  filterYear,
  filterRating,
  sortedAndFilteredItems,
  availableYears,
  resetFilters
} = useFilterAndSort(tvShows)

const fetchTvShows = async () => {
  loading.value = true
  
  try {
    const response = await tmdbService.tvShows.getOnTheAir(currentPage.value)
    tvShows.value = response.data.results
    totalPages.value = Math.min(response.data.total_pages, 500)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } catch (error) {
    console.error('Dizi verileri çekilirken hata oluştu:', error)
  } finally {
    loading.value = false
  }
}

const updatePage = (page) => {
  currentPage.value = page
}

const handleSearch = (query) => {
}

watch(currentPage, () => {
  fetchTvShows()
})

onMounted(() => {
  fetchTvShows()
})
</script>

