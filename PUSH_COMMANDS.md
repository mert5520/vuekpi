# GitHub'a Push Komutları

Terminal'de şu komutları sırayla çalıştır:

```bash
cd "/Users/mert.isler/Desktop/untitled folder/vuekpi"

# Git repo başlat
git init

# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit: Vue 3 TMDB movie tracking app with search and favorites"

# Branch'i main yap
git branch -M main

# Remote ekle
git remote add origin https://github.com/mert5520/vuekpi.git

# Push et
git push -u origin main
```

**Not:** Eğer Xcode lisans hatası alırsan:
```bash
sudo xcodebuild -license
```
komutunu çalıştır, `agree` yaz ve Enter'a bas.

