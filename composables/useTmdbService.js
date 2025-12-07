import axios from 'axios'

export const useTmdbService = () => {
  const config = useRuntimeConfig()
  
  const tmdbApi = axios.create({
    baseURL: config.public.tmdbBaseUrl,
    params: {
      api_key: config.public.tmdbApiKey,
      language: 'tr-TR'
    }
  })

  const imageSizes = {
    poster: {
      small: 'w185',
      medium: 'w342',
      large: 'w500',
      original: 'original'
    },
    backdrop: {
      small: 'w300',
      medium: 'w780',
      large: 'w1280',
      original: 'original'
    }
  }

  const tmdbService = {
    movies: {
      getPopular(page = 1) {
        return tmdbApi.get('/movie/popular', {
          params: { page }
        })
      },
      getTopRated(page = 1) {
        return tmdbApi.get('/movie/top_rated', {
          params: { page }
        })
      },
      getNowPlaying(page = 1) {
        return tmdbApi.get('/movie/now_playing', {
          params: { page }
        })
      },
      getUpcoming(page = 1) {
        return tmdbApi.get('/movie/upcoming', {
          params: { page }
        })
      },
      search(query, page = 1) {
        return tmdbApi.get('/search/movie', {
          params: { query, page }
        })
      },
      getDetails(id) {
        return tmdbApi.get(`/movie/${id}`, {
          params: { append_to_response: 'credits,videos,recommendations' }
        })
      },
      getCredits(id) {
        return tmdbApi.get(`/movie/${id}/credits`)
      }
    },

    tvShows: {
      getPopular(page = 1) {
        return tmdbApi.get('/tv/popular', {
          params: { page }
        })
      },
      getTopRated(page = 1) {
        return tmdbApi.get('/tv/top_rated', {
          params: { page }
        })
      },
      getAiringToday(page = 1) {
        return tmdbApi.get('/tv/airing_today', {
          params: { page }
        })
      },
      getOnTheAir(page = 1) {
        return tmdbApi.get('/tv/on_the_air', {
          params: { page }
        })
      },
      search(query, page = 1) {
        return tmdbApi.get('/search/tv', {
          params: { query, page }
        })
      },
      getDetails(id) {
        return tmdbApi.get(`/tv/${id}`, {
          params: { append_to_response: 'credits,videos,recommendations' }
        })
      },
      getCredits(id) {
        return tmdbApi.get(`/tv/${id}/credits`)
      }
    },

    search: {
      multi(query, page = 1) {
        return tmdbApi.get('/search/multi', {
          params: { query, page }
        })
      },
      trending(timeWindow = 'day') {
        return tmdbApi.get('/trending/all/' + timeWindow, {
          params: {}
        })
      }
    },

    getImageUrl(path, size = 'medium', type = 'poster') {
      if (!path) return null
      const sizeValue = imageSizes[type][size]
      return `${config.public.tmdbImageBaseUrl}/${sizeValue}${path}`
    }
  }

  return tmdbService
}

