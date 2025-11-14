<template>
  <div 
    class="flex items-center justify-center w-12 h-12 rounded-full font-bold text-sm shadow-lg"
    :class="ratingClass"
  >
    <span>{{ formattedRating }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: {
    type: Number,
    required: true,
    default: 0
  }
})

const formattedRating = computed(() => {
  return props.rating.toFixed(1)
})

const ratingClass = computed(() => {
  const rating = props.rating
  
  if (rating >= 7.5) {
    return 'bg-green-500 text-white'
  } else if (rating >= 6.0) {
    return 'bg-yellow-500 text-white'
  } else if (rating >= 4.0) {
    return 'bg-orange-500 text-white'
  } else {
    return 'bg-red-500 text-white'
  }
})
</script>

