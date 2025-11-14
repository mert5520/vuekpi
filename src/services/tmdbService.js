import axios from 'axios'
import API_CONFIG from '../config/api'

const tmdbApi = axios.create({
  baseURL: API_CONFIG.baseUrl,
  params: {
    api_key: API_CONFIG.apiKey,
    language: 'tr-TR'
  }
})

const tmdbService = {
  // Film servisleri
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
    }
  },

  // Dizi servisleri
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
    }
  },

  // Çoklu arama
  search: {
    multi(query, page = 1) {
      return tmdbApi.get('/search/multi', {
        params: { query, page }
      })
    },
    trending(timeWindow = 'day') {
      return tmdbApi.get('/trending/all/day', {
        params: { time_window: timeWindow }
      })
    }
  },

  // Resim URL oluştur
  getImageUrl(path, size = 'medium', type = 'poster') {
    if (!path) return null
    const sizeValue = API_CONFIG.imageSizes[type][size]
    return `${API_CONFIG.imageBaseUrl}/${sizeValue}${path}`
  }
}

export default tmdbService

