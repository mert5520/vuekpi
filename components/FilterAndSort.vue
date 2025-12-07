<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <div class="flex flex-wrap gap-4 items-end">
      <div class="flex-1 min-w-[200px]">
        <label class="block text-sm font-semibold text-gray-700 mb-2">
          Sırala
        </label>
        <select
          v-model="sortBy"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="popularity">Popülerlik</option>
          <option value="rating">Puan</option>
          <option value="release_date">Yayın Tarihi</option>
          <option value="title">İsim</option>
        </select>
      </div>

      <div class="flex-1 min-w-[150px]">
        <label class="block text-sm font-semibold text-gray-700 mb-2">
          Sıra
        </label>
        <select
          v-model="sortOrder"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="desc">Azalan</option>
          <option value="asc">Artan</option>
        </select>
      </div>

      <div class="flex-1 min-w-[150px]">
        <label class="block text-sm font-semibold text-gray-700 mb-2">
          Yıl
        </label>
        <select
          v-model="filterYear"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option :value="null">Tümü</option>
          <option v-for="year in availableYears" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>

      <div class="flex-1 min-w-[150px]">
        <label class="block text-sm font-semibold text-gray-700 mb-2">
          Min. Puan
        </label>
        <select
          v-model="filterRating"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option :value="null">Tümü</option>
          <option value="7.5">7.5+</option>
          <option value="7.0">7.0+</option>
          <option value="6.5">6.5+</option>
          <option value="6.0">6.0+</option>
          <option value="5.0">5.0+</option>
        </select>
      </div>

      <div>
        <button
          @click="handleReset"
          class="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
        >
          Sıfırla
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  sortBy: {
    type: String,
    required: true
  },
  sortOrder: {
    type: String,
    required: true
  },
  filterYear: {
    type: [String, Number],
    default: null
  },
  filterRating: {
    type: [String, Number],
    default: null
  },
  availableYears: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:sortBy', 'update:sortOrder', 'update:filterYear', 'update:filterRating', 'reset'])

const sortBy = computed({
  get: () => props.sortBy,
  set: (value) => emit('update:sortBy', value)
})

const sortOrder = computed({
  get: () => props.sortOrder,
  set: (value) => emit('update:sortOrder', value)
})

const filterYear = computed({
  get: () => props.filterYear,
  set: (value) => emit('update:filterYear', value)
})

const filterRating = computed({
  get: () => props.filterRating,
  set: (value) => emit('update:filterRating', value)
})

const handleReset = () => {
  emit('reset')
}
</script>

