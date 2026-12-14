# Boğaziçi Yedek Parça – demo sitesi

Sunum (demo) sürümü. Ödeme, üyelik ve formlar çalışmaz; ürünler ve uyumluluk eşleşmeleri örnektir.

## Dosyalar
- index.html – sayfa iskeleti (ana sayfa)
- site.css – bütün tasarım
- app.js – ürün ve araç verisi, sayfalar (parça listesi, ürün, sepet, giriş, favoriler, bayi başvurusu)
- cars.js – araç çizimleri ve ana sayfadaki numaralı katalog çizimi
- img/ – geçici ürün görselleri (firmadan gelecek fotoğraflarla değişecek)

## Claude Code'da devam ederken
1. Bu klasörü GitHub'da yeni bir depoya koy, Vercel'e bağla.
2. Tasarım skill'lerini kur (aşağıdaki komutlar), sonra Claude'a "skill'leri yükle, siteyi bunlarla geliştir" de.
   - npx skills add anthropics/skills -s frontend-design
   - npx impeccable install
   - npx skills add Leonxlnx/taste-skill
   - npx skills add emilkowalski/skills
