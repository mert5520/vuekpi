<template>
  <header class="bg-primary text-white">
    <div class="container mx-auto px-4">
      <nav class="flex items-center justify-between h-16">
        <div class="flex items-center space-x-8">
          <RouterLink to="/" class="text-2xl font-bold text-secondary hover:text-accent transition-colors">
            TMDB
          </RouterLink>
          <div class="hidden md:flex space-x-6">
            <RouterLink 
              to="/movies" 
              class="hover:text-accent transition-colors"
              :class="{ 'text-accent': $route.path === '/movies' }"
            >
              Movies
            </RouterLink>
            <RouterLink 
              to="/tv-shows" 
              class="hover:text-accent transition-colors"
              :class="{ 'text-accent': $route.path === '/tv-shows' }"
            >
              TV Shows
            </RouterLink>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

