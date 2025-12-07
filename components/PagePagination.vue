<template>
  <div class="flex items-center justify-center space-x-2 mt-8">
    <button
      @click="goToPrevious"
      :disabled="currentPage === 1"
      class="px-4 py-2 rounded-lg font-semibold transition-all"
      :class="currentPage === 1 
        ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
        : 'bg-primary text-white hover:bg-blue-900'"
    >
      Önceki
    </button>
    
    <div class="flex items-center space-x-1">
      <button
        v-for="page in visiblePages"
        :key="page"
        @click="goToPage(page)"
        class="w-10 h-10 rounded-lg font-semibold transition-all"
        :class="currentPage === page 
          ? 'bg-secondary text-white' 
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
      >
        {{ page }}
      </button>
    </div>
    
    <button
      @click="goToNext"
      :disabled="currentPage === totalPages"
      class="px-4 py-2 rounded-lg font-semibold transition-all"
      :class="currentPage === totalPages 
        ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
        : 'bg-primary text-white hover:bg-blue-900'"
    >
      Sonraki
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true,
    default: 1
  },
  totalPages: {
    type: Number,
    required: true,
    default: 1
  }
})

const emit = defineEmits(['update:currentPage'])

const visiblePages = computed(() => {
  const pages = []
  const maxVisible = 5
  let start = Math.max(1, props.currentPage - 2)
  let end = Math.min(props.totalPages, start + maxVisible - 1)
  
  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const goToPrevious = () => {
  if (props.currentPage > 1) {
    emit('update:currentPage', props.currentPage - 1)
  }
}

const goToNext = () => {
  if (props.currentPage < props.totalPages) {
    emit('update:currentPage', props.currentPage + 1)
  }
}

const goToPage = (page) => {
  emit('update:currentPage', page)
}
</script>

