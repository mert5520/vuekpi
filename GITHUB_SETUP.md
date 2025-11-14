# GitHub'a Push Etme Adımları

## 1. Xcode Lisansını Kabul Et (Gerekirse)
```bash
sudo xcodebuild -license
```

## 2. Git Repo Başlat
```bash
cd "/Users/mert.isler/Desktop/untitled folder/vuekpi"
git init
```

## 3. Dosyaları Ekle
```bash
git add .
```

## 4. İlk Commit
```bash
git commit -m "Initial commit: Vue 3 TMDB movie tracking app"
```

## 5. GitHub'da Yeni Repo Oluştur
- GitHub.com'a git
- "New repository" butonuna tıkla
- Repo adı: `vuekpi` (veya istediğin isim)
- Public veya Private seç
- "Create repository" butonuna tıkla

## 6. Remote Ekle ve Push Et
```bash
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/vuekpi.git
git push -u origin main
```

**Not:** `KULLANICI_ADIN` yerine kendi GitHub kullanıcı adını yaz.

## Alternatif: GitHub CLI ile (Eğer kuruluysa)
```bash
gh repo create vuekpi --public --source=. --remote=origin --push
```

