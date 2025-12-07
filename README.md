# Movie & TV Series Tracker (Nuxt 3)

TMDB API kullanarak oluşturulmuş film ve dizi takip uygulaması. **Nuxt 3** ile Server-Side Rendering (SSR) desteği ile geliştirilmiştir.

## Kurulum

```bash
npm install
```

## Geliştirme Sunucusu

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Production Preview

```bash
npm run preview
```

## Özellikler

- 🎬 Popüler ve en çok beğenilen filmleri görüntüleme
- 📺 TV dizilerini keşfetme
- ⭐ Film ve dizi puanlamaları
- 📄 Sayfalama sistemi
- 🎨 Modern ve responsive tasarım
- 🔍 Gelişmiş arama özelliği (3 harften sonra otomatik arama, 500ms throttle)
- ⭐ Favori film/dizi ekleme (localStorage ile kalıcı)
- 📱 Responsive tasarım
- 🚀 Server-Side Rendering (SSR) desteği

## Teknolojiler

- **Nuxt 3** - Vue.js framework with SSR
- **Vue 3** - Progressive JavaScript framework
- **Pinia** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **TMDB API** - The Movie Database API

## Proje Yapısı

```
vuekpi/
├── assets/          # CSS ve diğer statik dosyalar
├── components/      # Vue component'leri (otomatik import)
├── composables/     # Composable functions (otomatik import)
├── pages/           # Sayfa route'ları (otomatik routing)
├── stores/          # Pinia store'ları
├── nuxt.config.ts   # Nuxt yapılandırması
└── app.vue          # Ana uygulama component'i
```

## SSR vs CSR

Bu proje **Server-Side Rendering (SSR)** kullanmaktadır:

- **SSR Avantajları:**
  - Daha iyi SEO (arama motorları içeriği görebilir)
  - Daha hızlı ilk yükleme (First Contentful Paint)
  - Sosyal medya paylaşımlarında daha iyi önizleme
  - JavaScript devre dışı olsa bile temel içerik görüntülenebilir

- **CSR (Client-Side Rendering) Avantajları:**
  - Daha hızlı sayfa geçişleri
  - Daha az sunucu yükü
  - Daha basit hosting gereksinimleri

## Çevre Değişkenleri

`.env` dosyası oluşturun:

```env
NUXT_PUBLIC_TMDB_API_KEY=your_api_key_here
```

## Lisans

MIT
