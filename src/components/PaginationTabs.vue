<template>
  <div class="flex items-center space-x-4 mb-6">
    <button
      v-for="tab in tabs"
      :key="tab.value"
      @click="handleTabClick(tab.value)"
      class="px-6 py-2 rounded-full font-semibold transition-all"
      :class="activeTab === tab.value 
        ? 'bg-primary text-white shadow-md' 
        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  tabs: {
    type: Array,
    required: true
  },
  activeTab: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:activeTab'])

const handleTabClick = (value) => {
  emit('update:activeTab', value)
}
</script>

