#!/bin/bash

# GitHub'a push script'i
# Kullanım: ./push-to-github.sh REPO_ADI

REPO_NAME=${1:-vuekpi}
GITHUB_USER=$(git config user.name 2>/dev/null || echo "KULLANICI_ADIN")

echo "🚀 GitHub'a push işlemi başlatılıyor..."

# Git repo başlat
if [ ! -d .git ]; then
    echo "📦 Git repo başlatılıyor..."
    git init
fi

# Dosyaları ekle
echo "📝 Dosyalar ekleniyor..."
git add .

# Commit yap
echo "💾 Commit yapılıyor..."
git commit -m "Initial commit: Vue 3 TMDB movie tracking app with search and favorites" || echo "⚠️  Commit yapılamadı (dosyalar zaten commit edilmiş olabilir)"

# Branch'i main yap
git branch -M main

# GitHub'da repo oluştur (eğer GitHub CLI varsa)
if command -v gh &> /dev/null; then
    echo "🔗 GitHub repo oluşturuluyor..."
    gh repo create $REPO_NAME --public --source=. --remote=origin --push
else
    echo "⚠️  GitHub CLI bulunamadı."
    echo ""
    echo "Manuel adımlar:"
    echo "1. GitHub.com'da yeni repo oluştur: $REPO_NAME"
    echo "2. Şu komutları çalıştır:"
    echo "   git remote add origin https://github.com/$GITHUB_USER/$REPO_NAME.git"
    echo "   git push -u origin main"
fi

echo "✅ Tamamlandı!"

