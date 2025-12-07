<template>
  <header class="bg-primary text-white">
    <div class="container mx-auto px-4">
      <nav class="flex items-center justify-between h-16">
        <div class="flex items-center space-x-8">
          <NuxtLink to="/" class="text-2xl font-bold text-secondary hover:text-accent transition-colors">
            TMDB
          </NuxtLink>
          <div class="hidden md:flex space-x-6">
            <!-- Movies Dropdown -->
            <div class="relative group">
              <button
                class="hover:text-accent transition-colors flex items-center gap-1"
                :class="{ 'text-accent': $route.path.startsWith('/movies') }"
              >
                Movies
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div class="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div class="py-2">
                  <NuxtLink
                    to="/movies/popular"
                    class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                    :class="{ 'bg-gray-100 text-primary font-semibold': $route.path === '/movies/popular' }"
                  >
                    Popular
                  </NuxtLink>
                  <NuxtLink
                    to="/movies/upcoming"
                    class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                    :class="{ 'bg-gray-100 text-primary font-semibold': $route.path === '/movies/upcoming' }"
                  >
                    Upcoming
                  </NuxtLink>
                  <NuxtLink
                    to="/movies/top-rated"
                    class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                    :class="{ 'bg-gray-100 text-primary font-semibold': $route.path === '/movies/top-rated' }"
                  >
                    Top Rated
                  </NuxtLink>
                </div>
              </div>
            </div>

            <!-- TV Shows Dropdown -->
            <div class="relative group">
              <button
                class="hover:text-accent transition-colors flex items-center gap-1"
                :class="{ 'text-accent': $route.path.startsWith('/tv-shows') }"
              >
                TV Shows
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div class="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div class="py-2">
                  <NuxtLink
                    to="/tv-shows/popular"
                    class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                    :class="{ 'bg-gray-100 text-primary font-semibold': $route.path === '/tv-shows/popular' }"
                  >
                    Popular
                  </NuxtLink>
                  <NuxtLink
                    to="/tv-shows/on-the-air"
                    class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                    :class="{ 'bg-gray-100 text-primary font-semibold': $route.path === '/tv-shows/on-the-air' }"
                  >
                    On The Air
                  </NuxtLink>
                  <NuxtLink
                    to="/tv-shows/top-rated"
                    class="block px-4 py-2 text-gray-800 hover:bg-gray-100 transition-colors"
                    :class="{ 'bg-gray-100 text-primary font-semibold': $route.path === '/tv-shows/top-rated' }"
                  >
                    Top Rated
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>
